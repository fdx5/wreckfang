import { createServer } from "node:http";
import { accessSync, readFileSync } from "node:fs";
import { regionLanguage } from "../server/region.js";
import { api, openStore } from "../server/api.js";
import sirv from "sirv";

accessSync("dist/index.html");
const port = Number(process.env.PORT || 10000);
const {
  TURSO_DATABASE_URL: url,
  TURSO_AUTH_TOKEN: authToken,
  RENDER,
} = process.env;
if (
  (RENDER || url || authToken) &&
  (!url?.startsWith("libsql://") || !authToken)
)
  throw Error(
    "Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN on the Render Web Service",
  );
const db = await openStore({ url, authToken });
const handle = api(db, !!RENDER);
const files = sirv("dist", { etag: true });
const entry = readFileSync("dist/index.html", "utf8");
const pages = {
  ko: entry,
  en: entry.replace('<html lang="ko">', '<html lang="en">'),
};
createServer((req, res) => {
  const path = req.url.split("?")[0];
  if (
    (req.method === "GET" || req.method === "HEAD") &&
    (path === "/" || path === "/index.html")
  ) {
    const lang = regionLanguage(req.headers);
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Language": lang,
      "Cache-Control": "private, no-store",
    });
    res.end(pages[lang]);
    return;
  }
  handle(req, res, () => files(req, res));
}).listen(port, "0.0.0.0", () => {
  console.log("WRECKFANG listening on port " + port);
});
