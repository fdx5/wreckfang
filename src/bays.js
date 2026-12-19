// Pick once per visit. Retain the current location through login and customization.
export function nextBay(last, random = Math.random) {
  return Number.isInteger(last) && last >= 0 && last < 3
    ? (last + 1 + Math.floor(random() * 2)) % 3
    : Math.floor(random() * 3);
}

export function chooseBay() {
  let previous;
  try {
    previous = JSON.parse(sessionStorage.getItem("wreckfang.bay"));
  } catch {}
  const bay = nextBay(previous);
  try {
    sessionStorage.setItem("wreckfang.bay", String(bay));
  } catch {}
  return bay;
}
