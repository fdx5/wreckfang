import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  readFileSync as read,
  writeFileSync as write,
  readdirSync,
  existsSync,
  mkdirSync,
} from "node:fs";
const publishing = process.argv.includes("--publish");
const manifest = "static-version.json";
const files = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((x) => x.isFile())
    .map((x) => (x.parentPath + "/" + x.name).replaceAll("\\", "/"))
    .sort();
const digest = createHash("sha256");
for (const path of [
  ...files("src"),
  ...files("making-of"),
  "index.html",
  "vite.config.js",
  "asset-version.json",
  "package.json",
]) {
  const bytes = read(path);
  digest
    .update(path)
    .update(
      /\.(js|json|html|css)$/.test(path)
        ? bytes.toString().replaceAll("\r\n", "\n")
        : bytes,
    );
}
const source = digest.digest("hex");

const base = (sha) => "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" + sha + "/";
let release = existsSync(manifest) ? JSON.parse(read(manifest, "utf8")) : null;
// The renderer is compiled once on the publishing host. Production only
// assembles the two HTML entry points using those exact filenames.
const pinned = release && release.source === source;
if (!publishing && !pinned && process.env.RENDER)
  throw Error(
    "Publish current static files with npm run static:publish before deployment",
  );
if (publishing || !pinned || !process.env.RENDER) {
  const { build } = await import("vite");
  await build();
}
if (publishing) {
  const assets = files("dist/assets");
  const docs = files("dist/making-of").filter((x) => !x.endsWith(".html"));
  // Build a Git tree directly from output bytes. No working tree switch,
  // source files, HTML or server environment end up on the static branch.
  const git = (args, input) =>
    execFileSync("git", args, { input, encoding: "utf8" }).trim();
  const tree = (paths) =>
    git(
      ["mktree"],
      paths
        .map((path) => {
          const blob = git(["hash-object", "-w", "--stdin"], read(path));
          return "100644 blob " + blob + "\t" + path.split("/").at(-1) + "\n";
        })
        .join(""),
    );
  const root = git(
    ["mktree"],
    "040000 tree " +
      tree(assets) +
      "\tassets\n040000 tree " +
      tree(docs) +
      "\tmaking-of\n",
  );
  const ref = "refs/heads/static";
  let sha = git(["ls-remote", "origin", ref]).split("\t")[0];
  if (sha) git(["fetch", "origin", ref]);
  if (!sha || git(["rev-parse", sha + "^{tree}"]) !== root) {
    sha = git([
      "commit-tree",
      root,
      ...(sha ? ["-p", sha] : []),
      "-m",
      "Publish immutable browser and illustrated guide assets",
    ]);
    git(["push", "origin", sha + ":" + ref]);
  }
  if (git(["ls-remote", "origin", ref]).split("\t")[0] !== sha)
    throw Error("Remote revision changed");
  const entry = read("dist/index.html", "utf8");
  const tags = entry.match(
    /<(?:link|script)\b[^>]*["']\.\/assets\/[^>]*>(?:<\/script>)?/g,
  );
  if (
    !tags?.some((t) => t.startsWith("<script")) ||
    !tags.some((t) => t.includes("stylesheet"))
  )
    throw Error("Missing Vite entry");
  release = { source, revision: sha, tags };
  write(manifest, JSON.stringify(release, null, 2) + "\n");
}

if (publishing || pinned) {
  const cdn = base(release.revision);
  const media =
    base(JSON.parse(read("asset-version.json", "utf8")).revision) + "public/";
  const filesToLoad = release.tags
    .join("\n    ")
    .replaceAll("./assets/", cdn + "assets/");
  const entry = read("index.html", "utf8")
    .replace('    <script type="module" src="/src/app.js"></script>', "")
    .replace("  </head>", "    " + filesToLoad + "\n  </head>")
    .replace(/href="\/(grid\.webp|fang\.svg)"/g, 'href="' + media + '$1"');
  if (entry.includes("/src/app.js") || !entry.includes(cdn + "assets/index-"))
    throw Error("Check HTML entry point");
  const guide = read("making-of/index.html", "utf8").replaceAll(
    '="./',
    '="' + cdn + "making-of/",
  );
  mkdirSync("dist/making-of", { recursive: true });
  for (const [name, html] of [
    ["index.html", entry],
    ["making-of/index.html", guide],
  ]) {
    write(
      "dist/" + name,
      html.replaceAll(
        "https://wreckfang.onrender.com/making-of/share-v8.jpg",
        cdn + "making-of/share-v8.jpg",
      ),
    );
  }
  console.log("Pinned static files", cdn);
} else console.warn("Unpublished edits. Preview uses local bundles.");
