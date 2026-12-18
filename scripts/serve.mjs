import { createServer } from "node:http";
import { accessSync } from "node:fs";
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
if (RENDER) {
  const { credit } = await import("../server/credit.js");
  console.log("Credit receipt 1218-01", JSON.stringify(await credit(db)));
}
const handle = api(db, !!RENDER);
const files = sirv("dist", { etag: true });
createServer((req, res) => handle(req, res, () => files(req, res))).listen(
  port,
  "0.0.0.0",
  () => {
    console.log("WRECKFANG listening on port " + port);
  },
);
