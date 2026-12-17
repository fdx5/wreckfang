import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

// Publish only the committed game media and attribution. Do not switch
// branches or include other worktree files in the CDN commit.
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
if (git("status", "--porcelain", "--", "public", "ART.md"))
  throw Error("Commit public/ and ART.md first.");
const target = "refs/heads/assets";
const parent = git("ls-remote", "--heads", "origin", target).split("\t")[0];
if (parent) git("fetch", "origin", target);
const tree = execFileSync("git", ["mktree"], {
  input: git("ls-tree", "HEAD", "ART.md", "public") + "\n",
  encoding: "utf8",
}).trim();
let sha = parent;
if (!parent || git("rev-parse", parent + "^{tree}") !== tree) {
  sha = git(
    "commit-tree",
    tree,
    ...(parent ? ["-p", parent] : []),
    "-m",
    "Publish Wreckfang assets from " + git("rev-parse", "--short", "HEAD"),
  );
  git("push", "origin", sha + ":" + target);
}
if (git("ls-remote", "--heads", "origin", target).split("\t")[0] !== sha)
  throw Error("Remote assets ref changed.");
writeFileSync(
  "asset-version.json",
  JSON.stringify({ revision: sha }, null, 2) + "\n",
);
console.log("https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" + sha + "/public/");
