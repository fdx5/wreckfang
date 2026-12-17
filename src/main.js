import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";
import { Audio } from "./audio.js";
import { Game, tracks, kits, mods, clamp } from "./game.js";
import { load, View } from "./renderer.js";
const $ = (s) => document.querySelector(s);
const main = $("main"),
  hud = $("#hud");
const paths = {
  flag: "M4 22V3m1 1c6-6 9 5 16-1v12c-7 6-10-5-16 1z M10 4v10m6-8v10M5 10c6-6 9 5 16-1",
  wrench: "M21 5l-5 5-3-3 5-5a7 7 0 0 0-9 9L2 18l4 4 7-7a7 7 0 0 0 8-10Z",
  keys: "M2 5h20v14H2z M6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M8 15h8",
  gear: "M10 2h4l1 3 3-1 3 4-2 2v4l2 2-3 4-3-1-1 3h-4l-1-3-3 1-3-4 2-2v-4L3 8l3-4 3 1z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  sound: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",
  mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
  full: "M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",
  cup: "M6 3h12v5q0 8-6 8T6 8z M6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 16v5M8 21h8",
  next: "M4 5l6 7-6 7m9-14 6 7-6 7",
  pause: "M6 4h3v16H6zM15 4h3v16h-3z",
  back: "M10 5l-7 7 7 7M4 12h17",
  shield: "M12 2l9 4q0 12-9 16Q3 18 3 6z",
  bolt: "M14 2L4 14h7l-1 8 10-12h-7z",
  rocket:
    "M6 13Q11 2 22 2q0 11-11 16zM7 11l-5 1 3-5 7-2M13 17l-1 5 5-3 2-7M7 17l-4 4",
  home: "M2 12l10-9 10 9M5 10v11h14V10",
  retry: "M4 10a8 8 0 1 1 1 7M4 4v7h7",
};
function icon(n) {
  return (
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    paths[n] +
    '"/></svg>'
  );
}
const opts = {
  music: 39,
  sfx: 82,
  mute: false,
  shake: true,
  quality: 0,
  kit: 0,
  best: 0,
};
try {
  Object.assign(opts, JSON.parse(localStorage.wfSave || "{}"));
} catch {}
function save() {
  try {
    localStorage.wfSave = JSON.stringify(opts);
  } catch {}
}
let mode = "loading",
  back = "home",
  game,
  view,
  held = {},
  delay = 0,
  slow = 0,
  frame = 0,
  total = 0,
  budget = 2073600,
  freeze = 0;
const audio = new Audio(opts);
const format = (n) => Math.floor(n).toLocaleString("en-US");
const button = (action, symbol, text, primary = false) =>
  `<button class="menu ${primary ? "hot" : ""}" data-go="${action}">${icon(symbol)}<span>${text}</span>${primary ? icon("next") : ""}</button>`;
const tool = (a, s, label) =>
  `<button class="tool" data-go="${a}" aria-label="${label}" title="${label}">${icon(s)}</button>`;
const toggles = () =>
  `<aside>${tool("mute", opts.mute ? "mute" : "sound", opts.mute ? "소리 켜기" : "음소거")}${tool("full", "full", "전체 화면")}</aside>`;
const page = (eng, kor, body, exit = true) =>
  `<section><small>${eng}</small><h2>${kor}</h2>${body}${exit ? button("back", "back", "돌아가기") : ""}</section>`;
const cards = (items, prefix) =>
  items
    .map(
      ([a, b], i) =>
        `<button class="choice ${prefix === "kit" && i === opts.kit ? "chosen" : ""}" data-go="${prefix + i}"><strong>0${i + 1}</strong><span>${a}<em>${b}</em></span>${prefix === "kit" && i === opts.kit ? "장착 중" : icon("next")}</button>`,
    )
    .join("");
function menu(next) {
  mode = next;
  held = {};
  hud.hidden = mode !== "play";
  const road =
    ["play", "pause", "result", "pit", "ending"].includes(mode) ||
    (mode === "options" && back === "pause");
  document.body.className = (road ? "road " : "") + mode;
  main.hidden = mode === "play" || mode === "ending";
  if (main.hidden) {
    main.innerHTML = "";
    return;
  }
  if (mode === "home") {
    main.innerHTML = `${toggles()}<div id="title">
 <h1>WRECK<span>FANG</span></h1>
 <div class="sub"><i></i>HIGHWAY COMBAT<i></i></div></div>
 <nav>${button("start", "flag", "출격하기", true)}${button("garage", "wrench", "정비소")}${button("guide", "keys", "조작법")}${button("options", "gear", "설정")}</nav>
 <footer>${icon("cup")} 최고 점수 <b>${format(opts.best)}</b></footer>
 <div id="version">V 0.1.0</div>`;
  } else if (mode === "garage")
    main.innerHTML = page(
      "GARAGE",
      "정비소",
      "<p>출격할 차량의 장비 구성을 선택하세요.</p>" + cards(kits, "kit"),
    );
  else if (mode === "guide")
    main.innerHTML = page(
      "FIELD MANUAL",
      "조작법",
      `<p>세 구간을 돌파하고 장갑 트럭을 파괴하세요.<br>전방의 적을 조준하면 기관포가 자동 발사됩니다.</p>
 <div class="rows">${[
   ["좌우 조향", "A D / ← →"],
   ["감속", "S / ↓"],
   ["무적 부스트 · 충각", "SHIFT"],
   ["유도 미사일", "SPACE"],
   ["일시정지", "ESC"],
 ]
   .map(([a, b]) => "<label>" + a + "<kbd>" + b + "</kbd></label>")
   .join("")}</div>
 <p>붉은 경고 구역을 피하고 초록색 수리 키트를 획득하세요. 연속 격파 시 점수가 최대 8배까지 올라갑니다.</p>`,
    );
  else if (mode === "options")
    main.innerHTML = page(
      "SETTINGS",
      "설정",
      `<div class="rows">
 ${[
   ["music", "음악"],
   ["sfx", "효과음"],
 ]
   .map(
     ([k, v]) =>
       `<label>${v}<input type="range" data-volume="${k}" value="${opts[k]}"><output>${opts[k]}</output></label>`,
   )
   .join("")}
 <label>소리<button data-go="mute">${opts.mute ? "꺼짐" : "켜짐"}</button></label>
 <label>화면 흔들림<button data-go="shake">${opts.shake ? "켜짐" : "꺼짐"}</button></label>
 <label>그래픽 품질<button data-go="quality">‹　${["자동", "성능", "균형", "고화질"][opts.quality]}　›</button></label></div>`,
    );
  else if (mode === "pause")
    main.innerHTML = page(
      "PAUSED",
      "일시정지",
      button("resume", "next", "계속하기", true) +
        button("start", "retry", "다시 시작") +
        button("options", "gear", "설정") +
        button("home", "home", "메인 메뉴"),
      false,
    );
  else if (mode === "pit")
    main.innerHTML = page(
      "SECTOR 0" + (game.stage + 1) + " CLEAR",
      "전투 정비",
      "<p>다음 구간에 적용할 강화를 하나 선택하세요.</p>" + cards(mods, "mod"),
      false,
    );
  else if (mode === "result") {
    let won = game.over === "won";
    main.innerHTML = page(
      won ? "MISSION COMPLETE" : "WRECKED",
      won ? "작전 성공" : "차량 파괴",
      `<div class="resultScore">${format(game.score)} <small>PTS</small></div>
 <p>주행 ${(game.d / 1000).toFixed(2)} km　 ·　격파 ${game.kills}대　 ·　최고 ${format(opts.best)}</p>` +
        button("start", "retry", "다시 출격", true) +
        button("home", "home", "메인 메뉴"),
      false,
    );
  }
}
function resize() {
  view?.resize([budget, 884736, 1536000, 3686400][opts.quality]);
  if (view && game && document.body.classList.contains("road"))
    view.draw(game, 0, false);
}
function event(name, e) {
  audio.event(name, e);
  view.event(name, e);
  if (name === "blast") freeze = e.type === 3 ? 0.11 : 0.043;
  if (name === "damage") freeze = 0.055;
}
function act(a) {
  audio.unlock();
  if (a !== "mute") audio.event("select");
  if (a === "start") {
    game = new Game(opts.kit, event);
    updateHud();
    view.fx.length = 0;
    view.shake = 0;
    view.flash = 0;
    delay = 0;
    freeze = 0;
    menu("play");
    resize();
  } else if (a === "full") {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  } else if (a === "back") menu(back);
  else if (a === "resume") menu("play");
  else if (["mute", "shake", "quality"].includes(a)) {
    if (a === "quality") {
      opts.quality = (opts.quality + 1) % 4;
      resize();
    } else opts[a] = !opts[a];
    audio.apply();
    save();
    if (mode !== "play") menu(mode);
  } else if (a.startsWith("kit")) {
    opts.kit = Number(a[3]);
    save();
    menu(mode);
  } else if (a.startsWith("mod")) {
    game.upgrade(Number(a[3]));
    view.fx = [];
    menu("play");
  } else {
    back = mode;
    menu(a);
  }
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-go]")?.dataset.go;
  if (a) act(a);
});
document.addEventListener("input", (e) => {
  const k = e.target.dataset.volume;
  if (!k) return;
  audio.unlock();
  opts[k] = Number(e.target.value);
  opts.mute = false;
  e.target.nextElementSibling.value = opts[k];
  audio.apply();
  save();
  const btn = $("[data-go=mute]");
  if (btn) btn.textContent = "켜짐";
});
const map = {
  KeyA: "left",
  ArrowLeft: "left",
  KeyD: "right",
  ArrowRight: "right",
  KeyS: "brake",
  ArrowDown: "brake",
  ShiftLeft: "boost",
  ShiftRight: "boost",
  Space: "rocket",
};
addEventListener("keydown", (e) => {
  if (mode === "loading" || mode === "ending") return;
  if (e.code === "Escape" && !e.repeat) {
    if (mode === "play") act("pause");
    else if (mode === "pause") act("resume");
    else if (["garage", "guide", "options"].includes(mode)) act("back");
    return;
  }
  if (mode === "play" && map[e.code]) {
    held[map[e.code]] = true;
    e.preventDefault();
    return;
  }
  if (e.repeat || e.target.matches("input")) return;
  if (mode === "home" && e.code === "Enter" && !e.target.matches("button"))
    act("start");
  if (e.code === "KeyM" && ["home", "play", "pause"].includes(mode))
    act("mute");
  if (mode !== "play" && ["ArrowDown", "ArrowUp"].includes(e.code)) {
    const list = [...document.querySelectorAll("main button:not(.tool)")];
    if (list.length)
      list[
        (list.indexOf(document.activeElement) +
          (e.code === "ArrowDown" ? 1 : -1) +
          list.length) %
          list.length
      ].focus();
  }
});
addEventListener("keyup", (e) => {
  if (map[e.code]) held[map[e.code]] = false;
});
for (const el of document.querySelectorAll("[data-key]")) {
  el.onpointerdown = (e) => {
    el.setPointerCapture(e.pointerId);
    held[el.dataset.key] = true;
  };
  el.onlostpointercapture = () => (held[el.dataset.key] = false);
}
function pause() {
  if (mode === "play") menu("pause");
  audio.update(game, false);
}
addEventListener("blur", pause);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pause();
    audio.ac?.suspend();
  } else audio.ac?.resume();
});
addEventListener("resize", resize);
$("#pause").innerHTML = icon("pause");
function updateHud() {
  const g = game,
    b = g.boss;
  const set = (id, str) => {
    let el = $(id);
    if (el.rendered !== str) {
      el.innerHTML = str;
      el.rendered = str;
    }
  };
  const bar = (n, col) =>
    `<div class="bar"><div style="width:${Math.round(100 * clamp(n))}%;background:${col}"></div></div>`;
  set(
    "#score",
    `<small>SCORE</small><b>${String(g.score).padStart(6, "0")}</b>${g.combo > 1 ? "<strong> ×" + g.combo + "</strong>" : ""}`,
  );
  set(
    "#route",
    `<small>${b ? "BOSS" : "SECTOR 0" + (g.stage + 1)}</small> ${b ? "아이언 죠" : tracks[g.stage]}${bar(b ? b.hp / b.max : g.progress, b ? "#ff4424" : "#ff8c28")}`,
  );
  set(
    "#status",
    `<div>${icon("shield")} ARMOR <b>${g.hp}</b></div>${bar(g.hp / g.max, g.hp > 30 ? "#f5f3de" : "#ff4416")}<div>${icon("bolt")} BOOST <kbd>SHIFT</kbd></div>${bar(g.boost / 100, "#4de5fa")}`,
  );
  set(
    "#speed",
    `<b>${Math.round(g.speed)}</b> KM/H<div class="rocket ${g.cd ? "" : "ready"}">${icon("rocket")} ${g.cd ? g.cd.toFixed(1) + " s" : "미사일"} <kbd>SPACE</kbd></div>`,
  );
  set(
    "#note",
    g.levelT < 3.4
      ? g.stage === 0
        ? "좌우로 조향 · 전방 자동 사격"
        : tracks[g.stage]
      : b && b.age < 2
        ? "경고　·　장갑 트럭 출현"
        : g.hp < 30
          ? "내구도 위험"
          : "",
  );
}
let last = 0,
  ui = 0;
function loop(now) {
  const elapsed = (now - last) / 1000;
  last = now;
  let dt = clamp(elapsed, 0, 0.07);
  if (mode === "play" || mode === "ending") {
    if (mode === "play") {
      if (freeze > 0) {
        freeze -= dt;
        dt *= 0.12;
      }
      let remaining = dt;
      while (remaining > 0) {
        const step = Math.min(remaining, 1 / 90);
        game.step(step, held);
        remaining -= step;
      }
      if (game.over) {
        opts.best = Math.max(opts.best, game.score);
        save();
        menu("ending");
        delay = 1.12;
      } else if (game.intermission) menu("pit");
      else if (now - ui >= 33) {
        updateHud();
        ui = now;
      }
      if (!opts.quality && elapsed < 0.18) {
        frame++;
        total += elapsed;
        if (total > 2) {
          if (frame / total < 49 && budget > 900000) {
            budget = Math.max(880000, budget * 0.74);
            resize();
            slow = 0;
          } else if (frame / total > 58 && budget < 2000000 && ++slow >= 5) {
            budget = Math.min(2073600, budget * 1.13);
            resize();
            slow = 0;
          }
          frame = total = 0;
        }
      }
    } else if ((delay -= dt) <= 0) menu("result");
    view.draw(game, dt, opts.shake);
  }
  audio.update(game, mode === "play");
  requestAnimationFrame(loop);
}
function dust() {
  for (let i = 0; i < 42; i++) {
    const p = document.createElement("i");
    p.style.cssText =
      "left:" +
      Math.random() * 100 +
      "%;bottom:" +
      Math.random() * 42 +
      "%;animation-delay:-" +
      Math.random() * 8 +
      "s;animation-duration:" +
      (Math.random() * 4 + 2) +
      "s;";
    $("#embers").append(p);
  }
}
try {
  await Promise.all([load(), document.fonts.ready]);
  view = new View();
  dust();
  menu("home");
  resize();
  requestAnimationFrame(loop);
} catch (e) {
  console.error(e);
  main.textContent = "리소스를 불러오지 못했습니다. 새로고침해 주세요.";
}
