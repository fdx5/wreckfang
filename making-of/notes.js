const byId = (id) => document.getElementById(id);
function previewCorner() {
  const r = Number(byId("radius").value);
  const km = Number(byId("velocity").value);
  const surface = Number(byId("surface").value);
  const speed = km / 3.6;
  const safe = Math.min(76, Math.sqrt(42 * surface * r));
  const braking =
    (speed ** 2 - safe ** 2) / (61 * (surface === 1 ? 1 : 0.8)) + speed * 0.21;
  byId("metres").textContent = r + " m";
  byId("km").textContent = km + " km/h";
  byId("maxspeed").value = Math.round(safe * 3.6) + " km/h";
  byId("distance").value =
    speed > safe + 2 ? Math.round(braking) + " m" : "제동 불필요";
}
document.querySelector(".lab").addEventListener("input", previewCorner);
previewCorner();
const links = document.querySelectorAll("nav a");
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting)
        for (const a of links)
          a.classList.toggle("current", a.hash === "#" + entry.target.id);
  },
  { rootMargin: "-10% 0px -70% 0px" },
);
document.querySelectorAll("section").forEach((s) => observer.observe(s));
