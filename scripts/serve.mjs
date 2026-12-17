import { createServer } from "node:http";
import { accessSync } from "node:fs";
import sirv from "sirv";

accessSync("dist/index.html");
const port = Number(process.env.PORT || 10000);
createServer(sirv("dist", { etag: true })).listen(port, "0.0.0.0", () => {
  console.log("WRECKFANG listening on port " + port);
});
