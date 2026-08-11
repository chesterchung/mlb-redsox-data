const trades = [
  { year: 2016, date: "07/07–08/01", title: "季中補強", in: ["Aaron Hill（釀酒人）", "Brad Ziegler（響尾蛇）", "Michael Martínez（印地安人）", "Drew Pomeranz（教士）", "Fernando Abad（雙城）"], out: ["Wendell Rijo、Aaron Wilkerson", "Luis A. Basabe、José Almonte", "現金", "Anderson Espinoza", "Pat Light"], outTeams: ["釀酒人", "響尾蛇", "印地安人", "教士", "雙城"] },
  { year: 2017, date: "07/25、07/31", title: "內野與牛棚", in: ["Eduardo Núñez（巨人）", "Addison Reed（大都會）"], out: ["Shaun Anderson、Gregory Santos", "Jamie Callahan、Gerson Bautista、Stephen Nogosek"], outTeams: ["巨人", "大都會"] },
  { year: 2018, date: "06/29–07/30", title: "冠軍隊的最後拼圖", in: ["Steve Pearce（藍鳥）", "Nathan Eovaldi（光芒）", "Ian Kinsler、現金（天使）"], out: ["Santiago Espinal", "Jalen Beeks", "Ty Buttrey、Williams Jerez"], outTeams: ["藍鳥", "光芒", "天使"] },
  { year: 2019, date: "07/13", title: "輪值深度", in: ["Andrew Cashner、現金（金鶯）"], out: ["Noelberth Romero、Elio Prado"], outTeams: ["金鶯"] },
  { year: 2020, date: "08/21–08/31", title: "縮水賽季出清", in: ["Nick Pivetta、Connor Seabold（費城人）", "Hudson Potts、Jeisson Rosario（教士）", "PTBNL／現金（洛磯）", "PTBNL、國際簽約額度（小熊）"], out: ["Brandon Workman、Heath Hembree", "Mitch Moreland", "Kevin Pillar", "Josh Osich"], outTeams: ["費城人", "教士", "洛磯", "小熊"] },
  { year: 2021, date: "07/29–07/30", title: "季後賽衝刺", in: ["Kyle Schwarber（國民）", "Austin Davis（海盜）", "Hansel Robles（雙城）"], out: ["Aldo Ramírez", "Michael Chavis", "Alex Scherff"], outTeams: ["國民", "海盜", "雙城"] },
  { year: 2022, date: "08/01–08/02", title: "重整與低成本補強", in: ["Enmanuel Valdez、Wilyer Abreu（太空人）", "Tommy Pham（紅人）", "Reese McGuire、後續 Taylor Broadway（白襪）", "Eric Hosmer、Max Ferguson、Corey Rosier、現金（教士）"], out: ["Christian Vázquez", "PTBNL／現金", "Jake Diekman", "Jay Groome"], outTeams: ["太空人", "紅人", "白襪", "教士"] },
  { year: 2023, date: "07/25、08/01", title: "邊緣調整", in: ["Nick Robertson、Justin Hagenman（道奇）", "Luis Urías（釀酒人）"], out: ["Enrique Hernández", "Bradley Blalock"], outTeams: ["道奇", "釀酒人"] },
  { year: 2024, date: "07/26–07/30", title: "五筆補強", in: ["James Paxton（道奇）", "Danny Jansen（藍鳥）", "Quinn Priester（海盜）", "Lucas Sims（紅人）", "Luis García（天使）"], out: ["Moisés Bolívar", "Cutter Coffey、Eddinson Paulino、Gilberto Batista", "Nick Yorke", "Ovis Portes", "Ryan Zeferjahn、Yeferson Vargas、Niko Kavadas、Matthew Lugo"], outTeams: ["道奇", "藍鳥", "海盜", "紅人", "天使"] },
  { year: 2025, date: "07/30–07/31", title: "左投與先發深度", in: ["Steven Matz（紅雀）", "Dustin May（道奇）"], out: ["Blaze Jordan", "James Tibbs III、Zach Ehrhard"], outTeams: ["紅雀", "道奇"] },
  { year: 2026, date: "07/26–08/03", title: "捕手大交易與陣容重塑", in: ["Curtis Mead（國民）", "Adley Rutschman、Jake Rogers、現金（金鶯）", "Erik Miller、Carlos Gutierrez（巨人）", "Alexander Frias、Josiah Ragsdale（釀酒人）"], out: ["Connelly Early", "Carlos Narváez、Anthony Eyanson、Kyson Witherspoon、Enddy Azocar、PTBNL／現金", "Marcelo Mayer", "Dustin May、JoJo Romero"], outTeams: ["國民", "金鶯", "巨人", "釀酒人"] }
];

const state = { year: "all", direction: "all" };
const list = document.querySelector("#trade-list");
const select = document.querySelector("#year-filter");
const count = document.querySelector("#result-count");

function populateYears() {
  trades.forEach(({ year }) => select.insertAdjacentHTML("beforeend", `<option value="${year}">${year}</option>`));
}

const teams = { "釀酒人": ["Milwaukee Brewers", 158], "響尾蛇": ["Arizona Diamondbacks", 109], "印地安人": ["Cleveland Guardians", 114], "教士": ["San Diego Padres", 135], "雙城": ["Minnesota Twins", 142], "巨人": ["San Francisco Giants", 137], "大都會": ["New York Mets", 121], "藍鳥": ["Toronto Blue Jays", 141], "光芒": ["Tampa Bay Rays", 139], "天使": ["Los Angeles Angels", 108], "金鶯": ["Baltimore Orioles", 110], "費城人": ["Philadelphia Phillies", 143], "海盜": ["Pittsburgh Pirates", 134], "洛磯": ["Colorado Rockies", 115], "小熊": ["Chicago Cubs", 112], "國民": ["Washington Nationals", 120], "太空人": ["Houston Astros", 117], "紅人": ["Cincinnati Reds", 113], "白襪": ["Chicago White Sox", 145], "道奇": ["Los Angeles Dodgers", 119], "紅雀": ["St. Louis Cardinals", 138] };
const playerNameAliases = Object.freeze({
  "Kiké Hernández": "Enrique Hernández",
  "Michael Martínez": "Michael Martinez",
  "José Almonte": "Jose Almonte",
  "Eduardo Núñez": "Eduardo Nunez",
  "Aldo Ramírez": "Aldo Ramirez",
  "Luis Urías": "Luis Urias",
  "Christian Vázquez": "Christian Vazquez",
  "Moisés Bolívar": "Moises Bolivar",
  "Carlos Narváez": "Carlos Narvaez",
  "Luis García": "Luis Garcia"
});
function canonicalPlayerName(name) { return playerNameAliases[name] || name; }
function normalizePlayerName(name) {
  return String(name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
}
const nonPlayers = new Set(["現金", "PTBNL／現金", "PTBNL", "國際簽約額度"]);

function teamFromItem(item) { return (item.match(/（(.+?)）/) || [])[1]; }
function playerLinks(item) {
  const teamSuffix = item.match(/（.+?）/)?.[0] || "";
  const names = item.replace(teamSuffix, "").split("、");
  return names.map((name) => {
    const trimmed = name.trim();
    if (!trimmed || nonPlayers.has(trimmed)) return trimmed;
    const prefix = trimmed.startsWith("後續 ") ? "後續 " : "";
    const player = prefix ? trimmed.slice(prefix.length) : trimmed;
    const canonical = canonicalPlayerName(player);
    return `${prefix}<span class="player-name" data-player="${canonical}">${canonical}<span class="player-status player-status--loading">查詢中</span></span>`;
  }).join("、") + teamSuffix;
}
function logo(team) {
  const detail = teams[team];
  return detail ? `<img class="team-logo" src="https://www.mlbstatic.com/team-logos/${detail[1]}.svg" alt="${detail[0]} logo" />` : `<span class="team-logo--placeholder" aria-label="球隊待確認">—</span>`;
}
function assetList(items, type, outTeams = []) {
  const label = type === "in" ? "IN · 入隊" : "OUT · 離隊";
  return items.map((item, index) => {
    const team = type === "in" ? teamFromItem(item) : outTeams[index];
    return `<div class="asset"><span class="badge badge--${type}">${label}</span>${logo(team)}<span>${playerLinks(item)}</span></div>`;
  }).join("");
}

function render() {
  const filtered = trades.filter((trade) => state.year === "all" || trade.year === Number(state.year));
  const relevantTrades = filtered.filter((trade) => state.direction === "all" || trade[state.direction].length);
  const totalDeals = relevantTrades.reduce((sum, trade) => sum + (state.direction === "all" ? Math.max(trade.in.length, trade.out.length) : trade[state.direction].length), 0);
  count.textContent = `${relevantTrades.length} 個球季 · ${totalDeals} 組交易`;

  list.innerHTML = relevantTrades.length ? relevantTrades.map((trade, index) => {
    const assets = state.direction === "all"
      ? assetList(trade.in, "in") + assetList(trade.out, "out", trade.outTeams)
      : assetList(trade[state.direction], state.direction, trade.outTeams);
    return `<article class="year-card ${index === 0 ? "is-open" : ""}">
      <button class="year-card__header" aria-expanded="${index === 0}">
        <span class="year">${trade.year}</span>
        <span class="year-card__title">${trade.title}</span>
        <span class="year-card__count">${Math.max(trade.in.length, trade.out.length)} 組交易</span>
        <span class="chevron" aria-hidden="true"></span>
      </button>
      <div class="year-card__content">
        <div class="trade"><div class="trade__meta">交易期間</div><div class="trade__details"><span class="trade__date">${trade.date}</span>${assets}</div></div>
      </div>
    </article>`;
  }).join("") : `<p class="empty">這個篩選條件下沒有交易資料。</p>`;
  resolvePlayerLinks();
}

async function resolvePlayerLinks() {
  const players = [...document.querySelectorAll(".player-name[data-player]")];
  await Promise.all(players.map(async (player) => {
    try {
      const response = await fetch(`https://statsapi.mlb.com/api/v1/people/search?names=${encodeURIComponent(player.dataset.player)}`);
      const result = await response.json();
      const person = result.people?.find((candidate) => normalizePlayerName(candidate.fullName) === normalizePlayerName(player.dataset.player)) || result.people?.[0];
      const status = player.querySelector(".player-status");
      if (person?.active) {
        const link = document.createElement("a");
        link.className = "player-link";
        link.href = `https://www.mlb.com/player/${person.id}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = `在 MLB 官方網站查看 ${person.fullName} 的統計資料`;
        link.textContent = person.fullName;
        player.prepend(link);
        player.childNodes.forEach((node) => { if (node.nodeType === Node.TEXT_NODE) node.remove(); });
        status.className = "player-status player-status--active";
        status.textContent = "現役";
      } else {
        status.className = "player-status player-status--inactive";
        status.textContent = "不在 MLB 體系";
      }
    } catch (_) {
      const status = player.querySelector(".player-status");
      status.className = "player-status player-status--inactive";
      status.textContent = "狀態未提供";
    }
  }));
}

document.addEventListener("click", (event) => {
  const button = event.target.closest(".year-card__header");
  if (!button) return;
  const card = button.closest(".year-card");
  card.classList.toggle("is-open");
  button.setAttribute("aria-expanded", card.classList.contains("is-open"));
});

select.addEventListener("change", (event) => { state.year = event.target.value; render(); });
document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => {
  state.direction = button.dataset.direction;
  document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("is-active", item === button));
  render();
}));

document.querySelector("#summary").innerHTML = [
  ["資料年度", "2016–2026"],
  ["涵蓋球季", trades.length],
  ["截止日基準", "7/31 前後"]
].map(([term, definition]) => `<div><dt>${term}</dt><dd>${definition}</dd></div>`).join("");

populateYears();
render();
