import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  readFileSync as read,
  writeFileSync as write,
  readdirSync,
  statSync,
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
  ...files("music"),
  "index.html",
  "vite.config.js",
  "scripts/static.mjs",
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
// assembles the HTML entry points using those exact filenames.
const pinned = release && release.source === source;
if (!publishing && !pinned && process.env.RENDER)
  throw Error(
    "Publish current static files with npm run static:publish before deployment",
  );
function publish(branch, folders) {
  // jsDelivr can reject any file in a package over 50 MB.
  const size = Object.values(folders)
    .flat()
    .reduce((total, path) => total + statSync(path).size, 0);
  if (size >= 50000000) throw Error(branch + " package too large: " + size);
  // Build a Git tree directly from output bytes. No working tree switch,
  // source files, HTML or server environment end up on the static branch.
  const git = (args, input) =>
    execFileSync("git", args, { input, encoding: "utf8" }).trim();
  const tree = (paths) => {
    const blobs = git([
      "hash-object",
      "--no-filters",
      "-w",
      "--",
      ...paths,
    ]).split("\n");
    return git(
      ["mktree"],
      paths
        .map(
          (path, i) =>
            "100644 blob " + blobs[i] + "\t" + path.split("/").at(-1) + "\n",
        )
        .join(""),
    );
  };
  const root = git(
    ["mktree"],
    Object.entries(folders)
      .map(([dir, paths]) => "040000 tree " + tree(paths) + "\t" + dir + "\n")
      .join(""),
  );
  const ref = "refs/heads/" + branch;
  let sha = git(["ls-remote", "origin", ref]).split("\t")[0];
  if (sha) git(["fetch", "origin", ref]);
  if (!sha || git(["rev-parse", sha + "^{tree}"]) !== root) {
    sha = git([
      "commit-tree",
      root,
      ...(sha ? ["-p", sha] : []),
      "-m",
      "Publish " + branch + " assets",
    ]);
    git(["push", "origin", sha + ":" + ref]);
  }
  if (git(["ls-remote", "origin", ref]).split("\t")[0] !== sha)
    throw Error("Remote revision changed");
  console.log(branch, size, sha);
  return sha;
}

async function compile(textures, scans, soundtrack, nature) {
  process.env.WF_NATURE_REVISION = nature || "";
  process.env.WF_MUSIC_REVISION = soundtrack || "";
  const { build } = await import("vite");
  process.env.WF_TEXTURE_REVISION = textures || "";
  process.env.WF_SCAN_REVISION = scans || "";
  await build();
}
const previous = publishing || pinned ? release?.textures : null;
const previousScans = publishing || pinned ? release?.scans : null;
const previousNature = publishing || pinned ? release?.nature : null;
const previousMusic = publishing || pinned ? release?.soundtrack : null;
if (publishing || !pinned || !process.env.RENDER)
  await compile(previous, previousScans, previousMusic, previousNature);
function musicAssets() {
  const filesBuilt = files("dist/assets");
  const find = (prefix, ext) => {
    const file = filesBuilt.find(
      (path) =>
        path.startsWith("dist/assets/" + prefix + "-") && path.endsWith(ext),
    );
    if (!file) throw Error("Missing soundtrack asset " + prefix);
    return file.slice("dist/".length);
  };
  return {
    track: "music/redline-riot.mp3",
    font: find("anton-latin-400-normal", ".woff2"),
  };
}
if (publishing) {
  // Keep stable texture URLs cached across changes to code or the guide.
  const isTexture = (path) => path.endsWith(".webp");
  const textures = publish("static-textures", {
    assets: files("dist/assets").filter(isTexture),
  });
  // Captured skies, scanned trees and dense rocks form their own package.
  const isNature = (path) =>
    /\/((sky|tree|rock)-[^/]*\.(avif|bin)|fleet-[^/]*\.bin)$/.test(path);
  const nature = publish("static-nature", {
    assets: files("dist/assets").filter(isNature),
  });
  // Keep high-detail optical scans under a separate immutable revision.
  // The compact/mobile texture package should not change with these assets.
  const isScan = (path) => path.endsWith(".avif") && !isNature(path);
  const scans = publish("static-scans", {
    assets: files("dist/assets").filter(isScan),
  });
  // Publish the playlist separately to keep both CDN packages under 50 MB.
  const isSong = (path) => path.endsWith(".mp3");
  const soundtrack = publish("static-music", {
    assets: files("dist/assets").filter(isSong),
  });
  if (
    textures !== previous ||
    scans !== previousScans ||
    nature !== previousNature ||
    soundtrack !== previousMusic
  )
    await compile(textures, scans, soundtrack, nature);
  const sha = publish("static", {
    assets: files("dist/assets").filter(
      (x) => !isTexture(x) && !isScan(x) && !isSong(x) && !isNature(x),
    ),
    music: ["music/cover.jpg", "src/redline-riot.mp3"],
    "making-of": files("dist/making-of").filter((x) => !x.endsWith(".html")),
  });
  const entry = read("dist/index.html", "utf8");
  const tags = entry.match(
    /<(?:link|script)\b[^>]*["']\.\/assets\/[^>]*>(?:<\/script>)?/g,
  );
  if (
    !tags?.some((t) => t.startsWith("<script")) ||
    !tags.some((t) => t.includes("stylesheet"))
  )
    throw Error("Missing Vite entry");
  release = {
    source,
    revision: sha,
    textures,
    scans,
    nature,
    soundtrack,
    tags,
    music: musicAssets(),
  };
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

const useCdn = publishing || pinned;
const root = useCdn ? base(release.revision) : "../";
const music = useCdn ? release.music : musicAssets();
mkdirSync("dist/music", { recursive: true });
if (!useCdn) {
  write("dist/music/cover.jpg", read("music/cover.jpg"));
  write("dist/" + music.track, read("src/redline-riot.mp3"));
}
write(
  "dist/music/index.html",
  read("music/index.html", "utf8")
    .replaceAll("./cover.jpg", root + "music/cover.jpg")
    .replaceAll("../src/redline-riot.mp3", root + music.track)
    .replaceAll(
      "../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2",
      root + music.font,
    ),
);
