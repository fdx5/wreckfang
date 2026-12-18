import { tr, placeLabel, onLanguage } from "./language.js";
import { kits, tracks } from "./race.js";

async function request(path, body) {
  const response = await fetch(
    "/api/" + path,
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          keepalive: true,
        }
      : {},
  );
  if (!response.ok)
    throw Object.assign(new Error("Request failed"), {
      status: response.status,
    });
  return response.json();
}
export const session = () => request("session");
export const login = (handle, guest, credentials) =>
  request("login", { handle, guest, ...credentials });
export const trade = (handle, item, action, kit) =>
  request("shop", { handle, item, action, kit });
export const startRun = (handle, id, course, kit, difficulty) =>
  request("start", { handle, id, course, kit, difficulty });
export const logout = () => request("logout", {});
const pendingKey = (handle) => "wfPending:" + handle;
let writing = null;
let queue = [];
let driver = "";
function persist() {
  try {
    localStorage.setItem(pendingKey(driver), JSON.stringify(queue));
  } catch {}
}
let syncStatus;
function indicator(status = 0) {
  syncStatus = status;
  const text = !status
    ? ""
    : status === 401
      ? tr("세션 만료 · 새로고침")
      : tr("저장 대기 · 재시도");
  const el = document.querySelector("#sync");
  el.textContent = text;
  el.hidden = !text;
}
let onReward;
export function connect(handle, notify) {
  onReward = notify;
  driver = handle;
  try {
    queue = JSON.parse(localStorage.getItem(pendingKey(driver))) || [];
  } catch {
    queue = [];
  }
  if (queue.length) flush();
}
export function saveDriver(state, race) {
  if (!driver) return;
  if (
    queue.length > 1 &&
    !queue.at(-1).race &&
    queue.at(-1).state.kit === state.kit
  )
    queue.pop();
  const { wins, records, ...settings } = state;
  queue.push({ handle: driver, state: structuredClone(settings), race });
  persist();
  return flush();
}
export function flush() {
  if (!writing)
    writing = (async () => {
      try {
        while (queue.length) {
          let result;
          try {
            result = await request("save", queue[0]);
          } catch (e) {
            // A pre-ownership save for a now locked car mustn't block newer saves.
            if (e.status !== 403 || queue[0].state?.difficulty !== undefined)
              throw e;
            queue.shift();
            persist();
            continue;
          }
          if (queue[0].race) onReward?.(result, queue[0].race.id);
          queue.shift();
          persist();
        }
        indicator();
        return true;
      } catch (e) {
        indicator(e.status || 500);
        return false;
      }
    })().finally(() => (writing = null));
  return writing;
}
export function bindSync() {
  onLanguage(() => indicator(syncStatus));
  document.querySelector("#sync").onclick = async () => {
    if (syncStatus === 401) location.reload();
    else await flush();
  };
  addEventListener("online", () => flush());
}
const stamp = (ms) =>
  Math.floor(ms / 60000) +
  ":" +
  String(Math.floor(ms / 1000) % 60).padStart(2, "0") +
  "." +
  String(ms % 1000).padStart(3, "0");
export function showRecords(section, handle, icon, course, records) {
  const filter = { mine: false, course, order: "fast", page: 0 };
  const body = section.querySelector(".timings");
  const page = section.querySelector(".pageNumber");
  const previous = section.querySelector("[data-list=prev]"),
    next = section.querySelector("[data-list=next]");
  let version = 0;
  const load = async () => {
    const query = ++version;
    previous.disabled = next.disabled = true;
    body.textContent = tr("기록을 불러오는 중…");
    page.textContent = filter.page + 1;
    for (const b of section.querySelectorAll("[data-course]"))
      b.setAttribute("aria-pressed", +b.dataset.course === filter.course);
    const best = records[filter.course];
    section.querySelector(".recordBest").textContent =
      filter.course < 0
        ? tr("전체 서킷")
        : best
          ? tr("내 최고 ") +
            stamp(Math.round(best.race * 1000)) +
            "　/　LAP " +
            stamp(Math.round(best.lap * 1000))
          : tr("개인 기록 없음");
    for (const b of section.querySelectorAll(
      "[data-list=all],[data-list=mine]",
    ))
      b.setAttribute(
        "aria-pressed",
        (b.dataset.list === "mine") === filter.mine,
      );
    try {
      await flush();
      const result = await request("records", { ...filter, handle });
      if (query !== version) return;
      section.scrollTop = 0;
      page.textContent =
        filter.page +
        1 +
        " / " +
        result.pages +
        "　·　" +
        result.total +
        tr("건");
      previous.disabled = !filter.page;
      body.scrollTop = 0;
      next.disabled = !result.more;
      body.textContent = "";
      if (!result.runs.length)
        body.textContent = tr("아직 완주 기록이 없습니다.");
      for (const r of result.runs) {
        const row = document.createElement("div");
        row.className = "timing" + (r.handle === handle ? " self" : "");
        const medal = !filter.mine && r.position > 0 && r.position <= 3;
        row.innerHTML = `<span class="rank">${medal ? icon("cup") : ""}${filter.mine ? placeLabel(r.place) : (r.position ?? "—")}</span>
       <strong></strong><span>${kits[r.kit][0]}</span>
       <span>${tracks[r.course][0]}</span><time>${new Date(r.finished_at * 1000).toLocaleString("sv-SE").slice(2, 16)}</time>
       <b>${stamp(r.finish_ms)}</b><b>${stamp(r.best_lap)}</b>`;
        if (medal) row.firstChild.classList.add("trophy" + r.position);
        row.querySelector("strong").textContent = r.handle;
        row.querySelector("strong").title = r.handle;
        body.append(row);
      }
    } catch {
      if (query === version)
        body.textContent = tr(
          "기록을 불러오지 못했습니다. 다시 선택해 주세요.",
        );
    }
  };
  for (const button of section.querySelectorAll("[data-course]"))
    button.onclick = () => {
      filter.course = Number(button.dataset.course);
      filter.page = 0;
      load();
    };
  section.querySelector("[name=order]").onchange = (e) => {
    filter.order = e.target.value;
    filter.page = 0;
    load();
  };
  for (const b of section.querySelectorAll("[data-list]")) {
    b.onclick = () => {
      const a = b.dataset.list;
      if (a === "next") filter.page++;
      else if (a === "prev") filter.page--;
      else {
        filter.mine = a === "mine";
        filter.page = 0;
        section.querySelector("[name=order]").value = filter.order = filter.mine
          ? "latest"
          : "fast";
        section.querySelector(".rankNote").textContent = filter.mine
          ? tr("왼쪽 순위는 해당 경기의 최종 순위입니다.")
          : tr("코스별 개인 최고 기록에 순위를 표시합니다.");
      }
      load();
    };
  }
  load();
}
