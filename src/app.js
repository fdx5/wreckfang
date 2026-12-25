import { startPhase } from "./timing.js";
import {
  tr,
  language,
  placeLabel,
  preference,
  setLanguage,
  bindStaticLabels,
} from "./language.js";
import { loadBar, countLoads } from "./loading.js";
import { stuntHint } from "./stunts.js";
import { skyHint } from "./skyway.js";
import { recoilPercent } from "./special.js";
import { loadDetail, loadSunlight } from "./detail.js";
import {
  session,
  login,
  startRun,
  logout,
  connect,
  saveDriver,
  flush,
  bindSync,
  showRecords,
} from "./drivers.js";
import { asset } from "./assets.js";
import horizons from "./horizons.webp";
import woodlandPreview from "./echo.jpg";
import ironValley from "./loading/iron-valley.jpg";
import stormRidge from "./loading/storm-ridge.jpg";
import prismIce from "./loading/prism-ice.jpg";
import echoWoods from "./loading/echo-woods.jpg";
import azureCoast from "./loading/azure-coast.jpg";

import tempest from "./tempest.webp";
import {
  Controls,
  bindings,
  actionFor,
  defaults,
  label,
  rebind,
  restoreKeys,
  TouchDrive,
  wheelInput,
  aimDelta,
  readTouchLayout,
  writeTouchLayout,
  touchLayout,
  pedalAt,
} from "./controls.js";
import { supplies } from "./salvage.js";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";
import "./entry.css";
import "./shop.css";
import "./language.css";
import "./tablet.css";
import { assignGoals, goalLabel } from "./flair.js";
import {
  desktopGovernor,
  tabletGovernor,
  tablet,
  markLoading,
  loadedSafely,
} from "./device.js";
import { currentWeapon, leadPoint, nearestTarget } from "./auto-aim.js";
if (tablet) document.documentElement.dataset.tablet = "";
import { store } from "./storefront.js";
import { difficulties, rates, rewardFor, startNumber } from "./catalog.js";
import { rivalShot } from "./weapon-sound.js";
import { Audio } from "./audio.js";
import {
  builds,
  arsenal,
  Race,
  Circuit,
  tracks,
  kits,
  time,
  clamp,
  rocketCapacity,
} from "./race.js";
import { World } from "./world.js";
// URL imports keep these out of the initial JS transfer. Only the selected
// circuit gets an image request, independently of the race asset loader.
const gridArt = [null, ironValley, stormRidge, prismIce, echoWoods, azureCoast];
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
const layout = readTouchLayout();
const defaultVolume = 82;
const opts = {
  music: defaultVolume,
  sfx: defaultVolume,
  mixVersion: 1,
  mute: false,
  shake: true,
  quality: 0,
  difficulty: 0,
  automatic: true,
  buttons: true,
  assist: true,
  steering: 100,
  aimSpeed: 100,
  kit: 0,
  color: 1,
  course: 0,
  records: {},
  wins: 0,
  cup: null,
};
let driver,
  loginMessage = "",
  remembered = "",
  legacy = false,
  raceId;
opts.keys = restoreKeys();
function openDriver(account) {
  driver = account;
  Object.assign(opts, account.state);
  opts.keys = restoreKeys(opts.keys);
  connect(account.handle, (result, id) => {
    if (driver.guest) return;
    driver.gold = result.gold;
    document
      .querySelectorAll("[data-gold]")
      .forEach(
        (el) => (el.textContent = result.gold.toLocaleString("ko-KR") + " G"),
      );
    if (id === raceId && $("#prize"))
      $("#prize").textContent = result.reward
        ? "+" + result.reward + tr(" G 지급 완료")
        : tr("정산 종료 · 잔액 ") + result.gold + " G";
  });
  audio.apply();
  menu("home");
  resize();
}
const keyName = (action) => label(opts.keys[action]);
const controls = new Controls(),
  touchDrive = new TouchDrive(),
  held = controls.held;
let editing = null,
  touchMode = tablet || matchMedia("(pointer:coarse)").matches,
  touchGuide = touchMode,
  guideBack = "home";
function save(race) {
  if (driver) saveDriver(opts, race);
}
let hitTimer, confirmedTimer, burst;
function switchWeapon() {
  if (mode !== "play") return;
  if (game.switchWeapon(game.player)) audio.event("select");
  else if (game.player.special?.cool)
    game.message(
      tr("특수 무기 충전 중 · ") +
        Math.ceil(game.player.special.cool) +
        tr("초"),
      1,
    );
  else if (game.player.pickupWeapon === null)
    game.message(tr("주황색 무기 보급품을 획득하세요"), 1.1);
}
let hitAnimation;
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
    (e.breach ? tr("관통  ") : "") +
    "−" +
    burst.sum +
    (burst.count > 1 ? "  ×" + burst.count : "");
  // Replay one compositor animation per volley without forcing a style
  // flush to discover and cancel animations on every hit.
  if (!hitAnimation) {
    hitAnimation = el.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 1, transform: "translateY(-.13rem)", offset: 0.66 },
        { opacity: 0, transform: "translateY(-.8rem)" },
      ],
      { duration: 650 },
    );
  } else {
    hitAnimation.currentTime = 0;
    hitAnimation.play();
  }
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
  frame = 0,
  late = 0,
  total = 0,
  cupMode = false;
const governor = tabletGovernor();
const desktop = desktopGovernor();
const audio = new Audio(opts);

const button = (action, symbol, text, primary = false) =>
  `<button class="menu ${primary ? "hot" : ""}" data-go="${action}">${icon(symbol)}<span>${text}</span>${primary ? icon("next") : ""}</button>`;
const tool = (a, s, label) =>
  `<button class="tool" data-go="${a}" aria-label="${label}" title="${label}">${icon(s)}</button>`;
const toggles = () =>
  `<aside>${tool("mute", opts.mute ? "mute" : "sound", opts.mute ? tr("소리 켜기") : tr("음소거"))}${tool("full", "full", tr("전체 화면"))}</aside>`;
const page = (eng, kor, body, exit = true) =>
  `<section><small>${eng}</small><h2>${kor}</h2>${body}${exit ? button("back", "back", tr("돌아가기")) : ""}</section>`;
const cards = (items, prefix) =>
  items
    .map(
      ([a, b], i) =>
        `<button class="choice ${prefix === "kit" && i === opts.kit ? "chosen" : ""}" data-go="${prefix + i}"><strong>0${i + 1}</strong><span>${a}<em>${b}</em></span>${prefix === "kit" && i === opts.kit ? tr("장착 중") : icon("next")}</button>`,
    )
    .join("");

const courses = [];
const course = (i) => (courses[i] ??= new Circuit(i));
const aim = { x: 0.5, y: 0.41 };
let personBest = false,
  lapBest = false,
  leaderboard = [],
  place,
  round,
  champion;
function mini(track, cars = []) {
  const line = track.frames.filter((_, i) => i % 6 === 0),
    pts = line.map((a) => a.p);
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
  // The suspended course, with the open jump left dark.
  const deck = [[], []];
  for (const f of line)
    if (f.sky)
      (f.gap ? deck[1] : (deck[+!!deck[1].length * 2] ??= [])).push(f.p);
  const [x, y] = coord(pts[0]);
  return `<svg class="mini" viewBox="0 0 200 200"><polygon points="${points}" stroke="#060a0e" stroke-width="13"/><polygon points="${points}" stroke="#e4ded2" stroke-width="6"/>${deck.map((part, i) => `<polyline points="${part.map((p) => coord(p).join(",")).join(" ")}" fill="none" stroke="${i === 1 ? "#48c9ff" : "#ff6a14"}" stroke-width="6" ${i === 1 ? 'stroke-dasharray="3 5"' : ""}/>`).join("")}<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#fa600b" stroke="#111"/>${cars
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
const rateLabel = (i) =>
  driver.guest ? tr("게스트") : tr("골드 ") + rates[i] + "%";
function difficultyPicker() {
  return `<div class="difficulty" role="group" aria-label="${tr("CPU 난이도와 골드 지급률")}">${difficulties.map((name, i) => `<button data-go="level${i}" aria-pressed="${opts.difficulty === i}">${name}${driver.guest ? "" : `<b>${rateLabel(i)}</b>`}</button>`).join("")}</div>`;
}
function menu(next) {
  clearInputs(mode === "staging" && next === "play");
  editing = null;
  mode = next;
  if (mode === "play") {
    setDevice(touchMode);
    resetSamples();
  }
  hud.hidden = mode !== "play";
  const road =
    ["login", "home", "play", "garage", "pause", "result", "ending"].includes(
      mode,
    ) ||
    (mode === "options" && back === "pause");
  document.body.className = (road ? "road " : "") + mode;
  main.hidden = mode === "play" || mode === "ending";
  if (main.hidden) {
    main.innerHTML = "";
    return;
  }
  if (mode === "login") {
    view.garage(opts.kit, opts.color);
    main.innerHTML = `<div class="tongues" role="group" aria-label="한국어 / English">${[
      ["ko", "한국어"],
      ["en", "English"],
    ]
      .map(
        ([id, name]) =>
          `<button type="button" lang="${id}" data-tongue="${id}" aria-pressed="${language === id}">${name}</button>`,
      )
      .join("")}</div><section class="signin">
    <div class="entryStrip"><i></i> MOTORSPORT　 /　 COMBAT SERIES</div><h1>WRECK<span>FANG</span></h1>
    <form><label for="handle">${tr("드라이버 ID")} <span>DRIVER　/　01</span></label><div class="idField"><b>27</b>
    <input id="handle" name="handle" autocomplete="username" placeholder="${tr("아이디 입력 · 4자 이상")}" maxlength="24" spellcheck="false" autocapitalize="off"><i></i></div>
    <div class="idField"><b>✳</b><input type="password" aria-label="${tr("비밀번호")}" id="password" name="password" placeholder="${tr("비밀번호 · 4자 이상")}" maxlength="128" autocomplete="current-password"><i></i></div>
    <div class="idField" hidden><b>✓</b><input type="password" aria-label="${tr("비밀번호 확인")}" id="confirmPassword" placeholder="${tr("비밀번호 확인")}" maxlength="128" autocomplete="new-password"><i></i></div>
    <p role="status"></p>
    <button type="submit" class="menu hot"></button>
    <button type="button" id="authMode"></button>
    <button class="menu" type="button" id="guest">${icon("flag")}${tr("게스트로 시작")}</button>
    <p>${tr("완주 기록과 ID는 공개됩니다. 골드 획득과 상점 이용은 회원 전용입니다.")}</p></form><a class="makingLink" href="/making-of/" target="_blank" rel="noopener">${tr("게임 소개 · 제작 노트 ↗")}</a></section>`;
    $("#handle").value = remembered;
    let register = false,
      setup = legacy;
    function auth() {
      $("#confirmPassword").parentElement.hidden = !(register || setup);
      $("#password").autocomplete =
        register || setup ? "new-password" : "current-password";
      $("#handle").readOnly = setup;
      $(".signin .hot").innerHTML =
        (setup
          ? tr("비밀번호 등록")
          : register
            ? tr("회원가입")
            : tr("로그인")) + icon("next");
      $("#authMode").textContent =
        register || setup ? tr("로그인으로 돌아가기") : tr("새 ID로 회원가입");
      $(".signin [role=status]").textContent = setup
        ? tr("기존 ID입니다. 새 비밀번호를 두 번 입력하세요.")
        : register
          ? tr("ID는 문자·숫자·_·- 4~24자입니다.")
          : loginMessage ||
            tr("기존 회원은 첫 로그인에서 비밀번호를 등록하세요.");
    }
    auth();
    $("#authMode").onclick = () => {
      register = !setup && !register;
      setup = false;
      $("#confirmPassword").value = $("#password").value = "";
      if (register) $("#handle").value = "";
      auth();
      $("#handle").focus();
    };
    const enter = async (guest) => {
      const form = $(".signin form");
      const status = $(".signin [role=status]");
      const name = $("#handle").value.trim().normalize("NFC");
      if (
        !guest &&
        (!/^[\p{L}\p{N}_-]{4,24}$/u.test(name) || /^guest[0-9]+$/i.test(name))
      ) {
        status.textContent = tr(
          "문자·숫자·_·- 4~24자 · Guest 번호는 전용 ID입니다.",
        );
        return;
      }
      const password = $("#password").value;
      if (!guest && [...password.trim()].length < 4) {
        status.textContent = tr("비밀번호를 4자 이상 입력하세요.");
        return;
      }
      if (
        !guest &&
        (setup || register) &&
        password !== $("#confirmPassword").value
      ) {
        status.textContent = tr("비밀번호가 일치하지 않습니다.");
        return;
      }
      if (form.inert) return;
      form.inert = true;
      status.textContent = tr("드라이버 확인 중…");
      audio.unlock();
      try {
        openDriver(
          await login(name, guest, guest ? {} : { password, register, setup }),
        );
      } catch (e) {
        form.inert = false;
        if (e.status === 428) {
          setup = true;
          auth();
          $("#confirmPassword").focus();
          return;
        }
        status.textContent =
          {
            401: tr("ID 또는 비밀번호를 확인하세요."),
            403: tr("이전에 로그인했던 기기에서 비밀번호를 설정하세요."),
            409: tr("이미 사용 중인 ID입니다."),
            429: tr("잠시 후 다시 시도해 주세요."),
          }[e.status] || tr("로그인 실패 · 서버 연결을 확인해 주세요.");
      }
    };
    $("form").onsubmit = (e) => {
      e.preventDefault();
      enter(false);
    };
    $("#guest").onclick = () => enter(true);
  } else if (mode === "records") {
    main.innerHTML = page(
      "TIMING　/　03",
      tr("기록"),
      `
      <div class="recordCourses" role="group" aria-label="${tr("서킷별 기록")}"><button data-course="-1">${tr("전체")}</button>${tracks.map(([name], i) => `<button data-course="${i}">${mini(course(i))}<span>${name}</span></button>`).join("")}</div>
      <div class="listTools">
        <div class="tabs"><button data-list="all">${tr("전체 기록")}</button><button data-list="mine">${tr("내 이력")}</button></div>
        <div class="recordBest"></div>
        <select name="order" aria-label="${tr("정렬")}"><option value="fast">${tr("빠른 기록순")}</option><option value="latest">${tr("최신순")}</option></select>
      </div>
      <div class="rankNote">${tr("코스별 개인 최고 기록에 순위를 표시합니다.")}</div>
      <div class="timing timingHead"><span>${tr("순위")}</span><span>${tr("드라이버")}</span><span>${tr("차종")}</span><span>${tr("서킷")}</span><span>${tr("완주 일시")}</span><span>${tr("완주 기록")}</span><span>${tr("베스트 랩")}</span></div>
      <div class="timings" aria-live="polite"></div>
      <div class="pager"><button data-list="prev">${tr("‹ 이전")}</button><span class="pageNumber">1</span><button data-list="next">${tr("다음 ›")}</button></div>
    `,
    );
    showRecords(
      $(".records section"),
      driver.handle,
      icon,
      opts.course,
      opts.records,
    );
  } else if (mode === "home") {
    view.garage(opts.kit, opts.color, driver.equipped);
    view.warmCircuit();
    main.innerHTML = `${toggles()}${driver.guest ? "" : `<strong id="gold" data-gold>${driver.gold.toLocaleString("ko-KR")} G</strong>`}<button data-go="logout" id="driverName"><strong></strong>　${tr("로그아웃")}</button>
 <div id="mark"><h1>WRECK<span>FANG<i></i></span></h1></div>
 <nav>${[
   ["select", tr("레이스 시작")],
   ["cup", opts.cup ? tr("챔피언십 계속") : tr("챔피언십")],
   driver.guest ? ["swapCar", tr("차량 변경")] : ["garage", tr("상점")],
   ["records", tr("기록")],
   ["guide", tr("조작법")],
   ["options", tr("설정")],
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
 <div class="pitplate"><b>${startNumber(driver.equipped)}</b><div>${kits[opts.kit][0]}<small>${tr("통산 우승")}　${opts.wins}</small></div></div>`;
    $("#driverName strong").textContent = driver.handle;
  } else if (mode === "garage") {
    store(main, view, driver, opts, save, audio);
    resize();
  } else if (mode === "cup") {
    const i = opts.cup?.round || 0;
    main.innerHTML = page(
      "CHAMPIONSHIP　/　ROUND 0" + (i + 1),
      tr("챔피언십"),
      difficultyPicker() +
        button("cupStart", "flag", tracks[i][0] + tr(" 출발"), true),
    );
  } else if (mode === "select") {
    main.innerHTML = page(
      "QUICK RACE　/　8 DRIVERS",
      tr("서킷 선택"),
      difficultyPicker() +
        '<div class="routes">' +
        tracks
          .map(([name, eng], i) => {
            const track = course(i),
              pb = opts.records[i];
            const image =
              i === 2
                ? tempest
                : i < 3
                  ? asset(["vista", "refinery", "storm"][i] + ".webp")
                  : i === 4
                    ? woodlandPreview
                    : horizons;
            const surface = [
              tr("비포장"),
              tr("비포장"),
              tr("비포장"),
              tr("빙판"),
              tr("숲길"),
              tr("모래"),
            ][i];
            return `<button data-go="track${i}" class="circuit" style="--image:url(${image});--strip:${[72, 72, 72, 0, 50, 100][i]}%;--tint:${["#ff7434", "#ffc04b", "#e9aaba", "#7ae4ff", "#a6eb80", "#5ceade"][i]}"><span><small>0${i + 1}　 /　 ${language === "en" && track.stunt ? tr(track.stunt.name) : eng + (track.stunt ? "　·　" + tr(track.stunt.name) : "")}</small><strong>${name}</strong>${(track.length / 1000).toFixed(2)} km · 3 LAPS · ${surface} ${Math.round((track.frames.filter((f) => f.dirt).length / track.length) * 100)}%<br>${tr("베스트 랩")}　${time(pb?.lap)}</span>${mini(track)}</button>`;
          })
          .join("") +
        "</div>",
    );
  } else if (mode === "guide") {
    const hints = touchGuide
      ? `<div class="rows">
      <label>${tr("좌우 조향")}<button data-go="buttons">${opts.buttons ? tr("좌우 버튼") : tr("슬라이드")}</button></label>
      <label>${tr("코너 보조")}<button data-go="assist" aria-pressed="${opts.assist}">${opts.assist ? tr("켜짐") : tr("꺼짐")}</button></label>
      <label>${tr("터치 자동 가속")}<button data-go="automatic" aria-pressed="${opts.automatic}">${opts.automatic ? tr("켜짐") : tr("꺼짐")}</button></label>
      <label>${tr("조향 패드 위치")}<button data-go="right">${layout.right ? tr("오른쪽") : tr("왼쪽")}</button></label>
      <label>${tr("자동 조준")}<button data-go="autoAim" aria-pressed="${layout.autoAim}">${layout.autoAim ? tr("켜짐") : tr("꺼짐")}</button></label>
      <label>${tr("조준하며 발사")}<button data-go="dragFire" aria-pressed="${layout.dragFire}">${layout.dragFire ? tr("켜짐") : tr("꺼짐")}</button></label>
      <label>${tr("버튼 크기")}<input type="range" data-layout="size" min="85" max="125" step="5" value="${layout.size}"><output>${layout.size}%</output></label>
      <label>${tr("버튼 높이")}<input type="range" data-layout="lift" min="0" max="100" step="5" value="${layout.lift}"><output>${layout.lift}%</output></label>
      <label>${tr("이 기기에서만 저장")}<button data-go="resetLayout">${tr("배치 초기화")}</button></label>
      <label>${tr("조향 감도")}<input type="range" data-volume="steering" min="65" max="145" step="5" value="${opts.steering}"><output>${opts.steering}</output></label>
      <label>${tr("조준 감도")}<input type="range" data-volume="aimSpeed" min="40" max="160" step="5" value="${opts.aimSpeed}"><output>${opts.aimSpeed}</output></label>
      </div><p>${opts.buttons ? tr("방향 버튼을 짧게 누르면 조금, 길게 누르면 크게 돕니다. 손을 떼지 않고 반대쪽으로 밀어도 됩니다.") : tr("조향 패드 중앙에서 멀어질수록 크게 돕니다.")} ${tr("조향 중 위로 밀면 드리프트하고 내리면 풀립니다.")}</p>
      <p>${tr("코너 보조는 손을 뗄 때 쏠림을 줄이고 자동 가속 중 급커브 앞에서 감속합니다. 드리프트 중에는 꺼집니다.")}</p>
      <p>${tr("자동 조준은 앞쪽에서 가장 가까운 차를 따라갑니다. 조준 패드를 밀면 직접 조준하고, 손을 떼면 다시 따라갑니다.")}</p>
      <p>${tr("조준하며 발사를 켜면 조준 패드를 밀면서 주무기를 쏩니다. 손을 떼면 사격이 멈추고 조준점은 유지됩니다. 두 번 탭하면 중앙으로 돌아옵니다.")}</p>
      <p>${tr("발사를 누른 채 밀어도 조준할 수 있습니다. 제동과 가속, 니트로 사이를 손을 떼지 않고 이동할 수 있습니다.")}</p>`
      : `<div class="bindGrid">${Object.entries(bindings)
          .map(
            ([k, [name]]) =>
              `<button data-bind="${k}" class="${editing === k ? "listening" : ""}">${name}<kbd>${editing === k ? tr("입력…") : keyName(k)}</kbd></button>`,
          )
          .join("")}</div>
      <div class="bindingHelp"><span role="status">${editing ? tr("원하는 키를 누르세요 · ESC 취소") : tr("키를 눌러 변경 · 중복 시 서로 교환")}</span><button data-go="resetKeys">${tr("기본값 복원")}</button></div>
      <p>${tr("방향키로도 운전할 수 있습니다. 마우스로 조준하고 왼쪽 버튼으로 발사합니다. 우클릭은 로켓, 휠은 무기 전환, 휠 클릭은 조준 초기화입니다. ESC로 일시정지합니다.")}</p>`;
    main.innerHTML = page(
      "RACE SCHOOL",
      tr("조작법"),
      `<div class="guideBody"><div class="tabs"><button data-go="pcGuide" aria-pressed="${!touchGuide}">${tr("PC 키 설정")}</button><button data-go="touchGuide" aria-pressed="${touchGuide}">${tr("터치 설정")}</button></div>
      ${hints}<p>${tr("신호가 켜지기 직전 0.5초 안에 가속이나 니트로를 새로 누르면 퍼펙트 스타트로 튀어 나갑니다. 일반 차량을 닿을 듯 비켜 가면 니트로를 받고, 마주 오는 차는 두 배입니다. 묘기로 FANG 게이지를 채우면 6초 동안 니트로가 무제한이고 공격력이 25% 오릅니다. 경기마다 주어지는 미션 3개를 달성하면 니트로가 가득 찹니다.")}</p><p>${tr("로켓은 최대 3발까지 장전됩니다. 누를 때마다 한 발씩 발사하고, 5.5초마다 한 발씩 자동 충전됩니다.")}</p><p>${tr("노면 화살표가 주황색이면 감속을 준비하고 빨간색에서 제동하세요. 8초 안에 클린 코너나 추월을 이어 가면 두 번째부터 니트로가 8씩 추가됩니다. 충돌하거나 코스를 벗어나면 연속 기록이 끊깁니다.")}</p><p>${tr("앞차 뒤에서 ‘추월 준비’가 뜨면 2.5초 안에 부딪히지 않고 앞질러 보세요. 니트로가 25 충전되고 3초 동안 니트로 가속이 강해집니다.")}</p><p>${tr("주황색 보급품으로 다른 차의 무기를 얻으세요.")} ${touchGuide ? tr("무기 이름을 눌러") : language === "en" ? "Press " + keyName("weapon") : keyName("weapon") + " 키로"} ${tr("고유 무기, 상점에서 장착한 특수 무기, 보급 무기 순으로 전환합니다. 특수 무기는 발사 종료 후 30초 동안 충전됩니다. 파괴되면 보급 무기를 잃습니다.")}</p><p>${tr("레드록 패스와 아주르 코스트에서 경사로를 밟아 점프하세요. 교량은 시속 140km 이상을 권장합니다. 착지하면 니트로 15를 받습니다. 아이언 밸리의 360° 루프에서는 가속을 유지하세요.")}</p></div>`,
    );
  } else if (mode === "options")
    main.innerHTML = page(
      "SETTINGS",
      tr("설정"),
      `<div class="rows">
 ${[
   ["music", tr("음악")],
   ["sfx", tr("효과음")],
 ]
   .map(
     ([k, v]) =>
       `<label>${v}<input type="range" data-volume="${k}" value="${opts[k]}"><output>${opts[k]}</output></label>`,
   )
   .join("")}
 <label>${tr("소리")}<button data-go="mute">${opts.mute ? tr("꺼짐") : tr("켜짐")}</button></label>
 <label>${tr("화면 흔들림")}<button data-go="shake">${opts.shake ? tr("켜짐") : tr("꺼짐")}</button></label>
 <label>${tr("그래픽 품질")}<button data-go="quality">‹　${[tr("자동"), language === "en" ? "Low" : tr("성능"), tr("균형"), tr("고화질")][opts.quality]}　›</button></label>
 <label>${tr("언어")}<select id="language">${[
   [
     "auto",
     tr("자동") + (preference === "auto" ? " · " + language.toUpperCase() : ""),
   ],
   ["ko", "한국어"],
   ["en", "English"],
 ]
   .map(
     ([value, text]) =>
       `<option value="${value}" ${preference === value ? "selected" : ""}>${text}</option>`,
   )
   .join("")}</select></label></div>` +
        button("guide", "keys", tr("조작 설정")) +
        tr(
          '<a class="makingLink" href="/making-of/" target="_blank" rel="noopener">게임 소개 · 제작 노트 ↗</a>',
        ),
    );
  else if (mode === "pause")
    main.innerHTML = page(
      "PAUSED",
      tr("일시정지"),
      button("resume", "next", tr("계속하기"), true) +
        button("start", "retry", tr("다시 시작")) +
        button("guide", "keys", tr("조작 설정")) +
        button("options", "gear", tr("설정")) +
        button("home", "home", tr("메인 메뉴")),
      false,
    );
  else if (mode === "result") {
    const title = cupMode
      ? round === tracks.length - 1
        ? champion
          ? tr("챔피언 등극")
          : tr("최종 순위")
        : tr("라운드 결과")
      : place === 1
        ? tr("우승")
        : tr("레이스 완주");
    main.innerHTML = page(
      cupMode
        ? "CHAMPIONSHIP　 /　 ROUND 0" + (round + 1)
        : "FINISH　 /　 " + tracks[round][1],
      title,
      `<p>${difficulties[game.difficulty]} · ${rateLabel(game.difficulty)}　${tr("/　클린 코너")} ${game.player.clean}　${tr("·　추월")} ${game.player.passes}　${tr("·　격파")} ${game.player.destroyed}　${tr("·　아찔한 통과")} ${game.flair.near}　${tr("·　미션")} ${game.flair.goals.filter((g) => g.done).length}/3${game.bestChain > 1 ? "　·　BEST ×" + game.bestChain : ""}<br>${placeLabel(place)}　·　${driver.guest ? tr("골드 보상은 회원 전용입니다") : `<b id="prize">+${rewardFor(place, game.difficulty)} ${tr("G 정산 중")}</b>`}　·　${time(game.player.finish)}　·　BEST LAP　${time(Math.min(...game.player.splits))} ${personBest || lapBest ? " ★" : ""}</p>
 <div class="standings">${leaderboard.map((c, i) => '<div class="' + (c.id ? "" : "mine") + '"><strong>' + (i + 1) + "</strong><span>" + c.name + "</span>" + time(c.finish) + (cupMode ? "　 " + c.points + " PTS" : "") + "</div>").join("")}</div>` +
        (cupMode && round < tracks.length - 1
          ? button("cup", "flag", tr("다음 경기"), true)
          : button("start", "retry", tr("다시 달리기"), true)) +
        button("home", "home", tr("메인 메뉴")),
      false,
    );
  }
}
function resetSamples() {
  frame = late = total = 0;
  governor.reset();
  desktop.reset();
  sampleAfter = performance.now() + 1200;
}
function applyQuality() {
  view.resize(
    [desktop.pixels, 884736, 1536000, 8294400][opts.quality],
    governor.level,
    opts.quality,
  );
}
function resize() {
  if (mode === "loading") return;
  if (mode === "garage")
    view.shopEdge = $(".shop").getBoundingClientRect().right / innerWidth;
  if (mode === "play") resetSamples();
  if (view) applyQuality();
  if (view?.race && document.body.classList.contains("road") && !view.inGarage)
    view.draw(0, false);
}
function event(name, e) {
  if (name === "count") {
    audio.ping(e ? 440 : 990, 0.4, 0, e ? 0.14 : 0.54);
    return;
  }
  if (name === "near" || name === "goal" || name === "fang") {
    audio.event(name === "near" ? "overtake" : "clean", {
      ...e,
      side: e.side ?? 0,
    });
    if (name === "goal" && e.all) feedback(tr("모든 미션 완료"), "#ffd23e");
    return;
  }
  if (name === "overtake") {
    audio.event(name, e);
    return;
  }
  if (name === "lap") {
    audio.event("repair");
    return;
  }
  if (
    [
      "land",
      "loop",
      "inverted",
      "loopExit",
      "recover",
      "launch",
      "booster",
      "trick",
      "act",
    ].includes(name)
  ) {
    if (
      name === "land" &&
      (!e.c.id || Math.abs(game.gap(game.player, e.c)) < 55)
    )
      view.touchdown(e);
    if (name !== "act" && Math.abs(game.gap(game.player, e.c)) < 90)
      view.stunt(name, e);
    if (!e.c.id) {
      if (name === "recover") audio.event("repair");
      else if (name !== "act") audio.stunt(name, e);
    }
    return;
  }
  if (name === "finish") {
    if (!e.c.id) {
      audio.event("pit");
      view.spectacle.finish(e.c);
    }
    return;
  }
  if (name === "hit" && e.kind === "burn") return;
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
    feedback(car.name + tr("  /  외장 파손"), "#ff9a43");
  if (name === "shot") {
    if (
      e.owner.id &&
      rivalShot(
        audio,
        e,
        Math.abs(game.gap(game.player, e.owner)),
        clamp((e.owner.x - game.player.x) * 0.125, -0.84, 0.84),
      )
    )
      return;
    if (e.special) {
      if (e.owner.id) {
        if (!e.socket && e.owner.special.shots === 1) {
          const distance = Math.abs(game.gap(game.player, e.owner));
          const sound = audio.play(
            e.special,
            0.33 / (1 + distance * 0.04),
            0.93,
            false,
            0,
            audio.fx,
            clamp((e.owner.x - game.player.x) * 0.11, -0.8, 0.8),
          );
          if (sound) sound.src.stop(audio.ac.currentTime + 1.25);
        }
      } else if (e.special === "swarm" && !e.socket) audio.event("swarm", e);
      return;
    }
    if (!e.owner.id) audio.event(e.kind, e);
    else
      audio.play(
        {
          laser: audio.buffers?.phantom ? "phantom" : "laser",
          rail: "railLaunch",
          pulse: "pulseLaunch",
          rocket: "slug",
          scatter: "report",
          flame: "torchRoar",
          twin: "bolt",
          shell: audio.buffers?.siege ? "siege" : "cannon",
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
    else if (
      e.source === game.player &&
      e.impact &&
      (!game.nextHitSound || game.t >= game.nextHitSound)
    ) {
      game.nextHitSound = game.t + 0.055;
      audio.event("strike", {
        ...e,
        distance: e.impact.distanceTo(game.pos(game.player)),
        lateral: car.x - game.player.x,
      });
    }
  }
  if (name === "wreck") {
    audio.event("blast", {
      dist: game.pos(game.player).distanceTo(game.pos(car)),
      lateral: car.x - game.player.x,
      kind: e.kind,
      tanker: car.spec?.style === "tank",
    });
    if (e.source === game.player)
      feedback(
        car.name + (e.rewarded ? "    " + tr("격파 부스트") : "    WRECKED"),
        e.rewarded ? "#a9ff56" : "#ff7929",
      );
  }
  if (
    name === "impact" &&
    (e.rocket || e.kind === "shell") &&
    e.p.distanceTo(game.pos(game.player)) < 95
  )
    audio.event("detonate", {
      kind: e.kind,
      special: e.special,
      pulseIndex: e.pulseIndex,
      dist: e.p.distanceTo(game.pos(game.player)),
      lateral: e.p
        .clone()
        .sub(game.pos(game.player))
        .dot(game.track.at(game.player.s).r),
    });
  if (name === "respawn" && !car.id) audio.event("repair");
}
function start(id, cup) {
  // Give the browser a paint before uploading terrain, cars and shader programs.
  // A held throttle survives the move from the staging screen to the grid.
  mode = "staging";
  clearInputs();
  document.body.className = "staging";
  hud.hidden = true;
  main.hidden = false;
  main.innerHTML = `<section class="gridLoad"><small>0${id + 1}　/　${tracks[id][1]}</small><strong>${tracks[id][0]}</strong><i class="loadBar" role="progressbar" aria-label="${tr("불러오는 중")}"><b></b></i><span>${difficulties[opts.difficulty]}　·　${rateLabel(opts.difficulty)}　${tr("/　출발 준비 중")}</span></section>`;
  if (gridArt[id]) {
    const art = new Image();
    art.className = "courseArtwork";
    art.alt = "";
    art.decoding = "async";
    art.fetchPriority = "high";
    art.onload = () => art.classList.add("readyArt");
    art.onerror = () => art.remove();
    main.prepend(art);
    art.src = gridArt[id];
  }
  requestAnimationFrame(() =>
    requestAnimationFrame(() => prepareGrid(id, cup).catch(gridFailure)),
  );
}
async function prepareGrid(id, cup) {
  markLoading();
  const progress = loadBar($(".gridLoad .loadBar"));
  const sunlightMap = loadSunlight(id);
  const circuit = view.loadCircuit();
  const [detail] = await countLoads(progress, 0.04, 0.6, [
    loadDetail(id, view.gl, circuit),
    circuit,
  ]);
  if (mode !== "staging") return;
  cupMode = cup;
  total = frame = late = 0;
  round = id;
  opts.course = id;
  save();
  raceId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
  // Set the last stretch moving before the scene is built in one go.
  progress(0.6, 0.97, 5);
  try {
    if (!(await flush())) throw new Error("sync");
    await startRun(driver.handle, raceId, id, opts.kit, opts.difficulty);
  } catch {
    main.innerHTML = `<section class="gridLoad"><span>${tr("출발 등록 실패 · 연결을 확인해 주세요.")}</span><button class="menu hot" data-go="start">${tr("다시 시도")}</button><button class="menu" data-go="home">${tr("메인 메뉴")}</button></section>`;
    return;
  }
  game = new Race(
    course(id),
    opts.kit,
    event,
    Math.random,
    3,
    driver.equipped,
    opts.difficulty,
  );
  assignGoals(game.flair, Math.floor(Math.random() * 512));
  burst = null;
  hitAnimation?.cancel();
  $("#feedback").textContent = "";
  aim.x = 0.5;
  aim.y = 0.41;
  applyQuality();
  await view.start(game, opts.color, sunlightMap, detail?.uploads);
  if (fpsDisplay) fpsDisplay.textContent = "";
  menu("play");
  updateHud();
}
function gridFailure(error) {
  console.warn("Grid setup failed", error);
  document.body.className = mode = "staging";
  main.hidden = false;
  hud.hidden = true;
  const text =
    language === "en"
      ? "Unable to load circuit."
      : "코스를 불러오지 못했습니다.";
  main.innerHTML =
    '<section class="gridLoad"><span>' +
    text +
    "</span>" +
    button("select", "retry", tr("서킷 선택"), true) +
    button("home", "home", tr("메인 메뉴")) +
    "</section>";
}
function resolveRace() {
  if (!game.settle()) return;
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
    if (round === tracks.length - 1) {
      leaderboard.sort((a, b) => b.points - a.points);
      champion = !leaderboard[0].id;
      opts.cup = null;
    }
  }
  save({
    id: raceId,
    course: round,
    kit: opts.kit,
    color: opts.color,
    cup: cupMode,
    place,
    clean: game.player.clean,
    wrecks: game.player.destroyed,
    laps: game.player.splits.map((t) => Math.round(t * 1000)),
    standings: game.order.map((c) => ({
      kit: c.kit,
      ms: Math.round((c.finish ?? game.t) * 1000),
    })),
  });
  menu("result");
}
async function act(a) {
  if (a === "garage" && driver?.guest) return;
  if (a === "swapCar" && driver?.guest) {
    opts.kit = opts.kit === 0 ? 1 : 0;
    save();
    menu("home");
    return;
  }
  audio.unlock();
  if (a !== "mute") audio.event("select");
  if (a === "logout") {
    if (
      driver.guest &&
      !confirm(
        tr(
          "로그아웃하면 이 게스트로 다시 접속할 수 없습니다. 공개 기록은 남습니다. 로그아웃할까요?",
        ),
      )
    )
      return;
    if (!(await flush())) return;
    try {
      await logout();
      location.reload();
    } catch {
      alert(tr("로그아웃하지 못했습니다. 다시 시도해 주세요."));
    }
  } else if (a === "guide") {
    guideBack = mode;
    touchGuide = touchMode;
    menu("guide");
  } else if (a === "back" && mode === "guide") menu(guideBack);
  else if (a === "pcGuide" || a === "touchGuide") {
    touchGuide = a === "touchGuide";
    menu("guide");
  } else if (["right", "dragFire", "autoAim", "resetLayout"].includes(a)) {
    if (a === "resetLayout") Object.assign(layout, touchLayout());
    else layout[a] = !layout[a];
    writeTouchLayout(layout);
    const scroll = $(".guideBody").scrollTop;
    menu(mode);
    $(".guideBody").scrollTop = scroll;
  } else if (["automatic", "buttons", "assist"].includes(a)) {
    opts[a] = !opts[a];
    save();
    const scroll = $(".guideBody").scrollTop;
    menu(mode);
    $(".guideBody").scrollTop = scroll;
  } else if (a === "resetKeys") {
    opts.keys = defaults();
    save();
    menu(mode);
  } else if (a === "start") start(round, cupMode && !!opts.cup);
  else if (a.startsWith("track")) start(Number(a[5]), false);
  else if (a.startsWith("level")) {
    opts.difficulty = Number(a[5]);
    for (const [i, b] of document
      .querySelectorAll(".difficulty button")
      .entries())
      b.setAttribute("aria-pressed", i === opts.difficulty);
    save();
  } else if (a === "cup") {
    back = "home";
    menu("cup");
  } else if (a === "cupStart") {
    opts.cup ??= { round: 0, points: Array(8).fill(0) };
    start(opts.cup.round, true);
  } else if (a === "full") {
    // Safari before 16.4 only has the prefixed calls, without a promise.
    const root = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement)
      (document.exitFullscreen || document.webkitExitFullscreen)?.call(
        document,
      );
    else
      (root.requestFullscreen || root.webkitRequestFullscreen)
        ?.call(root)
        ?.catch(() => {});
  } else if (a === "back") menu(back);
  else if (a === "resume") menu("play");
  else if (["mute", "shake", "quality"].includes(a)) {
    if (a === "quality") {
      opts.quality = (opts.quality + 1) % 4;
      total = frame = late = 0;
      resize();
    } else opts[a] = !opts[a];
    audio.apply();
    save();
    if (mode !== "play") menu(mode);
  } else {
    back = mode === "staging" ? "home" : mode;
    menu(a);
  }
}
document.addEventListener("click", (e) => {
  const binding = e.target.closest("[data-bind]");
  if (binding) {
    editing = editing === binding.dataset.bind ? null : binding.dataset.bind;
    for (const b of document.querySelectorAll("[data-bind]")) {
      b.classList.toggle("listening", b.dataset.bind === editing);
      b.querySelector("kbd").textContent =
        b.dataset.bind === editing ? tr("입력…") : keyName(b.dataset.bind);
    }
    $(".bindingHelp span").textContent = editing
      ? tr("원하는 키를 누르세요 · ESC 취소")
      : tr("키를 눌러 변경 · 중복 시 서로 교환");
    return;
  }
  // Before signing in there is no settings page, so the entry offers both.
  const tongue = e.target.closest("[data-tongue]")?.dataset.tongue;
  if (tongue && mode === "login") {
    if (tongue === language) return;
    const typed = $("#handle").value;
    setLanguage(tongue);
    menu("login");
    $("#handle").value = typed;
    $(`[data-tongue="${tongue}"]`).focus({ preventScroll: true });
    return;
  }
  const a = e.target.closest("[data-go]")?.dataset.go;
  if (a) act(a);
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "language" || mode !== "options") return;
  const scroll = e.target.closest("section").scrollTop;
  setLanguage(e.target.value);
  if (back === "pause") {
    view.items?.refreshLabels();
    game.toast = 0;
    $("#feedback").textContent = "";
    updateHud();
  }
  menu("options");
  $("#language").closest("section").scrollTop = scroll;
  $("#language").focus({ preventScroll: true });
});
document.addEventListener("input", (e) => {
  const setting = e.target.dataset.layout;
  if (setting === "size" || setting === "lift") {
    layout[setting] = e.target.valueAsNumber;
    e.target.nextElementSibling.value = layout[setting] + "%";
    writeTouchLayout(layout);
    return;
  }
  const k = e.target.dataset.volume;
  if (!k) return;
  audio.unlock();
  opts[k] = Number(e.target.value);
  e.target.nextElementSibling.value = opts[k];
  if (k === "steering" || k === "aimSpeed") return save();
  opts.mute = false;
  audio.apply();
  save();
  const btn = $("[data-go=mute]");
  if (btn) btn.textContent = tr("켜짐");
});

const wheel = $("#pad [data-key=steer]");
const pointers = new Map();
let wheelTime = -Infinity;
function setDevice(touch) {
  touchMode = touch;
  touchDrive.reset();
  const auto = touch && opts.automatic;
  hud.classList.toggle("touch", touch);
  hud.classList.toggle("auto", auto);
  hud.classList.toggle("arrows", opts.buttons);
  hud.classList.toggle("steerRight", layout.right);
  hud.style.setProperty("--pad-scale", layout.size / 100);
  hud.style.setProperty("--pad-lift", layout.lift / 100);
  const aimPad = $("#pad [data-key=aim]");
  aimPad.querySelector("span").textContent = layout.dragFire
    ? tr("밀어서 발사")
    : tr("밀어서 조준");
  aimPad.setAttribute(
    "aria-label",
    layout.dragFire
      ? tr("밀어서 조준하며 발사, 두 번 탭하면 중앙으로")
      : tr("밀어서 조준, 두 번 탭하면 중앙으로"),
  );
  hud.classList.remove("slowing");
  controls.automatic = auto;
  controls.merge();
}
function center() {
  aim.x = 0.5;
  aim.y = 0.41;
}
// Touch only. The nearest car ahead draws the sight; dragging the aim pad
// takes over at once, and the lock returns shortly after the thumb lifts.
let lock = null,
  lockCheck = 0,
  manualUntil = 0;
const assisting = () =>
  touchMode && layout.autoAim && !held.look && performance.now() >= manualUntil;
function autoAim(dt) {
  if (!assisting()) {
    lock = null;
    return;
  }
  const g = game;
  lockCheck -= dt;
  if (lockCheck <= 0 || lock?.dead || lock?.finish) {
    lockCheck = 0.12;
    lock = nearestTarget(g, lock, (point) => {
      const [x, y, z] = view.screen(point);
      return z < 1 && x > 0.04 && x < 0.96 && y > 0.08 && y < 0.8;
    });
  }
  let x = 0.5,
    y = 0.41;
  if (lock) [x, y] = view.screen(leadPoint(g, lock, currentWeapon(g)));
  const k = 1 - Math.exp(-dt * (lock ? 13 : 3));
  position(aim.x + (x - aim.x) * k, aim.y + (y - aim.y) * k);
}
// The barrels sit beside the camera, so a locked shot is aimed from the
// muzzle at the car itself once the sight has arrived there.
function shotAt(rocket = false) {
  const g = game;
  if (lock && assisting()) {
    const point = leadPoint(
      g,
      lock,
      currentWeapon(g, rocket),
      rocket || g.player.special?.selected ? 0 : g.player.barrel,
    );
    const [x, y] = view.screen(point);
    if (Math.hypot(x - aim.x, y - aim.y) < 0.09)
      return view.direction(aim.x, aim.y, rocket, point);
  }
  return view.direction(aim.x, aim.y, rocket);
}
function shoot() {
  if (!held.look) game.fire(game.player, shotAt());
}
function trigger(key) {
  if (key === "weapon") switchWeapon();
  if (key === "item") game.tryItem(game.player);
  if (key === "rocket" && !held.look)
    game.fire(game.player, shotAt(true), true);
  if (key === "center") center();
  if (key === "fire") shoot();
}
addEventListener("keydown", (e) => {
  if (mode === "loading" || mode === "ending") return;
  if (editing) {
    if (e.repeat) return;
    e.preventDefault();
    if (e.code !== "Escape") {
      if (!rebind(opts.keys, editing, e.code)) {
        $(".bindingHelp span").textContent = tr(
          "문자 키를 선택하세요 · M은 음소거 전용",
        );
        return;
      }
      save();
    }
    menu("guide");
    return;
  }
  if (e.code === "Escape" && !e.repeat) {
    if ($(".shop")?.inert) return;
    if (mode === "play") act("pause");
    else if (mode === "pause") act("resume");
    else if (
      ["select", "cup", "garage", "guide", "options", "records"].includes(mode)
    )
      act("back");
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (mode === "play" || mode === "staging") {
    const action = actionFor(opts.keys, e.code);
    if (action) {
      e.preventDefault();
      if (!e.repeat && (mode === "play" || action === "gas")) {
        if (
          ["gas", "brake", "left", "right"].includes(action) &&
          touchMode &&
          !pointers.size
        )
          setDevice(false);
        controls.press(e.code, { [action]: true });
        if (mode === "play") trigger(action);
      }
      return;
    }
  }
  if (e.target.matches("input,select") || e.repeat) return;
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
addEventListener("keyup", (e) => controls.release(e.code));
addEventListener(
  "wheel",
  (e) => {
    if (mode !== "play" || e.ctrlKey || !e.deltaY) return;
    e.preventDefault();
    const now = performance.now();
    if (now - wheelTime > 170) switchWeapon();
    wheelTime = now;
  },
  { passive: false },
);
function position(x, y) {
  aim.x = clamp(x, 0.01, 0.99);
  aim.y = clamp(y, 0.01, 0.99);
}
function showWheel() {
  const steer = held.steer || 0;
  wheel.style.setProperty("--travel", steer * 155 + "%");
  wheel.classList.toggle("left", steer < 0);
  wheel.classList.toggle("right", steer > 0);
  wheel.classList.toggle("pressed", held.steer !== undefined);
  $("#slide").classList.toggle("pressed", !!held.drift);
}
function drive(e, p) {
  controls.press(e.pointerId, wheelInput(e.clientX, e.clientY, p, opts));
  if (
    opts.buttons &&
    e.type === "pointerdown" &&
    p.key === "steer" &&
    game.t >= 0
  )
    touchDrive.tapDirection(held.steer);
  else if (p.drift || held.steer !== touchDrive.tap) touchDrive.tapDirection(0);
  showWheel();
}
let lastAimTap = -Infinity;
function showPedals() {
  for (const b of pedalButtons) {
    const key = b.dataset.key;
    b.classList.toggle(
      "pressed",
      !!held[key] && (key !== "gas" || !controls.automatic),
    );
  }
}
const pedalButtons = [
  ...document.querySelectorAll(
    '#pad [data-key="gas"], #pad [data-key="boost"], #pad [data-key="brake"]',
  ),
];
function releasePointer(e) {
  const p = pointers.get(e.pointerId);
  if (!p) return;
  pointers.delete(e.pointerId);
  controls.release(e.pointerId);
  if (p.key === "aim") {
    p.button?.classList.remove("shooting");
    p.button?.style.removeProperty("--dx");
    p.button?.style.removeProperty("--dy");
    if (
      e.type === "pointerup" &&
      p.button &&
      !p.moved &&
      e.timeStamp - p.start < 245
    ) {
      if (e.timeStamp - lastAimTap < 305) {
        center();
        lastAimTap = -Infinity;
      } else lastAimTap = e.timeStamp;
    } else lastAimTap = -Infinity;
  }
  p.button?.classList.toggle(
    "pressed",
    Array.from(pointers.values()).some((other) => other.button === p.button),
  );
  if (p.pedals) showPedals();
  if (p.box) {
    if (e.type !== "pointerup" || held.steer !== undefined)
      touchDrive.tapDirection(0);
    showWheel();
  }
}
function clearInputs(keepGas = false) {
  lastAimTap = -Infinity;
  for (const pointerId of pointers.keys()) releasePointer({ pointerId });
  controls.reset(keepGas);
  touchDrive.reset();
  if (view) view.drag = false;
}
addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch" && !touchMode) setDevice(true);
  if (e.target.closest("[data-go],input")) return;
  if (mode === "garage" && !e.target.closest("button,.shop")) view.drag = true;
  if (mode !== "play") return;
  let button = e.target.closest("[data-key]");
  // Treat the narrow gutters between buttons as part of the nearest target.
  if (!button && e.target.closest("#pad") && e.pointerType !== "mouse") {
    let best = 9;
    for (const candidate of e.target
      .closest("#pad")
      .querySelectorAll("[data-key]")) {
      const r = candidate.getBoundingClientRect();
      if (!r.width) continue;
      const d = Math.hypot(
        Math.max(0, r.left - e.clientX, e.clientX - r.right),
        Math.max(0, r.top - e.clientY, e.clientY - r.bottom),
      );
      if (d < best) {
        best = d;
        button = candidate;
      }
    }
  }
  if (!button && e.pointerType === "mouse") return;
  e.preventDefault();
  const key = button?.dataset.key || "aim";
  const p = { button, key, x: e.clientX, y: e.clientY };
  const owner = button || hud;
  try {
    owner.setPointerCapture(e.pointerId);
  } catch {
    // Some touch browsers already captured this contact on the inner icon.
    // Pointer release and cancellation are also handled on window.
  }
  pointers.set(e.pointerId, p);
  if (pedalButtons.includes(button)) {
    p.pedals = pedalButtons
      .map((b) => ({ key: b.dataset.key, box: b.getBoundingClientRect() }))
      .filter((row) => row.box.width);
  }
  if (key === "steer" || key === "drift") {
    p.box = wheel.getBoundingClientRect();
    drive(e, p);
    return;
  }
  button?.classList.add("pressed");
  if (key === "aim" || key === "fire") {
    p.originX = p.x;
    p.originY = p.y;
    p.start = p.time = e.timeStamp;
    if (key === "aim") return;
  }
  controls.press(e.pointerId, { [key]: true });
  if (p.pedals) showPedals();
  trigger(key);
});
addEventListener("mousedown", (e) => {
  if (
    mode !== "play" ||
    e.target.closest("button") ||
    e.sourceCapabilities?.firesTouchEvents
  )
    return;
  e.preventDefault();
  if (e.button === 1) return center();
  position(e.clientX / innerWidth, e.clientY / innerHeight);
  if (e.button === 2) trigger("rocket");
  if (e.button === 0) {
    controls.press("mouse", { fire: true });
    shoot();
  }
});
addEventListener("mouseup", (e) => {
  if (e.button === 0) controls.release("mouse");
});
addEventListener("pointermove", (e) => {
  if (mode === "garage" && view.drag) {
    view.orbit -= e.movementX * 0.009;
    view.lift = clamp(view.lift + e.movementY * 0.003, 0.04, 0.64);
  }
  if (mode !== "play") return;
  const p = pointers.get(e.pointerId);
  if (p?.box) return drive(e, p);
  if (p?.pedals) {
    const next = pedalAt(e.clientX, e.clientY, p.pedals);
    if (next && next.key !== p.key) {
      p.key = next.key;
      controls.press(e.pointerId, { [p.key]: true });
      showPedals();
    }
    return;
  }
  if (p?.key === "fire" || p?.key === "aim") {
    const dx = e.clientX - p.originX,
      dy = e.clientY - p.originY;
    if (!p.moved && Math.hypot(dx, dy) < 3) return;
    p.moved = true;
    manualUntil = performance.now() + 900;
    const motion = aimDelta(
      e.clientX - p.x,
      e.clientY - p.y,
      e.timeStamp - p.time,
      innerWidth,
      innerHeight,
      opts.aimSpeed,
      p.key === "fire",
    );
    position(
      clamp(aim.x + motion.x, 0.045, 0.955),
      clamp(aim.y + motion.y, 0.13, 0.76),
    );
    if (p.key === "aim" && p.button) {
      if (layout.dragFire && !p.shooting && Math.hypot(dx, dy) >= 11) {
        p.shooting = true;
        p.button.classList.add("shooting");
        controls.press(e.pointerId, { fire: true });
        shoot();
      }
      p.button.style.setProperty("--dx", clamp(dx, -32, 32) + "px");
      p.button.style.setProperty("--dy", clamp(dy, -17, 17) + "px");
    }
    p.time = e.timeStamp;
    p.x = e.clientX;
    p.y = e.clientY;
  } else if (!p && e.pointerType === "mouse" && !e.target.closest("button")) {
    position(e.clientX / innerWidth, e.clientY / innerHeight);
  }
});
for (const ev of ["lostpointercapture", "pointercancel", "pointerup"])
  addEventListener(ev, (e) => {
    releasePointer(e);
    if (e.type === "pointercancel" && e.pointerType === "mouse")
      controls.release("mouse");
    if (view) view.drag = false;
  });
addEventListener("contextmenu", (e) => {
  if (mode === "play") e.preventDefault();
});
function pause() {
  clearInputs();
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
matchMedia("(orientation: landscape)").addEventListener("change", () => {
  if (mode === "play" && touchMode) clearInputs();
});
$("#pause").innerHTML = icon("pause");
// Both bars persist across timer updates. Shifting does not reset road speed.
const fpsDisplay = tablet ? document.createElement("span") : null;
if (fpsDisplay) {
  fpsDisplay.id = "frameRate";
  hud.append(fpsDisplay);
}
const instruments = $("#speed");
instruments.innerHTML =
  '<i class="gear"></i> <b>000</b> KM/H<div class="velocity"><i></i></div><div class="revs"><i></i></div><div class="rocket"></div>';
const gearReadout = $("#speed .gear"),
  digits = $("#speed b"),
  roadSpeed = $("#speed .velocity i"),
  tach = $("#speed .revs i");
function updateInstruments(c, kmh) {
  const gear = c.v < 0.2 ? "N" : String(c.gear);
  const n = String(Math.round(kmh)).padStart(3, "0");
  if (digits.textContent !== n) digits.textContent = n;
  if (gearReadout.textContent !== gear) gearReadout.textContent = gear;
  roadSpeed.style.transform = "scaleX(" + clamp(kmh / 450) + ")";
  tach.style.transform = "scaleX(" + clamp(c.rev) + ")";
  instruments.classList.toggle("redline", c.rev > 0.925);
  instruments.classList.toggle("slowing", c.braking);
}
const route = { element: $("#route") };
// The reserve and countdown change while the player holds boost. Keep
// the SVGs and key labels mounted and update only the changing values.
const statusPanel = $("#status");
statusPanel.innerHTML = `<div>${icon("shield")} HP <b></b></div><div class="bar"><div></div></div><div>${icon("bolt")}<span></span><kbd></kbd></div><div class="bar"><div></div></div><div class="fangRow">${icon("bolt")}<span></span></div><div class="bar fangBar"><div></div></div>`;
const hpText = statusPanel.querySelector("b"),
  boostText = statusPanel.querySelector("span"),
  boostKey = statusPanel.querySelector("kbd"),
  fangText = statusPanel.querySelector(".fangRow span"),
  [hpBar, boostBar, fangBar] = statusPanel.querySelectorAll(".bar div");
function updateStatus(c, tow, flair) {
  const fang = flair.active
    ? tr("팽 모드") + " " + flair.active.toFixed(1) + "s"
    : "FANG " + Math.floor(flair.meter) + "%";
  if (fangText.textContent !== fang) fangText.textContent = fang;
  fangBar.style.transform = "scaleX(" + clamp(flair.meter / 100) + ")";
  hud.classList.toggle("fang", flair.active > 0);
  const hp = c.hp + " / " + c.maxHP;
  const boost = flair.active
    ? "NITRO ∞"
    : c.wreckBoost > 0
      ? tr("격파 부스트") + " " + c.wreckBoost.toFixed(1) + "s"
      : c.surge > 0
        ? "SURGE " + c.surge.toFixed(1)
        : tow?.ready
          ? tr("추월 ") + tow.remaining.toFixed(1)
          : c.turbo && c.boost < 1
            ? tr("지속 분사")
            : "NITRO";
  const key = keyName("boost");
  if (hpText.textContent !== hp) hpText.textContent = hp;
  if (boostText.textContent !== boost) boostText.textContent = boost;
  if (boostKey.textContent !== key) boostKey.textContent = key;
  hpBar.style.transform = "scaleX(" + clamp(c.hp / c.maxHP) + ")";
  boostBar.style.transform = "scaleX(" + clamp(c.boost / 100) + ")";
  hpBar.style.backgroundColor = c.hp > c.maxHP * 0.28 ? "#fff1dc" : "#ff4122";
  boostBar.style.backgroundColor =
    c.wreckBoost > 0 || c.surge > 0
      ? "#a9ff56"
      : tow?.ready
        ? "#ffb343"
        : "#75e4ff";
}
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
  // Only update the clock and fill transform on a typical HUD tick.
  // Rebuilding this subtree also invalidated the track label every frame.
  const best = time(
    Math.min(opts.records[round]?.lap ?? Infinity, ...c.splits),
  );
  if (route.track !== round || route.best !== best) {
    route.track = round;
    route.best = best;
    route.element.innerHTML = `<small>${tracks[round][1]}</small>　<span></span> ${bar(1, "#ff6b18")}<div class="split">BEST　${best}</div>`;
    route.clock = route.element.querySelector("span");
    route.fill = route.element.querySelector(".bar div");
    route.fill.style.transformOrigin = "left";
  }
  route.clock.textContent = time(g.t);
  route.fill.style.transform = "scaleX(" + clamp(c.s / g.goal) + ")";
  updateStatus(c, g.tow, g.flair);
  hud.classList.toggle("briefing", g.t < 4);
  set(
    "#goals",
    `<small>${tr("레이스 미션")}</small>` +
      g.flair.goals
        .map(
          (goal) =>
            `<div class="${goal.done ? "done" : ""}"><i></i>${goalLabel(goal)}<b>${Math.floor(goal.value)}/${goal.target}${goal.unit || ""}</b></div>`,
        )
        .join(""),
  );
  updateInstruments(c, g.speed);
  const rounds = c.rockets + "/" + rocketCapacity;
  const reload = c.rocket
    ? (Math.ceil(c.rocket * 10) / 10).toFixed(1) + "s"
    : "";
  set(
    "#speed .rocket",
    icon("rocket") +
      " " +
      "ROCKET " +
      rounds +
      (reload ? " · " + reload : "") +
      " <kbd>" +
      keyName("rocket") +
      "</kbd>",
  );
  let note = g.toast
    ? g.notice
    : c.ghost
      ? tr("복귀 보호　") + c.ghost.toFixed(1)
      : c.hot
        ? tr("주무기 과열")
        : c.drift
          ? "DRIFT " + Math.round(c.charge * 100) + "%"
          : c.surge > 0
            ? (c.turbo ? "SURGE " : tr("니트로 강화 ")) +
              c.surge.toFixed(1) +
              " s"
            : g.tow?.ready
              ? tr("추월 준비　") + g.tow.remaining.toFixed(1)
              : c.turbo
                ? "NITRO"
                : c.draft
                  ? "SLIPSTREAM"
                  : g.track.at(c.s).dirt
                    ? ["GRAVEL", "GRAVEL", "GRAVEL", "ICE", "FOREST", "SAND"][
                        round
                      ]
                    : "";

  const ahead = g.corner(c);
  const item = c.item ? supplies[c.item] : [tr("빈 슬롯"), 0xa0aab4];
  const slot = $("#item");
  slot.style.color = "#" + item[1].toString(16);
  set(
    "#item",
    icon(
      { shield: "shield", emp: "bolt", repair: "wrench" }[c.item] || "shield",
    ) +
      " " +
      item[0] +
      `<kbd>${keyName("item")}</kbd>`,
  );
  set(
    "#turn",
    ahead && ahead.distance < Math.max(83, c.v * 2.34) && g.t > 0 && !c.dead
      ? `<span class="${ahead.brake ? "braking" : ""}">${ahead.dir < 0 ? "❮❮ " : ""}${ahead.brake ? tr("제동") : tr("코너")}　${Math.round(ahead.speed * 3.6)} <small>km/h</small> ${ahead.dir > 0 ? " ❯❯" : ""}</span> <em>${Math.max(0, Math.round(ahead.distance))} m</em>`
      : "",
  );
  set(
    "#warning",
    c.dead
      ? ""
      : c.off
        ? tr("코스 이탈")
        : c.jam
          ? "EMP　" + c.jam.toFixed(1)
          : c.slide > 0.24
            ? tr("접지력 상실")
            : c.shield
              ? tr("실드 ") + c.shield + "　" + c.guard.toFixed(1) + "s"
              : c.burn
                ? tr("엔진 화재")
                : c.charge > 0.52
                  ? tr("드리프트 가속 준비")
                  : "",
  );

  const gasHint = touchMode
    ? (opts.automatic ? tr("자동 가속") : tr("가속 버튼 누르기")) +
      (opts.buttons
        ? tr("　·　◀ ▶ 길게 눌러 회전")
        : tr("　·　좌우로 밀어 조향"))
    : tr("가속　") + keyName("gas") + " / ↑";
  if (touchMode) {
    hud.classList.toggle("slowing", touchDrive.braking);
    set(
      "[data-key=rocket]",
      tr("로켓") +
        "<small>" +
        rounds +
        (reload ? " +" + reload : "") +
        "</small>",
    );
  }
  if (c.v < 2 && !c.dead) note = gasHint;
  else note = skyHint(g.track, c) || stuntHint(g.track, c) || note;
  const streak =
    g.chain && !g.toast && !c.dead && !c.ghost && !note
      ? "CLEAN ×" +
        g.chain +
        "　" +
        Math.max(0, g.chainUntil - g.t).toFixed(1) +
        " s"
      : "";
  set("#note", g.t > 1 ? note || streak : "");
  const banner = $("#note");
  banner.classList.toggle("streak", !!g.chain && !c.dead && !c.ghost);
  if (g.chain)
    banner.style.setProperty("--remaining", clamp((g.chainUntil - g.t) / 8));
  set(
    "#start",
    g.t < 0
      ? `<div class="lights">${[0, 1, 2].map((i) => '<i class="' + (startPhase(g.t) > i ? "red" : "") + '"></i>').join("")}</div><span>${gasHint}</span>`
      : g.t < 0.85
        ? "GO!"
        : c.dead
          ? "RESPAWN　" + c.dead.toFixed(1)
          : "",
  );
  const special = c.special;
  const recoil = special?.recoil
    ? tr(" · 반동 −") +
      Math.round(
        (recoilPercent * special.recoil.elapsed) / special.recoil.duration,
      ) +
      "%"
    : "";
  $("#weapon").classList.toggle("special", !!special?.selected);
  const nextGun =
    arsenal[
      c.weapon === c.pickupWeapon ? builds[c.kit].weapon : c.pickupWeapon
    ];
  const switchKey = touchMode ? "" : `<kbd>${keyName("weapon")}</kbd>`;
  const selected = arsenal[c.weapon];
  const normal =
    selected.name +
    (selected.kind === "rail"
      ? " " +
        c.railCells +
        "/" +
        selected.capacity +
        (c.railTimer
          ? " · " + (Math.ceil(c.railTimer * 10) / 10).toFixed(1) + "s"
          : "")
      : selected.rounds
        ? " ×" + selected.rounds
        : "");
  set(
    "#weapon",
    special?.selected
      ? special.spec.name +
          switchKey +
          "<span>" +
          (special.active
            ? special.active.toFixed(1) + tr("초") + recoil
            : tr("발사 준비")) +
          "</span>"
      : normal +
          (special || nextGun ? switchKey : tr("<small>고유</small>")) +
          (nextGun ? "<small>⇄ " + nextGun.name + "</small>" : "") +
          (special
            ? '<span class="cool">' +
              special.spec.name +
              (special.cool
                ? " · " + Math.ceil(special.cool) + tr("초") + recoil
                : tr(" · 준비")) +
              "</span>"
            : ""),
  );

  const readout = $("#damageReadout");
  readout.style.left = Math.min(aim.x * 100 + 3.4, 76) + "%";
  readout.style.top = aim.y * 100 - 2.9 + "%";
  const sight = $("#sight");
  sight.hidden = !!(c.dead || c.ghost || c.jam || held.look || g.t < 0);
  sight.style.setProperty("--spread", c.heat * 1.9 + "rem");
  sight.style.setProperty("--heat", c.heat * 100 + "%");
  const target = sight.hidden ? null : view.aimPoint(aim.x, aim.y);
  const inRange = sight.hidden
    ? null
    : g.sight(lock ? shotAt() : view.direction(aim.x, aim.y, false, target));
  const rocketTarget =
    sight.hidden || !c.rockets
      ? null
      : g.sight(
          lock ? shotAt(true) : view.direction(aim.x, aim.y, true, target),
          true,
        );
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
  if (touchMode) hud.dataset.contact = sight.dataset.target;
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
let sampleAfter = 0,
  last = 0,
  ui = 0,
  pitElapsed = 0;
function loop(now) {
  const elapsed = (now - last) / 1000;
  last = now;
  const dt = clamp(elapsed, 0, 0.085);
  if (mode === "play") {
    const g = game;
    if (held.aimLeft || held.aimRight || held.aimUp || held.aimDown)
      position(
        aim.x +
          ((+!!held.aimRight - +!!held.aimLeft) * dt * 0.58 * innerHeight) /
            innerWidth,
        aim.y + (+!!held.aimDown - +!!held.aimUp) * dt * 0.58,
      );
    autoAim(dt);
    const gun = g.player.special;
    if (gun?.active && gun.spec.id === "avenger" && !held.look)
      gun.aim.copy(shotAt());
    if (held.fire && !held.look && !g.player.gun && !gun?.active)
      g.fire(g.player, shotAt());
    let left = dt;
    while (left > 0 && !g.player.finish) {
      const t = Math.min(left, 1 / 100);
      g.step(t, touchMode ? touchDrive.sample(g, held, opts, t) : held);
      left -= t;
    }
    view.draw(dt, opts.shake, held.look);
    if (g.player.finish) {
      menu("ending");
      $("#shade").dataset.result =
        placeLabel(game.rank) + "　 /　 " + time(game.player.finish);
      $("#shade").style.setProperty("--fade", 0);
    } else if (now - ui > 32) {
      updateHud();
      ui = now;
    }
    if (
      (tablet || !opts.quality) &&
      !document.hidden &&
      now > sampleAfter &&
      elapsed > 0 &&
      elapsed < 0.35
    ) {
      frame++;
      if (elapsed > 0.025) late++;
      total += elapsed;
      if (total > (tablet ? 1.05 : 2)) {
        const fps = frame / total;
        // Don't upgrade the render targets on the strength of a static
        // countdown. Let the busy launch and first volley settle first.
        const settled = g.t >= 4;
        if (settled) loadedSafely();
        const lateRatio = late / frame;
        if (tablet) {
          fpsDisplay.textContent = Math.round(fps) + " FPS";
          if (!opts.quality && governor.sample(fps, lateRatio, settled)) {
            applyQuality();
            sampleAfter = now + 450;
          }
        } else if (desktop.sample(fps, lateRatio, settled, view.w * view.h)) {
          applyQuality();
          sampleAfter = now + 450;
        }
        frame = late = total = 0;
      }
    }
  } else if (mode === "ending") {
    if (game.player.runout < 4.45) {
      for (let left = dt; left > 0; left -= 0.01)
        game.step(Math.min(left, 0.01));
      view.draw(dt, opts.shake);
      $("#shade").style.setProperty(
        "--fade",
        clamp((game.player.runout - 4) / 0.45),
      );
    } else resolveRace();
  } else if (mode === "garage" || mode === "home" || mode === "login") {
    pitElapsed += dt;
    if (
      (mode === "garage" && !tablet) ||
      pitElapsed >= (tablet ? 0.047 : 0.032)
    ) {
      view.showroom(pitElapsed, mode !== "garage", mode === "login");
      pitElapsed = 0;
    }
  }
  audio.update(game, mode === "play" || (mode === "ending" && !game.settling));
  requestAnimationFrame(loop);
}
function dust() {
  for (let i = 0; i < (tablet ? 12 : 42); i++) {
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

// Leaving or reloading on purpose is not a crash.
addEventListener("pagehide", loadedSafely);
function watchContext(canvas) {
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    // The next visit starts with the lighter textures.
    markLoading();
    removeEventListener("pagehide", loadedSafely);
    clearInputs();
    mode = "loading";
    hud.hidden = true;
    main.hidden = false;
    main.innerHTML = `<section class="gridLoad"><span>${tr("브라우저가 그래픽 장치를 해제했습니다. 가벼운 설정으로 다시 시작합니다.")}</span><button class="menu hot">${tr("다시 시작")}</button></section>`;
    main.querySelector("button").onclick = () => location.reload();
  });
}
bindStaticLabels();
const init = async () => {
  const progress = loadBar($(".loading .loadBar"));
  try {
    view = new World();
    bindSync();
    watchContext($("#ground"));
    const [account] = await countLoads(progress, 0.35, 1, [
      session().catch(() => {
        loginMessage = tr("서버 연결을 확인하고 다시 시도해 주세요.");
        return {};
      }),
      view.init(opts.kit),
      document.fonts.load("100px Anton"),
      document.fonts.load('700 60px "Barlow Condensed"'),
    ]);
    dust();
    if (account.guest && account.handle) openDriver(account);
    else {
      remembered = account.legacy || account.handle || "";
      legacy = !!account.legacy;
      menu("login");
    }
    resize();
    requestAnimationFrame(loop);
  } catch (e) {
    console.error(e);
    main.textContent = tr(
      "게임을 불러오지 못했습니다. 인터넷 연결과 브라우저 하드웨어 가속을 확인한 뒤 다시 시도해 주세요.",
    );
  }
};
init();
