import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  readFileSync as read,
  writeFileSync as write,
  readdirSync,
  existsSync,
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
  "package-lock.json",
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
const assets = files("dist/assets");
const docs = files("dist/making-of").filter((x) => !x.endsWith(".html"));
const base = (sha) => "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" + sha + "/";
let release = existsSync(manifest) ? JSON.parse(read(manifest, "utf8")) : null;
if (publishing) {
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
  release = { source, revision: sha, assets: assets.map((p) => p.slice(5)) };
  write(manifest, JSON.stringify(release, null, 2) + "\n");
}
if (!release || release.source !== source) {
  if (process.env.RENDER)
    throw Error(
      "Publish current static files with npm run static:publish before deployment",
    );
  console.warn("Unpublished edits. Preview uses local bundles.");
} else {
  const cdn = base(release.revision);
  const shape = (p) => p.replace(/-[\w-]{8}\.(js|css)$/, ".$1");
  const root = read("dist/index.html", "utf8").replace(
    /(?:\.\/|\/)assets\/[\w.-]+\.(?:js|css)"/g,
    (url) => {
      const path = url.slice(url.indexOf("assets/"), -1);
      const published = release.assets.find((x) => shape(x) === shape(path));
      if (!published) throw Error("Missing CDN bundle " + path);
      return cdn + published + '"';
    },
  );
  for (const [name, html] of [
    ["index.html", root],
    [
      "making-of/index.html",
      read("dist/making-of/index.html", "utf8").replaceAll(
        '="./',
        '="' + cdn + "making-of/",
      ),
    ],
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
}
