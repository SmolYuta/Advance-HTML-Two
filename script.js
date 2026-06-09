import autobots from "./autobots.js";
import decepticons from "./decepticons.js";
import others from "./others.js";
import combiners from "./combiners.js";
import specialAbilities from "./abilities.js";
import quizzes from "./quiz-data.js";
import loreChapters from "./lore-data.js";

// =========================
// DATA
// =========================

let characters = [
  ...autobots,
  ...decepticons,
  ...others,
  ...combiners
];

// remove duplicate IDs
characters = characters.filter((c, index, arr) =>
  index === arr.findIndex(x => x.id === c.id)
);

// add abilities
characters.forEach(c => {
  c.ability = specialAbilities[c.id] || {
    name: `${c.name} Strike`,
    type: "damage",
    power: 18
  };
});

// =========================
// HELPERS
// =========================

const $ = (id) => document.getElementById(id);

function characterImage(c) {
  return `images/${c.id}.jpg`;
}

function imageFallback(name) {
  return `https://via.placeholder.com/300x220?text=${encodeURIComponent(name)}`;
}

function overall(c) {
  return Math.round(
    c.power * 0.35 +
    c.endurance * 0.25 +
    c.intelligence * 0.25 +
    c.speed * 0.15
  );
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// =========================
// STORAGE
// =========================

function getFavs() {
  return JSON.parse(localStorage.getItem("favs")) || [];
}

function saveFavs(favs) {
  localStorage.setItem("favs", JSON.stringify(favs));
}

function getDiscovered() {
  return JSON.parse(localStorage.getItem("discovered")) || [];
}

function saveDiscovered(list) {
  localStorage.setItem("discovered", JSON.stringify(list));
}

// =========================
// TAKEOVER
// =========================

function toggleTakeover() {
  document.body.classList.toggle("takeover");

  localStorage.setItem(
    "takeover",
    document.body.classList.contains("takeover") ? "on" : "off"
  );

  updateSmallStats();
}

function playTransformPulse() {
  document.body.classList.add("takeover");

  setTimeout(() => {
    if (localStorage.getItem("takeover") !== "on") {
      document.body.classList.remove("takeover");
    }
  }, 700);
}

// =========================
// STATS
// =========================

function updateSmallStats() {
  if ($("heroTotal")) $("heroTotal").textContent = characters.length;

  document.querySelectorAll("#smallFavs").forEach(el => {
    el.textContent = getFavs().length;
  });

  if ($("smallDiscovery")) $("smallDiscovery").textContent = getDiscovered().length;

  if ($("takeoverStatus")) {
    $("takeoverStatus").textContent =
      document.body.classList.contains("takeover") ? "ON" : "OFF";
  }
}

// =========================
// CARDS
// =========================

function makeCard(c) {
  const isFav = getFavs().includes(c.id);

  return `
    <div class="card">
      <button class="fav-btn" onclick="toggleFav('${c.id}')">
        ${isFav ? "★" : "☆"}
      </button>

      <a href="character.html?id=${c.id}">
        <img
          src="${characterImage(c)}"
          alt="${c.name}"
          onerror="this.onerror=null; this.src='${imageFallback(c.name)}';"
        >

        <span class="badge ${c.faction}">${c.faction}</span>
        <h3>${c.name}</h3>
        <p>${c.role}</p>
        <p>Alt mode: ${c.alt}</p>
        <p>Overall: ${overall(c)}</p>
        <p>Move: ${c.ability.name}</p>
      </a>
    </div>
  `;
}

function renderCards() {
  const container = $("cards");
  if (!container) return;

  let list = [...characters];

  const search = $("search")?.value.toLowerCase() || "";
  const filter = $("filter")?.value || "all";
  const sort = $("sort")?.value || "wiki";

  if (search) {
    list = list.filter(c =>
      c.name.toLowerCase().includes(search) ||
      c.role.toLowerCase().includes(search) ||
      c.alt.toLowerCase().includes(search) ||
      c.faction.toLowerCase().includes(search)
    );
  }

  if (filter !== "all") {
    list = list.filter(c => c.faction === filter);
  }

  if (sort !== "wiki") {
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "overall") list.sort((a, b) => overall(b) - overall(a));
    else list.sort((a, b) => b[sort] - a[sort]);
  }

  container.innerHTML = list.map(makeCard).join("");

  if ($("count")) $("count").textContent = list.length;
  updateSmallStats();
}

function toggleFav(id) {
  let favs = getFavs();

  if (favs.includes(id)) {
    favs = favs.filter(x => x !== id);
  } else {
    favs.push(id);
  }

  saveFavs(favs);
  renderCards();
  renderFavorites();
  updateSmallStats();
}

function randomCharacter() {
  if (!characters.length) return;

  const c = characters[Math.floor(Math.random() * characters.length)];
  location.href = `character.html?id=${c.id}`;
}

// =========================
// CHARACTER PAGE
// =========================

function renderCharacterPage() {
  const page = $("wikiPage");
  if (!page) return;

  const id = new URLSearchParams(location.search).get("id");
  const c = characters.find(x => x.id === id) || characters[0];

  if (!c) {
    page.innerHTML = "<p>No character found.</p>";
    return;
  }

  const discovered = getDiscovered();

  if (!discovered.includes(c.id)) {
    discovered.push(c.id);
    saveDiscovered(discovered);
  }

  page.innerHTML = `
    <article class="wiki-article glass-panel">
      <h1>${c.name}</h1>

      <div class="wiki-infobox">
        <img
          src="${characterImage(c)}"
          alt="${c.name}"
          onerror="this.onerror=null; this.src='${imageFallback(c.name)}';"
        >
      </div>

      <h2>Basic Info</h2>
      <p>Faction: ${c.faction}</p>
      <p>Role: ${c.role}</p>
      <p>Alt mode: ${c.alt}</p>

      <h2>Stats</h2>
      <p>Power: ${c.power}</p>
      <p>Speed: ${c.speed}</p>
      <p>Intelligence: ${c.intelligence}</p>
      <p>Endurance: ${c.endurance}</p>
      <p>Overall: ${overall(c)}</p>

      <h2>Special Move</h2>
      <p>${c.ability.name}</p>

      <button onclick="toggleFav('${c.id}')">⭐ Add / Remove Favorite</button>
    </article>
  `;
}

// =========================
// FAVORITES / COLLECTION
// =========================

function renderFavorites() {
  const box = $("favoritesList");
  if (!box) return;

  const favs = getFavs();
  const list = characters.filter(c => favs.includes(c.id));

  box.innerHTML = list.length
    ? list.map(makeCard).join("")
    : "<p>No favorites yet.</p>";
}

function renderCollection() {
  if (!$("collectionText")) return;

  const discovered = getDiscovered();
  const found = characters.filter(c => discovered.includes(c.id));
  const locked = characters.filter(c => !discovered.includes(c.id));

  $("collectionText").textContent = `Discovered: ${found.length} / ${characters.length}`;

  if ($("collectionFill")) {
    $("collectionFill").style.width = `${(found.length / characters.length) * 100}%`;
  }

  if ($("discoveredList")) {
    $("discoveredList").innerHTML = found.map(makeCard).join("");
  }

  if ($("undiscoveredList")) {
    $("undiscoveredList").innerHTML = locked.map(() => `
      <div class="card">
        <h3>???</h3>
        <p>Locked</p>
        <p>Open the dossier to discover this character.</p>
      </div>
    `).join("");
  }
}

// =========================
// SELECTS
// =========================

function fillSelect(id, faction = "all") {
  const select = $(id);
  if (!select) return;

  const list = faction === "all"
    ? characters
    : characters.filter(c => c.faction === faction);

  select.innerHTML = list.map(c =>
    `<option value="${c.id}">${c.name}</option>`
  ).join("");
}

function setupBattle() {
  fillSelect("fighterOne", $("teamOneFaction")?.value || "Autobot");
  fillSelect("fighterTwo", $("teamTwoFaction")?.value || "Decepticon");
}

function setupCompare() {
  fillSelect("compareOne");
  fillSelect("compareTwo");
}

// =========================
// BATTLE
// =========================

function showSpecialMove(text) {
  const flash = document.createElement("div");
  flash.className = "special-move-flash";
  flash.textContent = text;
  document.body.appendChild(flash);

  setTimeout(() => flash.remove(), 900);
}

function useAbility(attacker, defender) {
  const a = attacker.ability;
  let damage = 0;
  let note = `used ${a.name}!`;

  if (a.type === "damage") damage = a.power + Math.floor(attacker.power * 0.2);

  if (a.type === "multi") {
    damage = a.power * 2;
    note += " Multiple hits!";
  }

  if (a.type === "boost") {
    damage = Math.floor(attacker.power * 0.35) + a.power;
    note += " Power boost attack!";
  }

  const defense = Math.floor(defender.endurance * 0.06);
  damage = Math.max(8, damage - defense);

  return { damage, note };
}

function attack(attacker, defender) {
  if (attacker.ability && Math.random() < 0.25) {
    return useAbility(attacker, defender);
  }

  let damage =
    Math.floor(attacker.power * 0.22) +
    Math.floor(attacker.intelligence * 0.06) +
    Math.floor(Math.random() * 12);

  let note = "Normal attack.";

  if (Math.random() * 200 < attacker.speed + attacker.intelligence) {
    damage = Math.floor(damage * 1.5);
    note = "Critical hit!";
  }

  const defense = Math.floor(defender.endurance * 0.08);
  damage = Math.max(6, damage - defense);

  if (document.body.classList.contains("takeover")) {
    if (attacker.faction === "Decepticon") {
      damage += 8;
      note += " Decepticon takeover boost!";
    }

    if (attacker.faction === "Autobot") {
      damage -= 4;
      note += " Autobot signal weakened!";
    }
  }

  if (attacker.role.toLowerCase().includes("leader")) {
    damage += 4;
    note += " Leader bonus!";
  }

  if (attacker.role.toLowerCase().includes("combiner")) {
    damage += 10;
    note += " Combiner smash!";
  }

  return { damage: Math.max(1, damage), note };
}

async function startAIBattle() {
  const one = characters.find(c => c.id === $("fighterOne")?.value);
  const two = characters.find(c => c.id === $("fighterTwo")?.value);

  if (!one || !two || !$("battleArena") || !$("battleLog")) return;

  if (one.id === two.id) {
    $("battleArena").innerHTML = "";
    $("battleLog").innerHTML = "<h2>Choose two different fighters.</h2>";
    return;
  }

  let hp1 = 100 + Math.floor(one.endurance * 1.2);
  let hp2 = 100 + Math.floor(two.endurance * 1.2);

  const maxHp1 = hp1;
  const maxHp2 = hp2;

  $("battleLog").innerHTML = "<h2>Battle Started!</h2>";

  function renderBattle() {
    $("battleArena").innerHTML = `
      <div class="battle-fighter">
        <img src="${characterImage(one)}" onerror="this.onerror=null; this.src='${imageFallback(one.name)}';">
        <h2>${one.name}</h2>
        <p>HP: ${hp1} / ${maxHp1}</p>
        <div class="hp-bar"><div class="hp-fill" style="width:${(hp1 / maxHp1) * 100}%"></div></div>
        <p>Move: ${one.ability.name}</p>
      </div>

      <div class="vs">VS</div>

      <div class="battle-fighter">
        <img src="${characterImage(two)}" onerror="this.onerror=null; this.src='${imageFallback(two.name)}';">
        <h2>${two.name}</h2>
        <p>HP: ${hp2} / ${maxHp2}</p>
        <div class="hp-bar"><div class="hp-fill" style="width:${(hp2 / maxHp2) * 100}%"></div></div>
        <p>Move: ${two.ability.name}</p>
      </div>
    `;
  }

  renderBattle();

  let round = 1;

  while (hp1 > 0 && hp2 > 0 && round <= 12) {
    const first = one.speed >= two.speed ? one : two;
    const second = first.id === one.id ? two : one;

    $("battleLog").innerHTML += `<h3>Round ${round}</h3>`;

    const r1 = attack(first, second);
    if (r1.note.includes("used")) showSpecialMove(r1.note.toUpperCase());

    if (first.id === one.id) hp2 -= r1.damage;
    else hp1 -= r1.damage;

    hp1 = Math.max(0, hp1);
    hp2 = Math.max(0, hp2);

    $("battleLog").innerHTML += `<p>${first.name} attacked ${second.name} for ${r1.damage} damage. ${r1.note}</p>`;
    renderBattle();
    await sleep(700);

    if (hp1 <= 0 || hp2 <= 0) break;

    const r2 = attack(second, first);
    if (r2.note.includes("used")) showSpecialMove(r2.note.toUpperCase());

    if (second.id === one.id) hp2 -= r2.damage;
    else hp1 -= r2.damage;

    hp1 = Math.max(0, hp1);
    hp2 = Math.max(0, hp2);

    $("battleLog").innerHTML += `<p>${second.name} attacked ${first.name} for ${r2.damage} damage. ${r2.note}</p>`;
    renderBattle();
    await sleep(700);

    round++;
  }

  const winner = hp1 > hp2 ? one : hp2 > hp1 ? two : overall(one) >= overall(two) ? one : two;

  $("battleLog").innerHTML += `
    <hr>
    <h2>Winner: ${winner.name}</h2>
    <p>${winner.name} wins the battle!</p>
  `;
}

// =========================
// COMPARE / RANKINGS
// =========================

function compareCharacters() {
  const one = characters.find(c => c.id === $("compareOne")?.value);
  const two = characters.find(c => c.id === $("compareTwo")?.value);

  if (!one || !two || !$("compareResult")) return;

  $("compareResult").innerHTML = `
    <div class="compare-grid">
      ${makeCard(one)}
      ${makeCard(two)}
    </div>
  `;
}

function showRanking(type = "overall") {
  const box = $("rankingList");
  if (!box) return;

  const list = [...characters];

  if (type === "overall") list.sort((a, b) => overall(b) - overall(a));
  else list.sort((a, b) => b[type] - a[type]);

  if ($("rankingTitle")) $("rankingTitle").textContent = `${type.toUpperCase()} Ranking`;

  box.innerHTML = list.map((c, i) => `
    <div class="card">
      <h3>#${i + 1} ${c.name}</h3>
      <p>${c.faction}</p>
      <p>${type}: ${type === "overall" ? overall(c) : c[type]}</p>
      <p>Move: ${c.ability.name}</p>
    </div>
  `).join("");
}

// =========================
// LORE
// =========================

let loreIndex = 0;

function renderLore() {
  const box = $("loreBox");
  if (!box) return;

  const c = loreChapters[loreIndex];

  box.innerHTML = `
    <h2>${c.title}</h2>
    <p>${c.text}</p>
    <p>Chapter ${loreIndex + 1} / ${loreChapters.length}</p>
  `;

  if ($("loreProgress")) {
    $("loreProgress").style.width = `${((loreIndex + 1) / loreChapters.length) * 100}%`;
  }
}

function nextLore() {
  loreIndex = (loreIndex + 1) % loreChapters.length;
  renderLore();
}

function previousLore() {
  loreIndex = (loreIndex - 1 + loreChapters.length) % loreChapters.length;
  renderLore();
}

// =========================
// QUIZ
// =========================

let quizIndex = 0;
let quizScore = 0;

function renderQuiz() {
  if (!$("question")) return;

  const q = quizzes[quizIndex];

  $("question").textContent = q.q;

  if ($("quizNumber")) $("quizNumber").textContent = quizIndex + 1;
  if ($("quizScore")) $("quizScore").textContent = quizScore;
  if ($("quizDifficulty")) $("quizDifficulty").textContent = quizIndex < 2 ? "Easy" : "Medium";

  if ($("answers")) {
    $("answers").innerHTML = q.a.map(ans => `
      <button onclick='checkAnswer(${JSON.stringify(ans)})'>${ans}</button>
    `).join("");
  }
}

function checkAnswer(ans) {
  const q = quizzes[quizIndex];

  if (ans === q.correct) {
    quizScore++;
    if ($("quizFeedback")) $("quizFeedback").textContent = "Correct!";
  } else {
    if ($("quizFeedback")) $("quizFeedback").textContent = `Wrong. Correct answer: ${q.correct}`;
  }

  quizIndex = (quizIndex + 1) % quizzes.length;

  setTimeout(() => {
    if ($("quizFeedback")) $("quizFeedback").textContent = "";
    renderQuiz();
  }, 900);
}

// =========================
// FACTIONS
// =========================

function renderFactions() {
  const box = $("factionGrid");
  if (!box) return;

  const factions = ["Autobot", "Decepticon", "Other"];

  box.innerHTML = factions.map(f => {
    const list = characters.filter(c => c.faction === f);

    return `
      <div class="faction-card">
        <h2>${f}</h2>
        <p>Total members: ${list.length}</p>
        <div class="mini-list">
          ${list.map(c => `<a href="character.html?id=${c.id}">${c.name}</a>`).join("")}
        </div>
      </div>
    `;
  }).join("");
}

// =========================
// INIT
// =========================

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("takeover") === "on") {
    document.body.classList.add("takeover");
  }

  renderCards();
  renderCharacterPage();
  renderFavorites();
  renderCollection();
  setupBattle();
  setupCompare();
  showRanking("overall");
  renderLore();
  renderQuiz();
  renderFactions();
  updateSmallStats();

  $("search")?.addEventListener("input", renderCards);
  $("filter")?.addEventListener("change", renderCards);
  $("sort")?.addEventListener("change", renderCards);

  $("teamOneFaction")?.addEventListener("change", () => {
    fillSelect("fighterOne", $("teamOneFaction").value);
  });

  $("teamTwoFaction")?.addEventListener("change", () => {
    fillSelect("fighterTwo", $("teamTwoFaction").value);
  });
});

// =========================
// HTML ONCLICK FIX
// =========================

window.toggleTakeover = toggleTakeover;
window.playTransformPulse = playTransformPulse;
window.randomCharacter = randomCharacter;
window.toggleFav = toggleFav;
window.startAIBattle = startAIBattle;
window.compareCharacters = compareCharacters;
window.showRanking = showRanking;
window.nextLore = nextLore;
window.previousLore = previousLore;
window.checkAnswer = checkAnswer;