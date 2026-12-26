import { tr, onLanguage, labelFields } from "./language.js";
export const payouts = [0, 1000, 500, 300, 100, 50, 50, 50, 50];
export let difficulties;
onLanguage(() => {
  difficulties = [tr("쉬움"), tr("중간"), tr("어려움"), tr("최고난이도")];
});
export const rates = [100, 150, 200, 300];
export const rewardFor = (place, level) =>
  (payouts[place] * rates[level]) / 100;
export const carPrices = [0, 0, 6000, 12000, 4000, 8000, 10000, 5000];
export const carId = (kit) => "car-" + kit;
export const ownsCar = (owned, kit) =>
  carPrices[kit] === 0 || owned.includes(carId(kit));
export const specials = [
  {
    id: "avenger",
    slot: "special",
    name: "A-10 발칸포",
    price: 10000,
    info: "GAU-8/A · 30×173mm 열화우라늄탄 · 분당 3,900발",
    duration: 5,
    rate: 65,
    mult: 3,
    range: 164,
  },
  {
    id: "swarm",
    slot: "special",
    name: "유도 미사일",
    price: 15000,
    info: "전방 목표 추적 · 4발씩 3회 발사 (총 12발)",
    duration: 1,
    rate: 3,
    mult: 4,
    range: 185,
  },
  {
    id: "prism",
    slot: "special",
    name: "쌍발 레이저포",
    price: 15000,
    info: "가까운 전방 차량 자동 조준 · 쌍발 연속 조사",
    duration: 7,
    rate: 10,
    mult: 3,
    range: 100,
  },
];
labelFields(specials, ["name", "info"]);
// Every decal is a team scheme with its own start number. The seven rivals
// run 16, 88, 31, 07, 44, 63 and 92, which stay out of this list.
const startNumbers = [
  27, 8, 11, 66, 24, 19, 36, 99, 52, 77, 10, 13, 39, 89, 45, 75, 23, 54, 86, 69,
  80,
];
export const startNumber = (equipped) =>
  String(startNumbers[byId[equipped?.decal]?.level ?? 0] ?? 27).padStart(
    2,
    "0",
  );
export let groups, parts, catalog, byId;
onLanguage(() => {
  groups = {
    decal: [
      tr("데칼"),
      tr(
        "레이싱 체커|더블 스트라이프|플레임|그리드|사선 절개|벌집|스피드 스타|리플|타이거|피니시 라인",
      ) +
        "|" +
        tr(
          "인페르노|도깨비불|불사조|썬더 볼트|샤크 바이트|벚꽃 폭풍|거센 파도|애시드 스컬|킹 코브라|네온 선셋",
        ),
      250,
      75,
    ],
    bumper: [
      tr("범퍼"),
      tr("램 바|크로스|앵커|레일|워든|브리처|바스티온|타이탄"),
      500,
      250,
      tr("내구도"),
      6,
    ],
    wing: [
      tr("윙"),
      tr("클럽|에어핀|스프린트|GT 윙|팔콘|하이 다운포스"),
      600,
      350,
      tr("접지력"),
      1,
    ],
    rim: [
      tr("휠"),
      tr(
        "실버 트윈 5|골드 메시|러스트 비드락|블루 터빈|크림슨 스타|화이트 랠리",
      ),
      300,
      100,
    ],
    neon: [tr("네온"), tr("아이스|앰버|바이올렛|라임|체리|민트"), 450, 100],
    engine: [
      tr("엔진"),
      tr("스트리트|스포츠|레이스|터보"),
      1200,
      900,
      tr("최고 속도"),
      2,
    ],
    tire: [
      tr("타이어"),
      tr("투어링|세미 슬릭|컴파운드|울트라"),
      850,
      800,
      tr("접지력"),
      3,
    ],
    armor: [
      tr("장갑"),
      tr("알루미늄|티타늄|복합 장갑"),
      1200,
      1200,
      tr("내구도"),
      25,
    ],
    spring: [
      tr("스프링"),
      tr("스포츠|레이스|프로 코일오버"),
      700,
      700,
      tr("조향 응답"),
      4,
    ],
    turbo: [
      tr("부스터"),
      tr("인젝터|듀얼 분사|오버차지"),
      1100,
      1100,
      tr("니트로 출력"),
      8,
    ],
  };
  parts = Object.entries(groups).flatMap(
    ([slot, [group, names, start, step, stat, boost]]) =>
      names.split("|").map((name, n) => ({
        slot,
        id: slot + "-" + (n + 1),
        level: n + 1,
        name,
        group,
        price: start + step * n,
        info: stat
          ? stat +
            " +" +
            boost * (n + 1) +
            (slot === "armor" || slot === "bumper" ? "" : "%")
          : slot === "rim"
            ? tr("휠 · 색상과 모양 변경")
            : group + tr(" · 외관 변경"),
      })),
  );
  catalog = [...specials, ...parts];
  byId = Object.fromEntries(catalog.map((item) => [item.id, item]));
});
export function stats(equip) {
  const amount = (slot) =>
    (byId[equip[slot]]?.level || 0) * (groups[slot][5] || 0);
  return {
    hp: amount("bumper") + amount("armor"),
    grip: 1 + (amount("wing") + amount("tire")) / 100,
    speed: 1 + amount("engine") / 100,
    response: 1 + amount("spring") / 100,
    boost: 1 + amount("turbo") / 100,
  };
}
export let finishes;
onLanguage(() => {
  finishes = [
    tr("오리지널"),
    tr("글로스"),
    tr("그라데이션"),
    tr("크롬"),
    tr("펄"),
    tr("카멜레온"),
  ];
});
export const paintCount = 8 + 5 * 72;
export function finishAt(i) {
  const mode = 1 + Math.floor((i - 8) / 72),
    step = (i - 8) % 72,
    h = (step % 18) * 20;
  const l = [27, 43, 56, 72][Math.floor(step / 18)];
  const tone = (h, l) => "hsl(" + h + ", 84%, " + l + "%)";
  const base = tone(h, l),
    end = tone(h + (mode === 5 ? 155 : 68), Math.min(78, l + 10));
  return {
    mode,
    base,
    end,
    preview:
      mode === 1
        ? base
        : mode === 3
          ? "linear-gradient(145deg," +
            base +
            ",#fff 45%,#101820 65%," +
            base +
            ")"
          : "linear-gradient(120deg," + base + "," + end + ")",
  };
}
