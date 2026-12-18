import { BlockList, isIP } from "node:net";
import { readFileSync } from "node:fs";

// Offline KR subset of sapics/ip-location-db user-country (PDDL 1.0).
// Only used for presentation, never for access control.
const korea = new BlockList();
for (const cidr of readFileSync(
  new URL("./kr-cidrs.txt", import.meta.url),
  "utf8",
)
  .trim()
  .split(/\r?\n/)) {
  const [ip, n] = cidr.split("/");
  korea.addSubnet(ip, +n, ip.includes(":") ? "ipv6" : "ipv4");
}
const local = new BlockList();
for (const [ip, n] of [
  ["127.0.0.0", 8],
  ["10.0.0.0", 8],
  ["172.16.0.0", 12],
  ["192.168.0.0", 16],
  ["169.254.0.0", 16],
  ["::1", 128],
  ["fc00::", 7],
  ["fe80::", 10],
])
  local.addSubnet(ip, n, ip.includes(":") ? "ipv6" : "ipv4");

export function regionLanguage(headers) {
  const country = headers["cf-ipcountry"]?.toUpperCase();
  if (/^[A-Z]{2}$/.test(country) && country !== "XX")
    return country === "KR" ? "ko" : "en";
  const forwarded = headers["x-forwarded-for"]?.split(",") ?? [];
  for (let address of [headers["cf-connecting-ip"], ...forwarded]) {
    if (!address) continue;
    address = address.trim().replace(/^::ffff:/i, "");
    if (!isIP(address)) continue;
    const family = address.includes(":") ? "ipv6" : "ipv4";
    if (local.check(address, family)) continue;
    return korea.check(address, family) ? "ko" : "en";
  }
  const preferred = headers["accept-language"]?.split(",")[0].trim();
  return !preferred || /^ko\b/i.test(preferred) ? "ko" : "en";
}
