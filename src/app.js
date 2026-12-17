import { supplies } from "./salvage.js";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";
import { Audio } from "./audio.js";
import {
  builds,
  arsenal,
  Race,
  Circuit,
  tracks,
  kits,
  paint,
  time,
  clamp,
} from "./race.js";
import { World } from "./world.js";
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
  weapon: null,
  kit: 2,
  color: 1,
  course: 0,
  records: {},
  wins: 0,
  cup: null,
};
try {
  Object.assign(opts, JSON.parse(localStorage.wfSave || "{}"));
} catch {}
function save() {
  try {
    localStorage.wfSave = JSON.stringify(opts);
  } catch {}
}
let hitTimer, confirmedTimer, burst;
function switchWeapon(index) {
  if (mode !== "play" || !arsenal[index]) return;
  game.player.weapon = index;
  audio.event("select");
}
function confirmHit(e) {
  const now = game.t;
  if (!burst || burst.c !== e.c || now - burst.time > 0.62)
    burst = { sum: 0, count: 0, c: e.c };
  burst.sum += e.amount;
  burst.count++;
  burst.time = now;
  const el = $("#damageReadout");
  const critical = e.breach || !e.c.hp;
  el.style.color = critical ? "#ff6232" : "#fff3ca";
  el.textContent =
    (e.breach ? "관통  " : "") +
    "−" +
    burst.sum +
    (burst.count > 1 ? "  ×" + burst.count : "");
  el.getAnimations().forEach((a) => a.cancel());
  el.animate(
    [
      { opacity: 1, transform: "scale(1.28)" },
      { opacity: 1, transform: "scale(1)", offset: 0.16 },
      { opacity: 1, offset: 0.66 },
      { opacity: 0, transform: "translateY(-.8rem)" },
    ],
    { duration: 650 },
  );
  const sight = $("#sight");
  sight.classList.add("confirmed");
  clearTimeout(confirmedTimer);
  confirmedTimer = setTimeout(() => sight.classList.remove("confirmed"), 110);
}
function feedback(text, color) {
  const el = $("#feedback");
  el.textContent = text;
  el.style.color = color;
  el.style.opacity = 1;
  clearTimeout(hitTimer);
  hitTimer = setTimeout(() => (el.style.opacity = 0), 710);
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
  cupMode = false;
const audio = new Audio(opts);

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

const courses = tracks.map((_, i) => new Circuit(i));
const aim = { x: 0.5, y: 0.41 };
let mouseTrigger = false,
  personBest = false,
  lapBest = false,
  leaderboard = [],
  place,
  round,
  champion;
function mini(track, cars = []) {
  const pts = track.frames.filter((_, i) => i % 6 === 0).map((a) => a.p);
  const minX = Math.min(...pts.map((p) => p.x)),
    maxX = Math.max(...pts.map((p) => p.x)),
    minZ = Math.min(...pts.map((p) => p.z)),
    maxZ = Math.max(...pts.map((p) => p.z));
  const k = 172 / Math.max(maxX - minX, maxZ - minZ);
  const coord = (p) => [
    100 + (p.x - (maxX + minX) / 2) * k,
    100 + (p.z - (maxZ + minZ) / 2) * k,
  ];
  track.mapCoord = coord;
  const points = pts.map((p) => coord(p).join(",")).join(" ");
  const [x, y] = coord(pts[0]);
  return `<svg class="mini" viewBox="0 0 200 200"><polygon points="${points}" stroke="#060a0e" stroke-width="13"/><polygon points="${points}" stroke="#e4ded2" stroke-width="6"/><rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#fa600b" stroke="#111"/>${cars
    .slice()
    .reverse()
    .map((c) => {
      const [x, y] = coord(track.point(c.s));
      return (
        '<circle id="dot' +
        c.id +
        '" cx="' +
        x +
        '" cy="' +
        y +
        '" r="' +
        (c.id ? 4 : 7) +
        '" fill="' +
        (c.id ? "#fff" : "#ff5712") +
        '" stroke="#121519"/>'
      );
    })
    .join("")}</svg>`;
}
function menu(next) {
  mode = next;
  held = {};
  mouseTrigger = false;
  hud.hidden = mode !== "play";
  const road =
    ["home", "play", "garage", "pause", "result", "ending"].includes(mode) ||
    (mode === "options" && back === "pause");
  document.body.className = (road ? "road " : "") + mode;
  main.hidden = mode === "play" || mode === "ending";
  if (main.hidden) {
    main.innerHTML = "";
    return;
  }
  if (mode === "home") {
    view.garage(opts.kit, opts.color, opts.weapon);
    main.innerHTML = `${toggles()}
 <div id="mark"><h1>WRECK<span>FANG<i></i></span></h1></div>
 <nav>${[
   ["select", "레이스 시작"],
   ["cup", opts.cup ? "챔피언십 계속" : "챔피언십"],
   ["garage", "차고"],
   ["guide", "조작법"],
   ["options", "설정"],
 ]
   .map(
     ([a, b], i) =>
       '<button data-go="' +
       a +
       '"><i>0' +
       (1 + i) +
       "</i><span>" +
       b +
       "</span>" +
       icon("next") +
       "</button>",
   )
   .join("")}</nav>
 <div class="pitplate"><b>27</b><div>${kits[opts.kit][0]}<small>통산 우승　${opts.wins}</small></div></div>`;
  } else if (mode === "garage") {
    view.garage(opts.kit, opts.color, opts.weapon);
    main.innerHTML =
      page(
        "GARAGE",
        "차고",
        '<div class="roster">' +
          kits
            .map(
              ([name], i) =>
                '<button class="' +
                (i === opts.kit ? "equipped" : "") +
                '" data-go="kit' +
                i +
                '"><small>0' +
                (i + 1) +
                "</small> " +
                name +
                "</button>",
            )
            .join("") +
          "</div>" +
          '<div class="spec"><b class="chosen">' +
          kits[opts.kit][0] +
          "</b>　" +
          kits[opts.kit][1] +
          "<br>" +
          Math.round(kits[opts.kit][2] * 3.6) +
          " km/h　 HP " +
          kits[opts.kit][5] +
          "　조향 " +
          builds[opts.kit].steer +
          "　기본 " +
          arsenal[builds[opts.kit].weapon].name +
          "</div>" +
          `<div class="paints">${paint.map((p, i) => '<button aria-label="도색 ' + (i + 1) + '" data-go="color' + i + '" style="background:#' + p.toString(16).padStart(6, "0") + '" class="' + (opts.color === i ? "picked" : "") + '"></button>').join("")}</div>` +
          '<div class="armory">' +
          arsenal
            .map(
              (w, i) =>
                '<button data-go="weapon' +
                i +
                '" class="' +
                ((opts.weapon ?? builds[opts.kit].weapon) === i
                  ? "equipped"
                  : "") +
                '">' +
                w.name +
                "</button>",
            )
            .join("") +
          "</div>",
      ) + '<div class="drag">↔　드래그해서 차량 회전</div>';
  } else if (mode === "select") {
    main.innerHTML = page(
      "QUICK RACE　/　8 DRIVERS",
      "서킷 선택",
      tracks
        .map(([name, eng], i) => {
          const track = courses[i],
            pb = opts.records[i];
          return `<button data-go="track${i}" class="circuit" style="--image:url(/${["vista", "refinery", "storm"][i]}.webp)"><span><small>0${i + 1}　 /　 ${eng}</small><strong>${name}</strong>${(track.length / 1000).toFixed(2)} km　·　3 LAPS　·　비포장 ${Math.round((track.frames.filter((f) => f.dirt).length / track.length) * 100)}%<br>베스트 랩　${time(pb?.lap)}</span>${mini(track)}</button>`;
        })
        .join(""),
    );
  } else if (mode === "guide") {
    main.innerHTML = page(
      "RACE SCHOOL",
      "조작법",
      `<p>8대가 3랩을 달립니다. 파괴되면 2.25초 뒤 복귀합니다.<br>앞차 뒤에 붙거나 드리프트하면 니트로가 충전됩니다.</p>
 <div class="rows">${[
   ["가속 / 제동", "W S  /  ↑ ↓"],
   ["조향", "A D  /  ← →"],
   ["드리프트 / 니트로", "SPACE  /  SHIFT"],
   ["주무기 전환", "숫자 1~8 / 무기 이름 터치"],
   ["조준 / 발사", "마우스 이동  /  좌클릭 또는 F"],
   ["실드 / 수리 / EMP 사용", "Q"],
   ["직사 로켓", "우클릭 또는 E"],
   ["후방 확인 / 일시정지", "C  /  ESC"],
 ]
   .map(([a, b]) => "<label>" + a + "<kbd>" + b + "</kbd></label>")
   .join(
     "",
   )}</div><p>빨간 제동 표시가 뜨면 권장 속도까지 감속하세요. 드리프트를 유지하다 놓으면 순간 가속합니다. 표시된 보급품은 빈 슬롯에 하나만 담을 수 있습니다.</p>`,
    );
  } else if (mode === "options")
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
  else if (mode === "result") {
    const title = cupMode
      ? round === 2
        ? champion
          ? "챔피언 등극"
          : "최종 순위"
        : "라운드 결과"
      : place === 1
        ? "우승"
        : "레이스 완주";
    main.innerHTML = page(
      cupMode
        ? "CHAMPIONSHIP　 /　 ROUND 0" + (round + 1)
        : "FINISH　 /　 " + tracks[round][1],
      title,
      `<p>클린 코너 ${game.player.clean}　·　격파 ${game.player.destroyed}<br>${place}위　·　${time(game.player.finish)}　·　BEST LAP　${time(Math.min(...game.player.splits))} ${personBest || lapBest ? " ★" : ""}</p>
 <div class="standings">${leaderboard.map((c, i) => '<div class="' + (c.id ? "" : "mine") + '"><strong>' + (i + 1) + "</strong><span>" + c.name + "</span>" + time(c.finish) + (cupMode ? "　 " + c.points + " PTS" : "") + "</div>").join("")}</div>` +
        (cupMode && round < 2
          ? button("cup", "flag", "다음 경기", true)
          : button("start", "retry", "다시 달리기", true)) +
        button("home", "home", "메인 메뉴"),
      false,
    );
  }
}
function resize() {
  if (mode === "loading") return;
  view?.resize([budget, 884736, 1536000, 3686400][opts.quality]);
  if (view?.race && document.body.classList.contains("road") && !view.inGarage)
    view.draw(0, false);
}
function event(name, e) {
  if (name === "count") {
    audio.ping(e ? 440 : 990, 0.4, 0, e ? 0.14 : 0.54);
    return;
  }
  if (name === "lap") {
    audio.event("repair");
    return;
  }
  if (name === "finish") {
    if (!e.c.id) audio.event("pit");
    return;
  }
  if (e.kind === "burn") return;
  view.event(name, e);
  const car = e.c || e.owner;
  if (car && Math.abs(game.gap(game.player, car)) > 75) return;
  if (
    name === "activate" ||
    name === "pickup" ||
    name === "clean" ||
    name === "jam" ||
    name === "block" ||
    name === "shift"
  ) {
    if (!car.id || e.source === game.player) audio.event(name, e);
    if (name === "block" && car.id && e.source === game.player)
      feedback("BLOCK  " + e.amount, "#69dbff");
  }
  if (name === "hit" && e.source === game.player && car.id) {
    if (e.impact) confirmHit(e);
    else feedback("RAM  " + e.amount + "   " + car.name, "#fff4cb");
  }
  if (
    name === "shed" &&
    !e.wheel &&
    (!car.id || Math.abs(game.gap(game.player, car)) < 21)
  )
    audio.event("shed", e);
  if (name === "shed" && e.source === game.player && car.hp)
    feedback(car.name + "  /  외장 파손", "#ff9a43");
  if (name === "shot") {
    if (!e.owner.id) audio.event(e.kind, e);
    else
      audio.play(
        {
          laser: "coil",
          rail: "whip",
          pulse: "pulse",
          rocket: "slug",
          scatter: "report",
          flame: "jet",
          shell: "blastwave",
        }[e.kind] || "punch",
        (e.kind === "flame" ? 0.021 : 0.19) /
          (1 + Math.abs(game.gap(game.player, car)) * 0.052),
        0.85 + Math.random() * 0.36,
        false,
        0,
        audio.fx,
        clamp((car.x - game.player.x) * 0.125, -0.84, 0.84),
      );
  }
  if (name === "boost" && !car.id) audio.event("boost");
  if (name === "hit") {
    if (!car.id)
      audio.event(e.impact ? "strike" : e.amount < 9 ? "metal" : "damage", e);
    else if (e.source === game.player && e.impact) {
      audio.event("strike", e);
    }
  }
  if (name === "wreck") {
    audio.event("blast", { dist: Math.abs(game.gap(game.player, car)) });
    if (e.source === game.player) feedback(car.name + "    WRECKED", "#ff7929");
  }
  if (
    name === "impact" &&
    (e.rocket || e.kind === "shell") &&
    e.p.distanceTo(game.pos(game.player)) < 95
  )
    audio.event("detonate", e);
  if (name === "respawn" && !car.id) audio.event("repair");
}
function start(id, cup) {
  // Give the browser a paint before uploading terrain, cars and shader programs.
  // A held throttle survives the move from the staging screen to the grid.
  mode = "staging";
  held = {};
  document.body.className = "staging";
  hud.hidden = true;
  main.hidden = false;
  main.innerHTML = `<section class="gridLoad"><small>0${id + 1}　/　${tracks[id][1]}</small><strong>${tracks[id][0]}</strong><i></i><span>출발 그리드 준비 중</span></section>`;
  requestAnimationFrame(() =>
    requestAnimationFrame(() => prepareGrid(id, cup)),
  );
}
function prepareGrid(id, cup) {
  cupMode = cup;
  round = id;
  opts.course = id;
  save();
  game = new Race(courses[id], opts.kit, event);
  game.player.weapon = opts.weapon ?? builds[opts.kit].weapon;
  burst = null;
  $("#damageReadout")
    .getAnimations()
    .forEach((a) => a.cancel());
  $("#feedback").textContent = "";
  delay = 0;
  aim.x = 0.5;
  aim.y = 0.41;
  const gas = held.gas;
  menu("play");
  held.gas = gas;
  view.start(game, opts.color);
  view.resize([budget, 884736, 1536000, 3686400][opts.quality]);
  updateHud();
}
function resolveRace() {
  // All eight cars must cross the line. Continue the same simulation after the player finishes.
  game.emit = () => {};
  for (let i = 0; i < 27000 && game.results.length < 8; i++) game.step(1 / 60);
  leaderboard = game.order;
  place = leaderboard.indexOf(game.player) + 1;
  if (place === 1) opts.wins++;
  const record = (opts.records[round] ??= { lap: Infinity, race: Infinity });
  const lap = Math.min(...game.player.splits);
  personBest = game.player.finish < record.race;
  lapBest = lap < record.lap;
  record.lap = Math.min(lap, record.lap);
  record.race = Math.min(game.player.finish, record.race);
  if (cupMode) {
    const points = opts.cup.points;
    leaderboard.forEach(
      (c, i) => (c.points = points[c.id] += [15, 12, 10, 8, 6, 4, 2, 1][i]),
    );
    opts.cup.round++;
    if (round === 2) {
      leaderboard.sort((a, b) => b.points - a.points);
      champion = !leaderboard[0].id;
      opts.cup = null;
    }
  }
  save();
  menu("result");
}
function act(a) {
  audio.unlock();
  if (a !== "mute") audio.event("select");
  if (a === "start") start(round, cupMode && !!opts.cup);
  else if (a.startsWith("track")) start(Number(a[5]), false);
  else if (a === "cup") {
    opts.cup ??= { round: 0, points: Array(8).fill(0) };
    start(opts.cup.round, true);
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
  } else if (
    a.startsWith("weapon") ||
    a.startsWith("kit") ||
    a.startsWith("color")
  ) {
    if (a.startsWith("kit")) opts.weapon = null;
    opts[a.slice(0, -1)] = Number(a.at(-1));
    save();
    menu(mode);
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
  KeyW: "gas",
  ArrowUp: "gas",
  KeyS: "brake",
  ArrowDown: "brake",
  ShiftLeft: "boost",
  ShiftRight: "boost",
  Space: "drift",
  KeyC: "look",
  KeyF: "fire",
};
function rocket() {
  if (mode === "play" && !held.look)
    game.fire(game.player, view.direction(aim.x, aim.y, true), true);
}
addEventListener("keydown", (e) => {
  if (mode === "loading" || mode === "ending") return;
  if (e.code === "Escape" && !e.repeat) {
    if (mode === "play") act("pause");
    else if (mode === "pause") act("resume");
    else if (["select", "garage", "guide", "options"].includes(mode))
      act("back");
    return;
  }
  if ((mode === "play" || mode === "staging") && map[e.code]) {
    held[map[e.code]] = true;
    e.preventDefault();
    return;
  }
  if (e.repeat || e.target.matches("input")) return;
  if (mode === "play" && /^Digit[1-8]$/.test(e.code))
    switchWeapon(Number(e.code.at(-1)) - 1);
  if (mode === "play" && e.code === "KeyQ") game.tryItem(game.player);
  if (mode === "play" && e.code === "KeyE") rocket();
  if (mode === "home" && e.code === "Enter" && !e.target.matches("button"))
    act("select");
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
    if (el.dataset.key === "weapon")
      switchWeapon((game.player.weapon + 1) % arsenal.length);
    if (el.dataset.key === "item") game.tryItem(game.player);
    if (el.dataset.key === "rocket") rocket();
  };
  el.onlostpointercapture = () => (held[el.dataset.key] = false);
}
function target(e) {
  aim.x = e.clientX / innerWidth;
  aim.y = e.clientY / innerHeight;
  $("#sight").style.left = aim.x * 100 + "%";
  $("#sight").style.top = aim.y * 100 + "%";
}
addEventListener("pointerdown", (e) => {
  if (e.target.closest("button,input")) return;
  if (mode === "play") {
    target(e);
    if (e.button === 2) rocket();
    if (e.button === 0) {
      mouseTrigger = e.pointerId;
      if (!held.look) game.fire(game.player, view.direction(aim.x, aim.y));
    }
  } else if (mode === "garage") {
    view.drag = true;
  }
});
addEventListener("pointermove", (e) => {
  if (
    mode === "play" &&
    (e.pointerType === "mouse" || mouseTrigger === e.pointerId) &&
    !e.target.closest("button")
  )
    target(e);
  if (mode === "garage" && view.drag) {
    view.orbit -= e.movementX * 0.009;
    view.lift = clamp(view.lift + e.movementY * 0.003, 0.04, 0.64);
  }
});
for (const ev of ["pointercancel", "pointerup"])
  addEventListener(ev, (e) => {
    if (mouseTrigger === e.pointerId) mouseTrigger = false;
    view.drag = false;
  });
addEventListener("contextmenu", (e) => {
  if (mode === "play") e.preventDefault();
});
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
    c = g.player,
    rank = g.rank;
  function set(id, text) {
    const el = $(id);
    if (el.val !== text) {
      el.innerHTML = text;
      el.val = text;
    }
  }
  const bar = (n, col) =>
    `<div class="bar"><div style="width:${Math.round(clamp(n) * 100)}%;background:${col}"></div></div>`;
  set(
    "#score",
    `<small>POSITION</small><b>${rank}</b><strong> / 8</strong><div class="lap">LAP　${c.lap} / 3</div>`,
  );
  set(
    "#route",
    `<small>${tracks[round][1]}</small>　${time(g.t)} ${bar(Math.max(0, c.s) / g.goal, "#ff6b18")}<div class="split">BEST　${time(Math.min(opts.records[round]?.lap ?? Infinity, ...c.splits))}</div>`,
  );
  set(
    "#status",
    `<div>${icon("shield")} HP <b>${c.hp} / ${c.maxHP}</b></div>${bar(c.hp / c.maxHP, c.hp > c.maxHP * 0.28 ? "#fff1dc" : "#ff4122")}<div>${icon("bolt")} ${c.turbo && c.boost < 1 ? "지속 분사" : "NITRO"} <kbd>SHIFT</kbd></div>${bar(c.boost / 100, "#75e4ff")}`,
  );
  set(
    "#speed",
    `<i class="gear">${c.v < 1 ? "N" : Math.min(6, 1 + Math.floor(c.v / 13))}</i> <b>${String(Math.round(g.speed)).padStart(3, "0")}</b> KM/H ${bar((c.v % 13) / 13, "#ff7429")}<div class="rocket">${icon("rocket")} ${c.rocket ? c.rocket.toFixed(1) + " s" : "ROCKET"} <kbd>E</kbd></div>`,
  );
  let note = g.toast
    ? g.notice
    : c.ghost
      ? "복귀 보호　" + c.ghost.toFixed(1)
      : c.hot
        ? "주무기 과열"
        : c.drift
          ? "DRIFT " + Math.round(c.charge * 100) + "%"
          : c.turbo
            ? "NITRO"
            : c.draft
              ? "SLIPSTREAM"
              : g.track.at(c.s).dirt
                ? "GRAVEL"
                : "";

  const ahead = g.corner(c);
  const item = c.item ? supplies[c.item] : ["빈 슬롯", 0xa0aab4];
  const slot = $("#item");
  slot.style.color = "#" + item[1].toString(16);
  set(
    "#item",
    icon(
      { shield: "shield", emp: "bolt", repair: "wrench" }[c.item] || "shield",
    ) +
      " " +
      item[0] +
      "<kbd>Q</kbd>",
  );
  set(
    "#turn",
    ahead && ahead.distance < Math.max(83, c.v * 2.34) && g.t > 0 && !c.dead
      ? `<span class="${ahead.brake ? "braking" : ""}">${ahead.dir < 0 ? "❮❮ " : ""}${ahead.brake ? "제동" : "코너"}　${Math.round(ahead.speed * 3.6)} <small>km/h</small> ${ahead.dir > 0 ? " ❯❯" : ""}</span> <em>${Math.max(0, Math.round(ahead.distance))} m</em>`
      : "",
  );
  set(
    "#warning",
    c.dead
      ? ""
      : c.off
        ? "코스 이탈"
        : c.jam
          ? "EMP　" + c.jam.toFixed(1)
          : c.slide > 0.24
            ? "접지력 상실"
            : c.shield
              ? "실드 " + c.shield + "　" + c.guard.toFixed(1) + "s"
              : c.burn
                ? "엔진 화재"
                : c.charge > 0.52
                  ? "드리프트 가속 준비"
                  : "",
  );

  const gasHint = matchMedia("(pointer:coarse)").matches
    ? "오른쪽 아래 가속 버튼"
    : "가속　 W / ↑";
  if (c.v < 2 && !c.dead) note = gasHint;
  set("#note", g.t > 1 ? note : "");
  set(
    "#start",
    g.t < 0
      ? `<div class="lights">${[0, 1, 2].map((i) => '<i class="' + (g.t >= -3 + i ? "red" : "") + '"></i>').join("")}</div><span>${gasHint}</span>`
      : g.t < 0.85
        ? "GO!"
        : c.dead
          ? "RESPAWN　" + c.dead.toFixed(1)
          : "",
  );
  set(
    "#weapon",
    "<kbd>" + (c.weapon + 1) + "</kbd> " + arsenal[c.weapon].name + "　›",
  );
  const readout = $("#damageReadout");
  readout.style.left = Math.min(aim.x * 100 + 3.4, 76) + "%";
  readout.style.top = aim.y * 100 - 2.9 + "%";
  const sight = $("#sight");
  sight.hidden = !!(c.dead || c.ghost || c.jam || held.look || g.t < 0);
  sight.style.setProperty("--spread", c.heat * 1.9 + "rem");
  sight.style.setProperty("--heat", c.heat * 100 + "%");
  const inRange = sight.hidden ? null : g.sight(view.direction(aim.x, aim.y));
  const rocketTarget =
    sight.hidden || c.rocket
      ? null
      : g.sight(view.direction(aim.x, aim.y, true), true);
  sight.dataset.rocket = rocketTarget
    ? rocketTarget.shield
      ? "shield"
      : "hit"
    : "";
  sight.classList.toggle("onTarget", !!inRange);
  sight.style.color = inRange
    ? inRange.shield
      ? "#33dcff"
      : "#ff232b"
    : c.hot
      ? "#ffaa32"
      : "white";
  sight.dataset.target = inRange ? (inRange.shield ? "shield" : "hit") : "";
  sight.style.left = aim.x * 100 + "%";
  sight.style.top = aim.y * 100 + "%";
  if ($("#map").course !== g.track) {
    $("#map").course = g.track;
    $("#map").innerHTML = mini(g.track, g.cars);
  }
  for (const car of g.cars) {
    const [x, y] = g.track.mapCoord(g.track.point(car.s, car.x)),
      dot = $("#dot" + car.id);
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", y);
  }
}
let last = 0,
  ui = 0,
  pitElapsed = 0;
function loop(now) {
  const elapsed = (now - last) / 1000;
  last = now;
  const dt = clamp(elapsed, 0, 0.085);
  if (mode === "play") {
    const g = game;
    if ((mouseTrigger || held.fire) && !held.look && !g.player.gun)
      g.fire(g.player, view.direction(aim.x, aim.y));
    let left = dt;
    while (left > 0 && !g.player.finish) {
      const t = Math.min(left, 1 / 100);
      g.step(t, held);
      left -= t;
    }
    view.draw(dt, opts.shake, held.look);
    if (g.player.finish) {
      menu("ending");
      delay = 2.45;
    } else if (now - ui > 32) {
      updateHud();
      ui = now;
    }
    if (!opts.quality && elapsed < 0.18) {
      frame++;
      total += elapsed;
      if (total > 2) {
        if (frame / total < 49 && budget > 900000) {
          budget = Math.max(880000, budget * 0.73);
          resize();
          slow = 0;
        } else if (frame / total > 58 && budget < 2000000 && ++slow >= 5) {
          budget = Math.min(2073600, budget * 1.14);
          resize();
          slow = 0;
        }
        frame = total = 0;
      }
    }
  } else if (mode === "ending") {
    view.finish(2.45 - delay);
    delay -= dt;
    if (delay <= 0) resolveRace();
  } else if (mode === "garage" || mode === "home") {
    pitElapsed += dt;
    if (mode === "garage" || pitElapsed >= 0.032) {
      view.showroom(pitElapsed, mode === "home");
      pitElapsed = 0;
    }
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

const init = async () => {
  try {
    view = new World();
    await Promise.all([
      view.init(),
      document.fonts.load("100px Anton"),
      document.fonts.load('700 60px "Barlow Condensed"'),
    ]);
    dust();
    menu("home");
    resize();
    requestAnimationFrame(loop);
  } catch (e) {
    console.error(e);
    main.textContent =
      "WebGL 2 초기화에 실패했습니다. 브라우저의 하드웨어 가속을 확인해 주세요.";
  }
};
init();
