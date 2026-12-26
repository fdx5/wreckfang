import { drawBadge, illustrated } from "./vinyl-art.js";
import { tr } from "./language.js";
import { recoilPercent } from "./special.js";
import {
  startNumber,
  carPrices,
  carId,
  ownsCar,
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
// Showcase the illustrated collection first without changing saved IDs.
function wares(slot) {
  const items = parts.filter((item) => item.slot === slot);
  if (slot === "decal")
    items.sort(
      (a, b) => Number(illustrated(b.level)) - Number(illustrated(a.level)),
    );
  return items;
}
const gold = (n) => n.toLocaleString("ko-KR") + " G";
export function store(main, view, driver, opts, save, audio) {
  let shown = "",
    previewCar = opts.kit,
    mine = false;
  const owns = (k) => ownsCar(driver.owned, k);
  function loadCar(kit) {
    previewCar = kit;
    if (!owns(kit)) return;
    opts.kit = kit;
    opts.color = driver.garage[kit].color;
    finish = opts.color < 8 ? 0 : finishAt(opts.color).mode;
    driver.equipped = driver.garage[kit].equipped;
    save();
  }
  let removed = false;
  let tab = "kit",
    finish = opts.color < 8 ? 0 : finishAt(opts.color).mode,
    slot = "decal",
    choice,
    busy = false;
  const tabs = {
    kit: tr("차량"),
    color: tr("도색"),
    style: tr("외관"),
    tune: tr("성능"),
    special: tr("특수 무기"),
  };
  main.innerHTML = `<section class="shop"><header><h2>${tr("상점")}</h2><strong data-gold></strong><button data-go="back">${tr("나가기 ↗")}</button></header><nav></nav><div class="shelf"></div><footer></footer></section><div class="inspect"><b></b><span>${tr("드래그하여 회전")}</span></div>`;
  const panel = main.querySelector(".shop"),
    nav = panel.querySelector("nav"),
    shelf = panel.querySelector(".shelf"),
    footer = panel.querySelector("footer");
  const selected = (a, b) =>
    a === b ? ' aria-pressed="true"' : ' aria-pressed="false"';
  function pick(id) {
    choice = byId[id] || null;
    removed = false;
  }
  function draw(reset = false) {
    const scroll = reset ? 0 : shelf.scrollTop;
    const index = tab === "kit" ? previewCar : opts.kit;
    const data = driver.garage[index];
    const equip = { ...data.equipped };
    if (choice && !removed) equip[choice.slot] = choice.id;
    const diff = stats(equip),
      kit = kits[index];
    const key = JSON.stringify([index, data.color, equip]);
    if (shown !== key) {
      view.garage(index, data.color, equip);
      shown = key;
    }
    main.querySelector(".inspect b").textContent =
      index !== opts.kit ||
      (choice && !removed && driver.equipped[choice.slot] !== choice.id)
        ? tr("미리보기")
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
      const count = kits.filter((_, k) => owns(k)).length;
      content =
        `<div class="swatches"><button data-filter="all"${selected(mine, false)}>${tr("전체 차량")}</button><button data-filter="mine"${selected(mine, true)}>${tr("내 차량 ·")} ${count}</button></div><div class="cars">` +
        kits
          .map(([n], i) => {
            if (mine && !owns(i)) return "";
            const label = owns(i)
              ? i === opts.kit
                ? tr("선택 중")
                : i < 2
                  ? tr("기본 · 불러오기")
                  : tr("보유 · 불러오기")
              : gold(carPrices[i]);
            return `<button data-go="kit${i}" data-car="${i}"${selected(index, i)}><small>0${i + 1}</small>${n}<em class="${owns(i) ? "saved" : "price"}">${label}</em></button>`;
          })
          .join("") +
        "</div>";
      const price = carPrices[index];
      meta =
        arsenal[builds[index].weapon].name +
        "　/　" +
        (byId[equip.special]?.name || tr("특수 무기 미장착"));
      if (!owns(index)) {
        action = `<div class="checkout"><button data-action="buy" ${driver.gold < price ? "disabled" : ""}>${driver.gold < price ? gold(price - driver.gold) + tr(" 부족") : gold(price) + tr(" 구매 · 탑승")}</button></div>`;
      } else if (mine) {
        info =
          finishes[data.color < 8 ? 0 : finishAt(data.color).mode] +
          " " +
          (data.color < 8 ? data.color + 1 : ((data.color - 8) % 72) + 1) +
          tr(" · 장착 ") +
          Object.keys(equip).length +
          tr("종 · 자동 저장");
      }
    } else if (tab === "color") {
      title = finishes[finish];
      info = tr("도색 무료 · 선택 즉시 적용");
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
      const list = tab === "special" ? specials : wares(slot);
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
            const number =
              slot === "decal"
                ? "#" + startNumber({ decal: a.id })
                : String(i + 1).padStart(2, "0");
            const icon =
              slot === "decal" && illustrated(a.level)
                ? `<canvas aria-hidden="true" width="128" height="128" data-crest="${a.level}"></canvas>`
                : "";
            return `<button data-choice="${a.id}"${selected(choice.id, a.id)}>${icon}<small>${number}</small><span>${a.name}<em>${a.duration !== undefined ? (a.id === "swarm" ? tr("4발 × 3회") : a.duration + tr("초 연속")) + tr(" · 위력 ×") + a.mult + tr(" · 대기 30초") : a.info}</em></span><b>${using ? tr("장착 중") : owned ? tr("보유") : gold(a.price)}</b></button>`;
          })
          .join("") +
        "</div>";
      title = choice.name;
      info =
        choice.info +
        (tab === "special"
          ? tr(" · 반동 감속 {percent}%").replace("{percent}", recoilPercent)
          : "");
      const owned = driver.owned.includes(choice.id),
        using = driver.equipped[slot] === choice.id;
      const actionId = using ? "remove" : owned ? "equip" : "buy";
      action = `<div class="checkout">${tab === "special" ? tr("<button data-listen>소리 듣기</button>") : ""}<button data-action="${actionId}" ${!owned && driver.gold < choice.price ? "disabled" : ""}>${using ? tr("장착 해제") : owned ? tr("장착하기") : driver.gold < choice.price ? gold(choice.price - driver.gold) + tr(" 부족") : gold(choice.price) + tr(" 구매 · 장착")}</button></div>`;
    }
    shelf.innerHTML = content;
    for (const badge of shelf.querySelectorAll("canvas[data-crest]"))
      drawBadge(badge, Number(badge.dataset.crest));
    shelf.scrollTop = scroll;
    if (reset)
      shelf
        .querySelector("[aria-pressed=true][data-choice]")
        ?.scrollIntoView({ block: "nearest" });
    footer.innerHTML = `<b class="chosen">${title}</b><p role="status">${info}</p>${meta ? "<p>" + meta + "</p>" : ""}<div class="performance"><span>${Math.round(kit[2] * 3.6 * diff.speed)} km/h</span><span>HP ${kit[5] + diff.hp}</span><span>${tr("접지 +")}${Math.round((diff.grip - 1) * 100)}%</span><span>${tr("니트로 +")}${Math.round((diff.boost - 1) * 100)}%</span></div>${action}`;
  }
  function category(next) {
    tab = next;
    previewCar = opts.kit;
    slot = tab === "style" ? "decal" : tab === "tune" ? "engine" : "special";
    pick(
      tab === "kit" || tab === "color"
        ? null
        : driver.equipped[slot] ||
            (slot === "special" ? specials[0] : wares(slot)[0]).id,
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
    else if (d.filter) {
      mine = d.filter === "mine";
      previewCar = opts.kit;
    } else if (d.slot) {
      slot = d.slot;
      pick(driver.equipped[slot] || wares(slot)[0].id);
    } else if (d.choice) pick(d.choice);
    else if (d.mode) finish = +d.mode;
    else if (d.car || d.color) {
      if (d.car) loadCar(+d.car);
      else {
        driver.garage[opts.kit].color = opts.color = +d.color;
        save();
      }
    } else if (d.action) {
      busy = true;
      panel.inert = true;
      try {
        if (!(await flush())) throw new Error("sync");
        const buyingCar = tab === "kit";
        const kit = buyingCar ? previewCar : opts.kit;
        Object.assign(
          driver,
          await trade(
            driver.handle,
            buyingCar ? carId(kit) : choice.id,
            d.action,
            kit,
          ),
        );
        if (buyingCar) loadCar(kit);
        removed = d.action === "remove";
        audio.event("repair");
      } catch (error) {
        footer.querySelector("p").textContent =
          error.status === 402
            ? tr("골드가 부족합니다.")
            : tr("저장에 실패했습니다. 연결을 확인하세요.");
        return;
      } finally {
        busy = false;
        panel.inert = false;
      }
    }
    if (panel.isConnected) {
      draw(!!(d.tab || d.slot || d.mode || d.filter));
      if (d.slot || d.tab || d.choice) {
        const target = {
          decal: 2.27,
          engine: 2.51,
          tire: 1.26,
          spring: 1.7,
          armor: 1.62,
          turbo: 0.48,
          wing: 0.67,
          rim: 1.43,
          bumper: 2.74,
        }[slot];
        if (target !== undefined && choice) {
          view.orbit = target;
          view.lift = slot === "decal" ? 0.42 : slot === "engine" ? 0.26 : 0.12;
          view.inspectTime = 2.3;
        }
      }
    }
  };
  draw();
}
