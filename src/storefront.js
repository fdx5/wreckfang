import {
  specials,
  parts,
  byId,
  groups,
  finishes,
  finishAt,
  stats,
} from "./catalog.js";
import { kits, paint, arsenal, builds } from "./race.js";
import { trade, flush } from "./drivers.js";
const gold = (n) => n.toLocaleString("ko-KR") + " G";
export function store(main, view, driver, opts, save, audio) {
  let shown = "";
  let tab = "kit",
    finish = opts.color < 8 ? 0 : finishAt(opts.color).mode,
    slot = "decal",
    choice,
    busy = false;
  const tabs = {
    kit: "차량",
    color: "도색",
    style: "외관",
    tune: "성능",
    special: "특수 무기",
  };
  main.innerHTML = `<section class="shop"><header><h2>상점</h2><strong data-gold></strong><button data-go="back">나가기 ↗</button></header><nav></nav><div class="shelf"></div><footer></footer></section><div class="inspect"><b></b><span>드래그하여 회전</span></div>`;
  const panel = main.querySelector(".shop"),
    nav = panel.querySelector("nav"),
    shelf = panel.querySelector(".shelf"),
    footer = panel.querySelector("footer");
  const selected = (a, b) =>
    a === b ? ' aria-pressed="true"' : ' aria-pressed="false"';
  function pick(id) {
    choice = byId[id] || null;
  }
  function draw(reset = false) {
    const scroll = reset ? 0 : shelf.scrollTop;
    const equip = { ...driver.equipped };
    if (choice) equip[choice.slot] = choice.id;
    const diff = stats(equip),
      kit = kits[opts.kit];
    const key = JSON.stringify([opts.kit, opts.color, equip]);
    if (shown !== key) {
      view.garage(opts.kit, opts.color, equip);
      shown = key;
    }
    main.querySelector(".inspect b").textContent =
      choice && driver.equipped[choice.slot] !== choice.id
        ? "미리보기"
        : kit[0];
    panel.querySelector("[data-gold]").textContent = gold(driver.gold);
    nav.innerHTML = Object.entries(tabs)
      .map(
        ([k, n]) => `<button data-tab="${k}"${selected(tab, k)}>${n}</button>`,
      )
      .join("");
    let content = "",
      action = "",
      title = kit[0],
      info = kit[1],
      meta = "";
    if (tab === "kit") {
      content =
        '<div class="cars">' +
        kits
          .map(
            ([n, desc], i) =>
              `<button data-go="kit${i}" data-car="${i}"${selected(opts.kit, i)}><small>0${i + 1}</small>${n}<em>${desc.split("•")[0]}</em></button>`,
          )
          .join("") +
        "</div>";
      meta =
        arsenal[builds[opts.kit].weapon].name +
        "　/　" +
        (byId[equip.special]?.name || "특수 무기 미장착");
    } else if (tab === "color") {
      title = finishes[finish];
      info = "도색 무료 · 선택 즉시 적용";
      content =
        '<div class="swatches">' +
        finishes
          .map(
            (n, i) =>
              `<button data-mode="${i}"${selected(finish, i)}>${n}</button>`,
          )
          .join("") +
        '</div><div class="spectrum ' +
        (finish ? "" : "stock") +
        '">' +
        Array.from({ length: finish ? 72 : 8 }, (_, j) => {
          const i = finish ? (finish - 1) * 72 + j + 8 : j;
          const color =
            i < 8
              ? "#" + paint[i].toString(16).padStart(6, "0")
              : finishAt(i).preview;
          return `<button aria-label="${finishes[finish]} ${j + 1}" data-go="color${i}" data-color="${i}" style="background:${color}"${selected(i, opts.color)}></button>`;
        }).join("") +
        "</div>";
    } else {
      const list =
        tab === "special" ? specials : parts.filter((a) => a.slot === slot);
      if (tab !== "special")
        content =
          '<div class="swatches">' +
          Object.entries(groups)
            .filter(([k], i) => (tab === "style" ? i < 5 : i >= 5))
            .map(
              ([k, [n]]) =>
                `<button data-slot="${k}"${selected(k, slot)}>${n}</button>`,
            )
            .join("") +
          "</div>";
      if (!choice) pick(driver.equipped[slot] || list[0].id);
      content +=
        '<div class="wares">' +
        list
          .map((a, i) => {
            const owned = driver.owned.includes(a.id),
              using = driver.equipped[slot] === a.id;
            return `<button data-choice="${a.id}"${selected(choice.id, a.id)}><small>0${i + 1}</small><span>${a.name}<em>${a.duration !== undefined ? (a.duration ? a.duration + "초 연속" : "4발 동시") + " · 위력 ×" + a.mult + " · 대기 30초" : a.info}</em></span><b>${using ? "장착 중" : owned ? "보유" : gold(a.price)}</b></button>`;
          })
          .join("") +
        "</div>";
      title = choice.name;
      info = choice.info;
      const owned = driver.owned.includes(choice.id),
        using = driver.equipped[slot] === choice.id;
      const actionId = using ? "remove" : owned ? "equip" : "buy";
      action = `<div class="checkout">${tab === "special" ? "<button data-listen>소리 듣기</button>" : ""}<button data-action="${actionId}" ${!owned && driver.gold < choice.price ? "disabled" : ""}>${using ? "장착 해제" : owned ? "장착하기" : driver.gold < choice.price ? gold(choice.price - driver.gold) + " 부족" : gold(choice.price) + " 구매 · 장착"}</button></div>`;
    }
    shelf.innerHTML = content;
    shelf.scrollTop = scroll;
    if (reset)
      shelf
        .querySelector("[aria-pressed=true][data-choice]")
        ?.scrollIntoView({ block: "nearest" });
    footer.innerHTML = `<b class="chosen">${title}</b><p role="status">${info}</p>${meta ? "<p>" + meta + "</p>" : ""}<div class="performance"><span>${Math.round(kit[2] * 3.6 * diff.speed)} km/h</span><span>HP ${kit[5] + diff.hp}</span><span>접지 +${Math.round((diff.grip - 1) * 100)}%</span><span>니트로 +${Math.round((diff.boost - 1) * 100)}%</span></div>${action}`;
  }
  function category(next) {
    tab = next;
    slot = tab === "style" ? "decal" : tab === "tune" ? "engine" : "special";
    pick(
      tab === "kit" || tab === "color"
        ? null
        : driver.equipped[slot] ||
            (slot === "special"
              ? specials[0]
              : parts.find((p) => p.slot === slot)
            ).id,
    );
  }
  panel.onclick = async (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.go === "back") return;
    e.stopPropagation();
    if (busy) return;
    const d = b.dataset;
    audio.unlock();
    if ("tab" in d || "choice" in d) audio.sample?.src.stop();
    if ("listen" in d) {
      audio.preview(choice.id);
      return;
    }
    audio.event("select");
    if (d.tab) category(d.tab);
    else if (d.slot) {
      slot = d.slot;
      pick(driver.equipped[slot] || parts.find((p) => p.slot === slot).id);
    } else if (d.choice) pick(d.choice);
    else if (d.mode) finish = +d.mode;
    else if (d.car || d.color) {
      if (d.car) opts.kit = +d.car;
      else opts.color = +d.color;
      save();
    } else if (d.action) {
      busy = true;
      panel.inert = true;
      try {
        if (!(await flush())) throw new Error("sync");
        Object.assign(driver, await trade(driver.handle, choice.id, d.action));
        audio.event("repair");
      } catch (error) {
        footer.querySelector("p").textContent =
          error.status === 402
            ? "골드가 부족합니다."
            : "저장에 실패했습니다. 연결을 확인하세요.";
        return;
      } finally {
        busy = false;
        panel.inert = false;
      }
    }
    if (panel.isConnected) draw(!!(d.tab || d.slot || d.mode));
  };
  draw();
}
