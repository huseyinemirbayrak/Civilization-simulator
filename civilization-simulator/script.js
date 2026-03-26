const UI_EN = {
  gameTitle: "CIVILIZATION",
  gameSubtitle: "A Chronicle of Decisions",
  turnLabel: "Turn",
  realmStatus: "REALM STATUS",
  chronicle: "CHRONICLE",
  chronicleEmpty: "Your decisions will be recorded here.",
  thresholds: "THRESHOLDS",
  winThreshold: "▲ Any stat ≥ 120 → Victory",
  loseThreshold: "▼ Any stat ≤ 0 → Defeat",
  restartBtn: "↺ Restart",
  victoryBadge: "VICTORY",
  defeatBadge: "DEFEAT",
  survivedTurns: "turns survived",
  beginAnew: "Begin Anew",
  stats: {
    population: "Population",
    economy:    "Economy",
    technology: "Technology",
    military:   "Military",
    happiness:  "Happiness",
  },
  winConditions: [
    { key: "technology", endingKey: "technology_win", title: "Space Age Civilization",  desc: "" },
    { key: "economy",    endingKey: "economy_win",    title: "Economic Superpower",      desc: "" },
    { key: "happiness",  endingKey: "happiness_win",  title: "Utopia Achieved",          desc: "" },
    { key: "military",   endingKey: "military_win",   title: "Unrivaled Empire",         desc: "" },
  ],
  loseConditions: [
    { key: "population", endingKey: "population_lose", title: "Civilization Collapse",  desc: "" },
    { key: "happiness",  endingKey: "happiness_lose",  title: "The Great Rebellion",    desc: "" },
    { key: "economy",    endingKey: "economy_lose",    title: "Economic Ruin",           desc: "" },
    { key: "military",   endingKey: "military_lose",   title: "Conquered",               desc: "" },
  ],
};

const INITIAL_STATE = {
  population: 50,
  economy:    50,
  technology: 30,
  military:   20,
  happiness:  60,
  turn: 1,
  history: [],
};

let state = JSON.parse(JSON.stringify(INITIAL_STATE));
let currentEvent = null;
let usedEventIds = new Set();
let gameOver = false;
let currentLang = "en";

// ─── SCENARIO STATE ───
let scenarioPending = null;
let inScenario = false;
let gameMode = "story"; // "story" | "endless"
let hardMode  = false;  // hides stat values and effect directions

let pendingConsequences = [];

let investmentQueue = [];

let rulershipTags = {};

const RULER_ARCHETYPES = {
  en: [
    { id: "iron_fist",     label: "The Iron Fist",       tags: ["ruthless","militarist"],       threshold: 5,  desc: "You chose order over compassion, strength over diplomacy. Your civilization feared you more than it loved you." },
    { id: "silent_deal",   label: "The Pragmatist",      tags: ["pragmatic","economy_first"],   threshold: 5,  desc: "Every decision was a transaction. Not cruel, not kind — efficient. History will call you effective." },
    { id: "peoples_ruler", label: "The People's Ruler",  tags: ["merciful","populist"],         threshold: 5,  desc: "You governed for the governed. Not always wisely. But always for them." },
    { id: "lawgiver",      label: "The Lawgiver",        tags: ["lawful","reformer"],            threshold: 5,  desc: "You believed in process, in institutions, in rules that outlast rulers. A rarer kind of ambition." },
    { id: "shadow_hand",   label: "The Shadow Hand",     tags: ["deceptive","strategic"],       threshold: 4,  desc: "You moved quietly, planned deeply, and revealed nothing before it was useful." },
    { id: "philosopher",   label: "The Philosopher King", tags: ["idealist","truth_seeker"],    threshold: 4,  desc: "You asked questions most rulers never considered. Not all of them had good answers." },
    { id: "merchant_mind", label: "The Merchant Mind",   tags: ["trade_focused","wealth_first"],threshold: 4,  desc: "Where others saw power, you saw leverage. Where others saw war, you saw a market disruption." },
    { id: "reluctant",     label: "The Reluctant Ruler", tags: ["cautious","delayed"],          threshold: 4,  desc: "You hesitated. Often wisely. Sometimes at too great a cost." },
    { id: "balancer",      label: "The Balancer",        tags: [],                               threshold: 0,  desc: "No single tendency defined you. You governed without a fixed star — adapting, compromising, enduring." },
  ],
  tr: [
    { id: "iron_fist",     label: "Demir Yumruk",        tags: ["ruthless","militarist"],       threshold: 5,  desc: "Merhamet yerine düzeni, diplomasi yerine gücü seçtin. Medeniyetin seni sevmekten çok korktu." },
    { id: "silent_deal",   label: "Pragmatist",           tags: ["pragmatic","economy_first"],  threshold: 5,  desc: "Her karar bir işlemdi. Zalim değil, nazik değil — verimli. Tarih seni etkili diyecek." },
    { id: "peoples_ruler", label: "Halkın Hükümdarı",    tags: ["merciful","populist"],         threshold: 5,  desc: "Yönetilenler için yönettin. Her zaman akıllıca değil. Ama her zaman onlar için." },
    { id: "lawgiver",      label: "Yasa Koyucu",          tags: ["lawful","reformer"],           threshold: 5,  desc: "Sürece, kurumlara, hükümdarları aşan kurallara inandın. Nadir bir tür hırs." },
    { id: "shadow_hand",   label: "Gölge El",             tags: ["deceptive","strategic"],      threshold: 4,  desc: "Sessizce hareket ettin, derin planladın, işe yarayana kadar hiçbir şeyi açıklamadın." },
    { id: "philosopher",   label: "Filozof Kral",         tags: ["idealist","truth_seeker"],    threshold: 4,  desc: "Çoğu hükümdarın hiç düşünmediği soruları sordun. Hepsinin iyi cevabı yoktu." },
    { id: "merchant_mind", label: "Tüccar Aklı",          tags: ["trade_focused","wealth_first"],threshold: 4, desc: "Başkaları güç gördüğünde sen kaldıraç gördün. Başkaları savaş gördüğünde sen piyasa bozulması." },
    { id: "reluctant",     label: "İsteksiz Hükümdar",   tags: ["cautious","delayed"],          threshold: 4,  desc: "Tereddüt ettin. Çoğu zaman bilgece. Bazen çok büyük bir bedelle." },
    { id: "balancer",      label: "Dengeci",              tags: [],                               threshold: 0,  desc: "Seni tanımlayan tek bir eğilim yoktu. Sabit bir yıldız olmadan yönetttin — uyum sağlayarak, uzlaşarak, dayanarak." },
  ]
};

const STATS = [
  { key: "population", icon: "👥", color: "#4ade80" },
  { key: "economy",    icon: "💰", color: "#facc15" },
  { key: "technology", icon: "⚙️",  color: "#60a5fa" },
  { key: "military",   icon: "⚔️",  color: "#f87171" },
  { key: "happiness",  icon: "😊", color: "#c084fc" },
];

const DISASTER_CHANCE = 0.075;

// ─── HELPERS ───
function ui() { return currentLang === "tr" ? UI_TR : UI_EN; }

function allEvents() {
  const inv = currentLang === "tr" ? INVESTMENT_EVENTS_TR : INVESTMENT_EVENTS;
  const chain = currentLang === "tr" ? CHAIN_EVENTS_TR : CHAIN_EVENTS;
  return currentLang === "tr"
    ? [...EVENTS_TR, ...RISKY_EVENTS_TR, ...inv, ...chain]
    : [...EVENTS, ...RISKY_EVENTS, ...inv, ...chain];
}

// ─── RULERSHIP PROFILE ───
function recordTag(tag) {
  if (!tag) return;
  rulershipTags[tag] = (rulershipTags[tag] || 0) + 1;
}

function computeRulerArchetype() {
  const archetypes = currentLang === "tr" ? RULER_ARCHETYPES.tr : RULER_ARCHETYPES.en;
  let best = null;
  let bestScore = -1;
  for (const a of archetypes) {
    if (a.threshold === 0) continue; 
    const score = a.tags.reduce((sum, t) => sum + (rulershipTags[t] || 0), 0);
    if (score >= a.threshold && score > bestScore) {
      bestScore = score;
      best = a;
    }
  }
  return best || archetypes.find(a => a.threshold === 0);
}

function disasterPool() {
  return currentLang === "tr" ? DISASTER_EVENTS_TR : DISASTER_EVENTS;
}

function consequencePool() {
  return currentLang === "tr" ? CONSEQUENCE_EVENTS_TR : CONSEQUENCE_EVENTS;
}

function clamp(val, min = 0, max = 150) {
  return Math.max(min, Math.min(max, val));
}


function queueInvestment(inv) {
  const entry = {
    type:       inv.type,
    stat:       inv.stat,
    amount:     inv.amount,
    label:      inv.label,
    fireOnTurn: inv.type === "passive" ? state.turn + (inv.turnsLater || 6) : null,
    used:       false,
  };
  investmentQueue.push(entry);
  updateInvestmentPanel();
}

function processPassiveInvestments() {
  const bonuses = {};
  const fired = [];
  investmentQueue.forEach(inv => {
    if (inv.used) return;
    if (inv.type === "passive" && inv.fireOnTurn <= state.turn) {
      inv.used = true;
      const before = state[inv.stat];
      state[inv.stat] = clamp(state[inv.stat] + inv.amount);
      const actual = state[inv.stat] - before;
      bonuses[inv.stat] = (bonuses[inv.stat] || 0) + actual;
      fired.push({ inv, actual });
    }
  });
  investmentQueue = investmentQueue.filter(i => !i.used);
  updateInvestmentPanel();

  if (fired.length > 0) {
    showPassivePopup(fired[0].inv, fired[0].actual);
  }

  return bonuses;
}

function checkAndFireShield(stat) {
  const shield = investmentQueue.find(i => !i.used && i.type === "shield" && i.stat === stat);
  if (!shield) return false;
  shield.used = true;
  state[stat] = clamp(shield.amount);
  investmentQueue = investmentQueue.filter(i => !i.used);
  updateInvestmentPanel();
  showShieldPopup(shield);
  return true; 
}

function showShieldPopup(shield) {
  showInvestmentOverlay("shield", shield);
}

function showPassivePopup(inv, actualAmount) {
  showInvestmentOverlay("passive", inv, actualAmount);
}

function showInvestmentOverlay(type, inv, actualAmount) {
  const L = currentLang;
  const statIcon = STATS.find(s => s.key === inv.stat)?.icon || "⚡";
  const statName = L === "tr" ? statNameTR(inv.stat) : inv.stat.charAt(0).toUpperCase() + inv.stat.slice(1);
  const amount   = actualAmount ?? inv.amount;

  const overlay  = document.getElementById("inv-overlay");
  const card     = document.getElementById("inv-overlay-card");
  const iconEl   = document.getElementById("inv-overlay-icon");
  const typeEl   = document.getElementById("inv-overlay-type");
  const labelEl  = document.getElementById("inv-overlay-label");
  const descEl   = document.getElementById("inv-overlay-desc");
  const effectEl = document.getElementById("inv-overlay-effect");
  const btnEl    = document.getElementById("inv-overlay-btn");

  card.className = `inv-overlay-card inv-type-${type}`;

  if (type === "shield") {
    const icon = inv.label.match(/^[\p{Emoji}]/u)?.[0] || "🛡";
    iconEl.textContent = icon;
    typeEl.textContent = L === "tr" ? "YATIRIM DEVREYİ GİRDİ" : "INVESTMENT ACTIVATED";
    labelEl.textContent = inv.label.replace(/^[\p{Emoji}]\s*/u, "");
    descEl.textContent = L === "tr"
      ? `${statName} kritik seviyeye düştü. Önceden kurduğun ${inv.label.replace(/^[\p{Emoji}]\s*/u,"")} tam bu an için hazırdı — ve devreye girdi.`
      : `${statName} reached a critical low. The ${inv.label.replace(/^[\p{Emoji}]\s*/u,"")} you established was built for exactly this moment — and it held.`;
    effectEl.textContent = `${statIcon} ${statName} +${amount}`;
    btnEl.textContent = L === "tr" ? "Devam Et" : "Continue";
  } else {
    const icon = inv.label.match(/^[\p{Emoji}]/u)?.[0] || "⏳";
    iconEl.textContent = icon;
    typeEl.textContent = L === "tr" ? "YATIRIM KARŞILIĞINI VERDİ" : "INVESTMENT PAYS OFF";
    labelEl.textContent = inv.label.replace(/^[\p{Emoji}]\s*/u, "");
    descEl.textContent = L === "tr"
      ? `Turlar önce kurduğun ${inv.label.replace(/^[\p{Emoji}]\s*/u,"")} meyvesini verdi. Sabır, anlık kazançların göremeyeceği sonuçlar doğurdu.`
      : `The ${inv.label.replace(/^[\p{Emoji}]\s*/u,"")} you established turns ago has matured. Patience yields what immediate gains cannot.`;
    effectEl.textContent = `${statIcon} ${statName} ${amount >= 0 ? "+" : ""}${amount}`;
    btnEl.textContent = L === "tr" ? "Devam Et" : "Continue";
  }

  overlay.classList.remove("hidden");

  const close = () => {
    overlay.classList.add("hidden");
    btnEl.removeEventListener("click", close);
  };
  btnEl.addEventListener("click", close);
}

function statNameTR(key) {
  const map = { population: "Nüfus", economy: "Ekonomi", technology: "Teknoloji", military: "Askeriye", happiness: "Mutluluk" };
  return map[key] || key;
}

function updateInvestmentPanel() {
  const panel = document.getElementById("investment-panel");
  if (!panel) return;
  const active = investmentQueue.filter(i => !i.used);
  if (active.length === 0) {
    panel.classList.add("hidden");
    return;
  }
  panel.classList.remove("hidden");
  const L = currentLang;
  const title = L === "tr" ? "YATIRIMLAR" : "INVESTMENTS";
  panel.innerHTML = `<div class="inv-panel-title">${title}</div>` +
    active.map(inv => {
      const statIcon = STATS.find(s => s.key === inv.stat)?.icon || "⚡";
      const detail = inv.type === "shield"
        ? (L === "tr" ? `${statIcon} 0'a düşünce devreye girer` : `${statIcon} activates if ${inv.stat} hits 0`)
        : (L === "tr" ? `${statIcon} Tur ${inv.fireOnTurn}'de gelir` : `${statIcon} arrives Turn ${inv.fireOnTurn}`);
      return `<div class="inv-item">
        <span class="inv-label">${inv.label}</span>
        <span class="inv-detail">${detail}</span>
      </div>`;
    }).join("");
}

function getNextEvent() {
  if (gameMode === "story") {
    const scenario = getScenarioForCurrentState();
    if (scenario) {
      gameFlags[`year${scenario.year}_done`] = true;
      scenarioPending = scenario;
      return { _isScenarioBridge: true, scenario };
    }
  }

  const due = pendingConsequences.filter(c => c.fireOnTurn <= state.turn);
  if (due.length > 0) {
    pendingConsequences = pendingConsequences.filter(c => c.fireOnTurn > state.turn);
    const con = due[0];

    if (con.fatalChance > 0) {
      if (Math.random() < con.fatalChance) {
        const fatalEvent = consequencePool().find(e => e.id === con.fatalEventId);
        if (fatalEvent) return fatalEvent;
      } else if (con.warningEventId) {
        const warningEvent = consequencePool().find(e => e.id === con.warningEventId);
        if (warningEvent) return warningEvent;
      }
    }

    const conEvent = consequencePool().find(e => e.id === con.eventId);
    if (conEvent) return conEvent;
  }

  if (Math.random() < DISASTER_CHANCE) {
    const pool = disasterPool();
    const usedDis = [...usedEventIds].filter(id => id.startsWith("dis"));
    const available = pool.filter(e => !usedDis.includes(e.id));
    const pick = available.length > 0
      ? available[Math.floor(Math.random() * available.length)]
      : pool[Math.floor(Math.random() * pool.length)];
    usedEventIds.add(pick.id);
    return pick;
  }

  const chainPool = currentLang === "tr" ? CHAIN_EVENTS_TR : CHAIN_EVENTS;
  const availableChains = chainPool.filter(e =>
    !usedEventIds.has(e.id) &&
    e.minTurn <= state.turn &&
    e.requires?.flag && gameFlags[e.requires.flag]
  );
  if (availableChains.length > 0 && Math.random() < 0.55) {
    const pick = availableChains[Math.floor(Math.random() * availableChains.length)];
    usedEventIds.add(pick.id);
    return pick;
  }

  const pool = allEvents().filter(e => !e.requires); 
  const available = pool.filter(e => !usedEventIds.has(e.id));
  if (available.length === 0) {
    usedEventIds.clear();
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const pick = available[Math.floor(Math.random() * available.length)];
  usedEventIds.add(pick.id);
  return pick;
}

function lateGameMultiplier() {
  const t = state.turn;
  if (t >= 25) return 1.6;
  if (t >= 15) return 1.3;
  return 1.0;
}

function applyEffect(effect) {
  const deltas = {};
  const mult = lateGameMultiplier();
  for (const key in effect) {
    if (key === "turn") continue;
    const raw = effect[key];
    const scaled = raw < 0
      ? Math.round(raw * mult)
      : Math.round(raw * (1 + (mult - 1) * 0.5));
    const before = state[key];
    state[key] = clamp(state[key] + scaled);
    deltas[key] = state[key] - before;
  }
  return deltas;
}

function checkEndConditions() {
  const u = ui();
  for (const cond of u.winConditions) {
    if (state[cond.key] >= 120) return { type: "win", ...cond };
  }
  for (const cond of u.loseConditions) {
    if (state[cond.key] <= 0) {
      const rescued = checkAndFireShield(cond.key);
      if (rescued) continue; 
      return { type: "lose", ...cond };
    }
  }
  return null;
}

function applyUIStrings() {
  const u = ui();
  const isEN = currentLang === "en";

  document.getElementById("game-title").textContent      = u.gameTitle;
  document.getElementById("game-subtitle").textContent   = u.gameSubtitle;
  document.getElementById("label-realm").textContent     = u.realmStatus;
  document.getElementById("label-chronicle").textContent = u.chronicle;
  document.getElementById("label-thresholds").textContent     = u.thresholds;
  document.getElementById("label-win-threshold").textContent  = u.winThreshold;
  document.getElementById("label-lose-threshold").textContent = u.loseThreshold;
  document.getElementById("restart-btn").textContent     = u.restartBtn;
  document.getElementById("end-restart-btn").textContent = u.beginAnew;
  document.getElementById("chronicle-empty").textContent = u.chronicleEmpty;

  STATS.forEach(s => {
    const el = document.getElementById(`label-${s.key}`);
    if (el) el.textContent = u.stats[s.key];
  });

  const turnEl = document.getElementById("turn-counter");
  if (turnEl) {
    const t = state.turn;
    const L = currentLang;
    let badge = "";
    if (t >= 25) {
      const lbl = L === "tr" ? "KRİZ" : "CRISIS";
      badge = `<span class="late-game-badge pressure-2">${lbl}</span>`;
    } else if (t >= 15) {
      const lbl = L === "tr" ? "GERGİNLİK" : "TENSION";
      badge = `<span class="late-game-badge pressure-1">${lbl}</span>`;
    }
    turnEl.innerHTML = `${u.turnLabel} ${t}${badge}`;
  }
  document.getElementById("lang-switch-btn").textContent = isEN ? "🌐 TR" : "🌐 EN";

  const endBadge = document.getElementById("end-badge");
  if (endBadge) {
    const isWin = endBadge.classList.contains("win");
    endBadge.textContent = isWin ? u.victoryBadge : u.defeatBadge;
  }

  const endTurns = document.getElementById("end-turns");
  if (endTurns && endTurns.dataset.turns) {
    endTurns.textContent = `${endTurns.dataset.turns} ${u.survivedTurns}`;
  }
}

function renderStats(deltas = {}) {
  const u = ui();
  STATS.forEach(s => {
    const val   = state[s.key];
    const el    = document.getElementById(`stat-${s.key}`);
    const bar   = document.getElementById(`bar-${s.key}`);
    const delta = deltas[s.key];
    const badge = document.getElementById(`delta-${s.key}`);

    if (el) {
      el.textContent = val;
      if (delta !== undefined && delta !== 0) {
        el.classList.remove("flash-pos", "flash-neg");
        void el.offsetWidth;
        el.classList.add(delta > 0 ? "flash-pos" : "flash-neg");
      }
    }
    if (bar) {
      bar.style.width = `${Math.min(val, 100)}%`;
      bar.style.backgroundColor = "rgba(200,151,42,0.5)";
      bar.style.opacity = "1";
    }
    if (badge) {
      if (delta !== undefined && delta !== 0) {
        badge.textContent = delta > 0 ? `+${delta}` : delta;
        badge.className = `delta-badge ${delta > 0 ? "pos" : "neg"}`;
        badge.style.opacity = "1";
        setTimeout(() => { badge.style.opacity = "0"; }, 1800);
      } else {
        badge.textContent = "";
        badge.style.opacity = "0";
      }
    }
  });
  if (activeCharacter) updateYearBadge();
}

function renderEvent(event) {
  if (event && event._isScenarioBridge) {
    setTimeout(() => showScenarioOverlay(event.scenario), 400);
    return;
  }

  const box  = document.getElementById("event-box");
  const cat  = document.getElementById("event-category");
  const text = document.getElementById("event-text");
  const btns = document.getElementById("choice-buttons");

  // Colour-code the event card:
  // red   → event has at least one choice with a fatal consequence
  // blue  → event has delayed consequence or investment (no fatal chance)
  // gold  → standard / disaster / consequence event
  const hasFatal   = event.choices?.some(c => c.consequence?.fatalChance > 0);
  const hasDelayed = !hasFatal && event.choices?.some(c => c.consequence || c.investment);
  const isDanger   = event.id?.startsWith("dis") || event.id?.startsWith("con");

  box.classList.remove("event-standard", "event-delayed", "event-fatal", "event-danger", "event-chain");
  const isChain = event.id?.startsWith("chain_");
  if (isChain)          box.classList.add("event-chain");
  else if (hasFatal)    box.classList.add("event-fatal");
  else if (hasDelayed)  box.classList.add("event-delayed");
  else if (isDanger)    box.classList.add("event-danger");
  else                  box.classList.add("event-standard");

  // Prepend chain event memory note
  const chainNote = document.getElementById("chain-note");
  if (chainNote) chainNote.remove();
  if (isChain) {
    const L = currentLang;
    const noteText = L === "tr"
      ? "Bu olay geçmiş bir kararının yankısı olarak ortaya çıktı."
      : "This event echoes a decision you made earlier.";
    const note = document.createElement("div");
    note.id = "chain-note";
    note.className = "chain-note";
    note.textContent = noteText;
    text.insertAdjacentElement("beforebegin", note);
  }

  cat.textContent  = `— ${(event.category || "event").toUpperCase()} —`;
  text.textContent = event.text;
  btns.innerHTML   = "";

  // ─── Instant game-over events (no choices) ───
  if (event.isGameOver) {
    box.classList.remove("hidden");
    box.classList.add("fade-in");
    setTimeout(() => {
      box.classList.remove("fade-in");
      showEndScreen(event.gameOverResult);
    }, 2200);
    return;
  }

  event.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `
      <span class="choice-label">${choice.text}</span>
      <span class="choice-effects">${formatEffects(choice.effect)}</span>
    `;
    btn.addEventListener("click", () => makeChoice(choice, event));
    btns.appendChild(btn);
  });

  box.classList.remove("hidden");
  box.classList.add("fade-in");
  setTimeout(() => box.classList.remove("fade-in"), 500);
}

function formatEffects(effect) {
  return Object.entries(effect)
    .filter(([k, v]) => v !== 0)
    .map(([k, v]) => {
      const icon = STATS.find(s => s.key === k)?.icon || "";
      if (hardMode) {
        // Hard mode: only show icon, no direction or magnitude
        return `<span class="eff-hard">${icon}</span>`;
      }
      const abs   = Math.abs(v);
      const mag   = abs >= 10 ? "▲▲▲" : abs >= 5 ? "▲▲" : "▲";
      const cls   = v > 0 ? "eff-pos" : "eff-neg";
      const arrow = v > 0 ? mag : mag.replace(/▲/g, "▼");
      return `<span class="${cls}">${icon}${arrow}</span>`;
    }).join(" ");
}

function addToHistory(event, choiceText) {
  state.history.unshift({ turn: state.turn - 1, choice: choiceText });
  if (state.history.length > 8) state.history.pop();

  const list = document.getElementById("history-list");
  if (!list) return;
  const u = ui();
  list.innerHTML = state.history.map(h => `
    <div class="history-item">
      <span class="history-turn">${u.turnLabel.charAt(0)}${h.turn}</span>
      <span class="history-text">${h.choice}</span>
    </div>
  `).join("");
}

function showFlavorText(text) {
  const el = document.getElementById("flavor-text");
  if (!el || !text) return;
  el.textContent = `"${text}"`;
  el.style.opacity = "1";
  el.classList.remove("fade-out");
  el.classList.add("fade-in");
  setTimeout(() => {
    el.classList.remove("fade-in");
    el.classList.add("fade-out");
  }, 2500);
}

// ─── GAME LOGIC ───
function makeChoice(choice, event) {
  if (gameOver) return;
  document.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);

  if (event.isGameOver) {
    showEndScreen(event.gameOverResult);
    return;
  }

  const deltas = applyEffect(choice.effect);
  state.turn++;

  if (choice.tag) {
    recordTag(choice.tag);
  } else {
    const ev = currentEvent;
    const cat = ev?.category || "";
    const eff = choice.effect || {};
    const posHappy  = (eff.happiness || 0) > 0;
    const negHappy  = (eff.happiness || 0) < -6;
    const posMil    = (eff.military  || 0) > 0;
    const posEco    = (eff.economy   || 0) > 0;
    const posTech   = (eff.technology|| 0) > 0;
    const negMil    = (eff.military  || 0) < -4;

    if (cat === "morality" || cat === "ahlak") {
      if (posHappy && !negMil)   recordTag("merciful");
      else if (negHappy && posMil) recordTag("ruthless");
      else if (posTech)          recordTag("truth_seeker");
      else                       recordTag("pragmatic");
    } else if (cat === "military" || cat === "askeriye") {
      if (posMil && negHappy)    recordTag("militarist");
      else if (negMil && posHappy) recordTag("peaceful");
      else if (posMil)           recordTag("militarist");
    } else if (cat === "economy" || cat === "ekonomi" || cat === "trade" || cat === "ticaret") {
      if (posEco)                recordTag("economy_first");
      if (posEco && !posHappy)   recordTag("wealth_first");
    } else if (cat === "espionage" || cat === "casusluk" || cat === "intrigue" || cat === "entrika") {
      recordTag("deceptive");
      if (posTech)               recordTag("strategic");
    } else if (cat === "diplomacy" || cat === "diplomasi" || cat === "foreign affairs" || cat === "dış ilişkiler") {
      if (posHappy && !negMil)   recordTag("peaceful");
      else                       recordTag("strategic");
    } else if (cat === "philosophy" || cat === "felsefe" || cat === "science" || cat === "bilim") {
      recordTag("idealist");
      if (posTech)               recordTag("truth_seeker");
    } else if (cat === "politics" || cat === "siyaset" || cat === "justice" || cat === "adalet") {
      if (posTech && posHappy)   recordTag("reformer");
      else if (posMil && negHappy) recordTag("ruthless");
      else if (posTech)          recordTag("lawful");
    }
   const txt = (choice.text || "").toLowerCase();
    if (txt.includes("delay") || txt.includes("ertele") || txt.includes("investigate") || txt.includes("soruştur") || txt.includes("nothing") || txt.includes("wait") || txt.includes("bekle")) {
      recordTag("cautious");
    }
  }

  if (choice.flag) gameFlags[choice.flag] = true;

  if (choice.investment) {
    queueInvestment(choice.investment);
  }

  const invBonuses = processPassiveInvestments();
  for (const [k, v] of Object.entries(invBonuses)) {
    deltas[k] = (deltas[k] || 0) + v;
  }

  if (choice.consequence) {
    const c = choice.consequence;
    pendingConsequences.push({
      eventId:       c.eventId,
      fireOnTurn:    state.turn + c.turnsLater,
      fatalChance:   c.fatalChance || 0,
      fatalEventId:  c.fatalEventId || null,
      warningEventId: c.warningEventId || null,
    });
  }

  renderStats(deltas);
  addToHistory(event, choice.text);

  const end = checkEndConditions();

  const choiceIdx = event.choices.indexOf(choice);
  const sceneKey = `${event.id}_${choiceIdx}`;
  const miniScene = CHOICE_SCENES[sceneKey];

  if (miniScene) {
    const lines = currentLang === "tr" ? miniScene.tr : miniScene.en;
    showMiniScene(lines, () => {
      if (end) { showEndScreen(end); return; }
      currentEvent = getNextEvent();
      if (currentEvent.isGameOver) {
        renderEvent(currentEvent);
        setTimeout(() => showEndScreen(currentEvent.gameOverResult), 800);
        return;
      }
      renderEvent(currentEvent);
    });
  } else {
    showFlavorText(choice.flavor);
    if (end) {
      setTimeout(() => showEndScreen(end), 1200);
      return;
    }
    setTimeout(() => {
      currentEvent = getNextEvent();
      if (currentEvent.isGameOver) {
        renderEvent(currentEvent);
        setTimeout(() => showEndScreen(currentEvent.gameOverResult), 800);
        return;
      }
      renderEvent(currentEvent);
    }, 1400);
  }
}

function showMiniScene(lines, onContinue) {
  const overlay  = document.getElementById("mini-scene-overlay");
  const textEl   = document.getElementById("mini-scene-text");
  const continueBtn = document.getElementById("mini-scene-continue");
  const u = ui();

  continueBtn.textContent = currentLang === "tr" ? "▶ Devam" : "▶ Continue";
  textEl.innerHTML = "";
  continueBtn.classList.remove("visible");

  overlay.classList.remove("hidden");
  requestAnimationFrame(() => {
    overlay.classList.add("active");
  });

  const paras = lines.map(line => {
    const p = document.createElement("p");
    p.textContent = line;
    textEl.appendChild(p);
    return p;
  });

  let i = 0;
  function revealNext() {
    if (i < paras.length) {
      paras[i].classList.add("visible");
      i++;
      setTimeout(revealNext, 600);
    } else {
      setTimeout(() => continueBtn.classList.add("visible"), 300);
    }
  }
  setTimeout(revealNext, 200);

  function handleContinue() {
    continueBtn.removeEventListener("click", handleContinue);
    overlay.classList.remove("active");
    setTimeout(() => {
      overlay.classList.add("hidden");
      textEl.innerHTML = "";
      continueBtn.classList.remove("visible");
      onContinue();
    }, 500);
  }
  continueBtn.addEventListener("click", handleContinue);
}

// ─── SCENARIO IN-BOX RENDER ───
// Scenarios appear inside the event-box with a distinctive border/color,
// not as a separate overlay — they feel like special events.
function showScenarioOverlay(scenario) {
  inScenario = true;
  const L = currentLang;
  const char = activeCharacter;
  const charColor = char ? char.color : "#b8965a";
  const opening = scenario.opening[L] || scenario.opening.en;

  const box  = document.getElementById("event-box");
  const cat  = document.getElementById("event-category");
  const text = document.getElementById("event-text");
  const btns = document.getElementById("choice-buttons");

  // Apply scenario visual treatment
  box.classList.remove("event-danger");
  box.classList.add("event-scenario");
  box.style.setProperty("--scenario-color", charColor);

  // Category line
  cat.innerHTML = `<span class="scenario-cat-icon">${char ? char.icon : "⚜"}</span> ${scenario.category[L] || scenario.category.en}`;
  cat.style.color = charColor;

  // Opening text: join all lines as paragraphs
  text.innerHTML = opening.map(line => `<span class="scenario-opening-line">${line}</span>`).join("<br>");

  // Choices — filter by condition, reveal after brief delay
  btns.innerHTML = "";
  setTimeout(() => {
    const validChoices = scenario.choices.filter(c => flagsMatch(c.condition));
    validChoices.forEach(choice => {
      const btn = document.createElement("button");
      btn.className = "choice-btn choice-btn-scenario";
      btn.style.setProperty("--scenario-color", charColor);
      btn.innerHTML = `
        <span class="choice-label">${choice.text[L] || choice.text.en}</span>
        <span class="choice-subtext">${choice.subtext[L] || choice.subtext.en}</span>
        <span class="choice-effects">${formatEffects(choice.effect)}</span>
      `;
      btn.addEventListener("click", () => makeScenarioChoice(choice, scenario));
      btns.appendChild(btn);
    });
  }, 200);

  box.classList.remove("hidden");
  box.classList.add("fade-in");
}

function makeScenarioChoice(choice, scenario) {
  const L = currentLang;
  const char = activeCharacter;
  const charColor = char ? char.color : "#b8965a";

  document.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);

  // Apply effects + flags
  const deltas = applyEffect(choice.effect);
  state.turn++;
  renderStats(deltas);
  addToHistory(scenario, choice.text[L] || choice.text.en);

  if (choice.flags) {
    for (const [k, v] of Object.entries(choice.flags)) setFlag(k, v);
  }

  const scene = choice.scene ? (choice.scene[L] || choice.scene.en) : [];
  const btns = document.getElementById("choice-buttons");
  btns.innerHTML = "";

  if (scene.length > 0) {
    const sceneWrap = document.createElement("div");
    sceneWrap.className = "scenario-scene-wrap";
    scene.forEach(line => {
      const p = document.createElement("p");
      p.className = "scenario-scene-line";
      p.textContent = line;
      sceneWrap.appendChild(p);
    });

    const contBtn = document.createElement("button");
    contBtn.className = "choice-btn scenario-continue";
    contBtn.style.setProperty("--scenario-color", charColor);
    contBtn.textContent = L === "tr" ? "▶ Devam" : "▶ Continue";
    contBtn.style.opacity = "0";

    btns.appendChild(sceneWrap);
    btns.appendChild(contBtn);

    const ps = sceneWrap.querySelectorAll(".scenario-scene-line");
    let i = 0;
    function revealNext() {
      if (i < ps.length) { ps[i].classList.add("visible"); i++; setTimeout(revealNext, 600); }
      else { setTimeout(() => { contBtn.style.opacity = "1"; contBtn.style.transition = "opacity 0.4s"; }, 300); }
    }
    setTimeout(revealNext, 200);

    contBtn.addEventListener("click", () => finishScenario(), { once: true });
  } else {
    finishScenario();
  }
}

function finishScenario() {
  const box = document.getElementById("event-box");
  box.classList.remove("event-scenario");
  box.style.removeProperty("--scenario-color");
  document.getElementById("event-category").style.color = "";
  inScenario = false;

  const end = checkEndConditions();
  if (end) { showEndScreen(end); return; }
  setTimeout(() => {
    currentEvent = getNextEvent();
    renderEvent(currentEvent);
  }, 300);
}

function showCharacterScreen() {
  const langStep = document.getElementById("lang-step");
  langStep.style.opacity = "0";
  langStep.style.transition = "opacity 0.35s ease";
  setTimeout(() => {
    langStep.classList.add("hidden");
    showModeStep();
  }, 380);
}

function showModeStep() {
  const L = currentLang;
  const modeStep = document.getElementById("mode-step");

  document.getElementById("mode-step-title").textContent    = L === "tr" ? "MOD SEÇ"              : "SELECT MODE";
  document.getElementById("mode-step-subtitle").textContent = L === "tr" ? "Nasıl oynamak istersin?" : "How do you want to play?";
  document.getElementById("mode-name-story").textContent   = L === "tr" ? "Hikaye Modu"   : "Story Mode";
  document.getElementById("mode-desc-story").textContent   = L === "tr"
    ? "Bir karakter seç. Yıl 5, 10, 15, 20 ve 25'te dönüm noktası kararları ver. Kararların hatırlanır."
    : "Choose a character. Face milestone decisions at Years 5, 10, 15, 20 and 25. Your choices are remembered.";
  document.getElementById("mode-btn-story").textContent    = L === "tr" ? "Hikayeyi Başlat"  : "Begin Story";
  document.getElementById("mode-name-endless").textContent = L === "tr" ? "Sonsuz Mod" : "Endless Mode";
  document.getElementById("mode-desc-endless").textContent = L === "tr"
    ? "Karakter yok. Hikaye yok. Sadece sen ve bitmeyen bir karar akışı — medeniyetin yaşadığı sürece."
    : "No character. No arc. Just you and an unbroken stream of decisions — as long as your civilization survives.";
  document.getElementById("mode-btn-endless").textContent  = L === "tr" ? "Sonsuz Başlat" : "Begin Endless";

  document.getElementById("mode-name-hard").textContent = L === "tr" ? "Zor Mod" : "Hard Mode";
  document.getElementById("mode-desc-hard").textContent = L === "tr"
    ? "Hangi statların etkileneceğini görürsün — ne kadar ya da hangi yönde değil. Sayı yok. Bar yok. Sadece sonuçlar."
    : "You see only which stats are affected — not how much, or in which direction. No numbers. No bars. Just consequences.";
  document.getElementById("mode-btn-hard").textContent = L === "tr" ? "Zoru Başlat" : "Begin Hard";

  modeStep.classList.remove("hidden");
  modeStep.style.opacity = "0";
  modeStep.style.transition = "opacity 0.4s ease";
  requestAnimationFrame(() => requestAnimationFrame(() => { modeStep.style.opacity = "1"; }));

  // Wire buttons (replace to avoid duplicate listeners)
  const btnStory   = document.getElementById("mode-btn-story");
  const btnEndless = document.getElementById("mode-btn-endless");
  const btnHard    = document.getElementById("mode-btn-hard");
  btnStory.replaceWith(btnStory.cloneNode(true));
  btnEndless.replaceWith(btnEndless.cloneNode(true));
  btnHard.replaceWith(btnHard.cloneNode(true));

  document.getElementById("mode-btn-story").addEventListener("click", () => {
    gameMode = "story"; hardMode = false;
    updateModeBadge();
    fadeOutStep("mode-step", showCharStep);
  });

  document.getElementById("mode-btn-endless").addEventListener("click", () => {
    gameMode = "endless"; hardMode = false;
    updateModeBadge();
    fadeOutStep("mode-step", () => {
      activeCharacter = null;
      startMainGame();
    });
  });

  document.getElementById("mode-btn-hard").addEventListener("click", () => {
    gameMode = "endless"; hardMode = true;
    updateModeBadge();
    fadeOutStep("mode-step", () => {
      activeCharacter = null;
      startMainGame();
    });
  });
}

function showCharStep() {
  buildCharacterStep();
  const charStep = document.getElementById("char-step");
  charStep.classList.remove("hidden");
  charStep.style.opacity = "0";
  charStep.style.transition = "opacity 0.4s ease";
  requestAnimationFrame(() => requestAnimationFrame(() => { charStep.style.opacity = "1"; }));
}

function fadeOutStep(id, callback) {
  const el = document.getElementById(id);
  el.style.opacity = "0";
  el.style.transition = "opacity 0.35s ease";
  setTimeout(() => { el.classList.add("hidden"); callback(); }, 380);
}

function updateModeBadge() {
  const L = currentLang;
  const badge = document.getElementById("mode-badge");
  if (hardMode) {
    badge.textContent = L === "tr" ? "☠ Zor" : "☠ Hard";
    badge.className = "mode-badge mode-badge-hard";
  } else if (gameMode === "endless") {
    badge.textContent = L === "tr" ? "∞ Sonsuz" : "∞ Endless";
    badge.className = "mode-badge mode-badge-endless";
  } else {
    badge.textContent = L === "tr" ? "📜 Hikaye" : "📜 Story";
    badge.className = "mode-badge mode-badge-story";
  }
}

function buildCharacterStep() {
  const L = currentLang;
  document.getElementById("char-step-title").textContent   = L === "tr" ? "YOLUNU SEÇ"                     : "CHOOSE YOUR PATH";
  document.getElementById("char-step-subtitle").textContent = L === "tr" ? "Aethon şehrinde kim olacaksın?" : "Who will you be in the city of Aethon?";

  const container = document.getElementById("char-cards");
  container.innerHTML = "";

  Object.values(CHARACTERS).forEach(char => {
    const card = document.createElement("div");
    card.className = "char-card";
    card.style.setProperty("--char-color", char.color);

    const bonusLines = Object.entries(char.bonus)
      .map(([k, v]) => `<span class="${v > 0 ? "bonus-pos" : "bonus-neg"}">${k.charAt(0).toUpperCase() + k.slice(1)} ${v > 0 ? "+" : ""}${v}</span>`)
      .join(" ");

    card.innerHTML = `
      <div class="char-card-icon">${char.icon}</div>
      <div class="char-card-name">${char.name[L] || char.name.en}</div>
      <div class="char-card-title">${char.title[L] || char.title.en}</div>
      <div class="char-card-tagline">${char.tagline[L] || char.tagline.en}</div>
      <div class="char-card-bonus">${bonusLines}</div>
      <button class="char-card-btn">${L === "tr" ? "Bu Yolu Seç" : "Choose This Path"}</button>
    `;

    card.querySelector(".char-card-btn").addEventListener("click", () => {
      applyCharacterBonus(char.id);
      updateCharBadge();
      startMainGame();
    });

    container.appendChild(card);
  });
}

function updateCharBadge() {
  if (!activeCharacter) return;
  const badge = document.getElementById("char-badge");
  badge.textContent = `${activeCharacter.icon} ${activeCharacter.name[currentLang] || activeCharacter.name.en}`;
  badge.style.borderColor = activeCharacter.color;
  badge.style.color = activeCharacter.color;
  badge.classList.remove("hidden");

  document.getElementById("year-badge").classList.remove("hidden");
  updateYearBadge();
}

function updateYearBadge() {
  const badge = document.getElementById("year-badge");
  const y = getYear();
  badge.textContent = currentLang === "tr" ? `Yıl ${y}` : `Year ${y}`;
}

function startMainGame() {
  document.getElementById("lang-screen").classList.add("hidden");

  const app = document.getElementById("app");
  app.classList.remove("hidden");
  app.style.opacity = "0";
  app.style.transition = "opacity 0.5s ease";
  requestAnimationFrame(() => requestAnimationFrame(() => { app.style.opacity = "1"; }));

  updateModeBadge();
  applyUIStrings();
  renderStats();
  currentEvent = getNextEvent();
  renderEvent(currentEvent);
}

function showEndScreen(result) {
  gameOver = true;
  document.getElementById("event-box").classList.add("hidden");

  const u = ui();
  const overlay  = document.getElementById("end-overlay");
  const sceneEl  = document.getElementById("end-scene");
  const divider  = document.getElementById("end-divider");
  const bottom   = document.getElementById("end-bottom");
  const badgeEl  = document.getElementById("end-badge");
  const titleEl  = document.getElementById("end-title");
  const turnsEl  = document.getElementById("end-turns");

  const endingKey = result.endingKey || (result.type === "lose"
    ? `${result.key}_lose`
    : `${result.key}_win`);

  const ending = ENDING_SCENES[endingKey] || ENDING_SCENES[result.type === "win" ? "economy_win" : "happiness_lose"];
  const lang   = currentLang === "tr" ? ending.tr : ending.en;

  badgeEl.textContent = result.type === "win" ? u.victoryBadge : u.defeatBadge;
  badgeEl.className   = `end-badge ${result.type}`;
  titleEl.textContent = lang.title;

  const survived = state.turn - 1;
  turnsEl.dataset.turns = survived;
  turnsEl.textContent   = `${survived} ${u.survivedTurns}`;
  document.getElementById("end-restart-btn").textContent = u.beginAnew;

  const card = document.getElementById("end-card");
  const existingIll = card.querySelector(".end-illustration");
  if (existingIll) existingIll.remove();

  const illKey = endingKey === "assassinated" ? "assassinated"
    : endingKey === "population_lose" ? "population_lose"
    : endingKey;

  const illHTML = ENDING_ILLUSTRATIONS[illKey] || ENDING_ILLUSTRATIONS["happiness_lose"];
  card.insertAdjacentHTML("afterbegin", illHTML);

  overlay.classList.remove("hidden");
  overlay.className = `end-overlay ${ending.tone}`;

  setTimeout(() => {
    sceneEl.classList.add("visible");
    divider.classList.add("revealed");
    setTimeout(() => {
      bottom.classList.add("revealed");
      setTimeout(() => injectRulerProfile(bottom), 600);
    }, 400);
    typewriterScene(lang.scene, sceneEl, () => {});
  }, 400);
}

function injectRulerProfile(container) {
  const archetype = computeRulerArchetype();
  if (!archetype) return;
  const L = currentLang;
  const turnCount = state.turn - 1;

  const tagEntries = Object.entries(rulershipTags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const tagLabels = {
    ruthless:      { en: "Ruthless",      tr: "Acımasız" },
    militarist:    { en: "Militarist",    tr: "Militarist" },
    pragmatic:     { en: "Pragmatic",     tr: "Pragmatik" },
    economy_first: { en: "Economy-first", tr: "Ekonomi Önce" },
    merciful:      { en: "Merciful",      tr: "Merhametli" },
    populist:      { en: "Populist",      tr: "Halkçı" },
    lawful:        { en: "Lawful",        tr: "Yasacı" },
    reformer:      { en: "Reformist",     tr: "Reformcu" },
    deceptive:     { en: "Cunning",       tr: "Kurnaz" },
    strategic:     { en: "Strategic",     tr: "Stratejik" },
    idealist:      { en: "Idealist",      tr: "İdealist" },
    truth_seeker:  { en: "Truth-seeker",  tr: "Hakikat Arayan" },
    trade_focused: { en: "Trade-focused", tr: "Ticarete Odaklı" },
    wealth_first:  { en: "Wealth-first",  tr: "Servet Önce" },
    cautious:      { en: "Cautious",      tr: "Temkinli" },
    peaceful:      { en: "Peaceful",      tr: "Barışçıl" },
  };

  const tagsHTML = tagEntries.map(([tag, count]) => {
    const label = (tagLabels[tag]?.[L]) || tag;
    return `<span class="ruler-tag">${label} ×${count}</span>`;
  }).join("");

  const profileLabel  = L === "tr" ? "HÜKÜMDAR PROFİLİ" : "RULER PROFILE";
  const afterLabel    = L === "tr" ? `${turnCount} tur sonra` : `after ${turnCount} turns`;

  const html = `
    <div class="ruler-profile" id="ruler-profile">
      <div class="ruler-profile-label">${profileLabel}</div>
      <div class="ruler-archetype-name">${archetype.label}</div>
      <div class="ruler-archetype-desc">${archetype.desc}</div>
      <div class="ruler-tags">${tagsHTML}</div>
      <div class="ruler-turns">${afterLabel}</div>
    </div>`;

  container.insertAdjacentHTML("beforeend", html);
  requestAnimationFrame(() => {
    setTimeout(() => {
      const el = document.getElementById("ruler-profile");
      if (el) el.classList.add("visible");
    }, 200);
  });
}

function typewriterScene(lines, container, onDone) {
  container.innerHTML = "";
  let lineIndex  = 0;
  let charIndex  = 0;
  let currentEl  = null;
  let cursor     = null;
  const CHAR_DELAY = 28;
  const LINE_PAUSE = 480;

  function nextLine() {
    if (lineIndex >= lines.length) {
      if (cursor) cursor.remove();
      setTimeout(onDone, 600);
      return;
    }

    currentEl = document.createElement("p");
    currentEl.style.cssText = "margin: 0 0 0.7em; opacity:0; transition: opacity 0.3s;";
    container.appendChild(currentEl);
    requestAnimationFrame(() => { currentEl.style.opacity = "1"; });

    if (cursor) cursor.remove();
    cursor = document.createElement("span");
    cursor.className = "tw-cursor";
    currentEl.appendChild(cursor);

    charIndex = 0;
    typeChar();
  }

  function typeChar() {
    const line = lines[lineIndex];
    if (charIndex < line.length) {
      // Insert char before cursor
      cursor.insertAdjacentText("beforebegin", line[charIndex]);
      charIndex++;
      setTimeout(typeChar, CHAR_DELAY);
    } else {
      // Line done
      lineIndex++;
      setTimeout(nextLine, LINE_PAUSE);
    }
  }

  nextLine();
}

function restartGame() {
  state = JSON.parse(JSON.stringify(INITIAL_STATE));
  usedEventIds.clear();
  pendingConsequences = [];
  gameOver = false;
  gameFlags = {};
  rulershipTags = {};
  activeCharacter = null;
  hardMode = false;
  scenarioPending = null;
  inScenario = false;
  gameMode = "story";
  investmentQueue = [];

  const overlay = document.getElementById("end-overlay");
  overlay.className = "end-overlay hidden";
  document.getElementById("end-scene").innerHTML  = "";
  document.getElementById("end-scene").classList.remove("visible");
  document.getElementById("end-divider").classList.remove("revealed");
  document.getElementById("end-bottom").classList.remove("revealed");
  const card = document.getElementById("end-card");
  const ill = card.querySelector(".end-illustration");
  if (ill) ill.remove();

  document.getElementById("mode-badge").className = "mode-badge hidden";
  document.getElementById("char-badge").classList.add("hidden");
  document.getElementById("year-badge").classList.add("hidden");

  document.getElementById("history-list").innerHTML =
    `<div class="history-empty" id="chronicle-empty">${ui().chronicleEmpty}</div>`;
  document.getElementById("flavor-text").textContent = "";
  document.getElementById("event-box").classList.remove("event-danger", "event-scenario", "hidden");
  document.getElementById("event-box").style.removeProperty("--scenario-color");
  document.getElementById("event-category").style.color = "";

  // Return to lang screen step 1
  document.getElementById("app").classList.add("hidden");
  document.getElementById("mode-step").classList.add("hidden");
  document.getElementById("char-step").classList.add("hidden");
  const langScreen = document.getElementById("lang-screen");
  langScreen.classList.remove("hidden");
  langScreen.style.opacity = "1";
  const langStep = document.getElementById("lang-step");
  langStep.classList.remove("hidden");
  langStep.style.opacity = "1";
}

// ─── LANGUAGE SWITCH ───
function switchLanguage() {
  currentLang = currentLang === "en" ? "tr" : "en";
  usedEventIds.clear();
  applyUIStrings();
  renderStats();

  const list = document.getElementById("history-list");
  const u = ui();
  list.innerHTML = state.history.length === 0
    ? `<div class="history-empty" id="chronicle-empty">${u.chronicleEmpty}</div>`
    : state.history.map(h => `
        <div class="history-item">
          <span class="history-turn">${u.turnLabel.charAt(0)}${h.turn}</span>
          <span class="history-text">${h.choice}</span>
        </div>`).join("");

  if (currentEvent) {
    const pool = allEvents();
    const matched = pool.find(e => e.id === currentEvent.id)
      || disasterPool().find(e => e.id === currentEvent.id)
      || consequencePool().find(e => e.id === currentEvent.id);
    currentEvent = matched || getNextEvent();
    renderEvent(currentEvent);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-en").addEventListener("click", () => { currentLang = "en"; showCharacterScreen(); });
  document.getElementById("btn-tr").addEventListener("click", () => { currentLang = "tr"; showCharacterScreen(); });
  document.getElementById("restart-btn").addEventListener("click", restartGame);
  document.getElementById("end-restart-btn").addEventListener("click", restartGame);
  document.getElementById("lang-switch-btn").addEventListener("click", switchLanguage);
});

function startGame() {
  const langScreen = document.getElementById("lang-screen");
  langScreen.style.opacity = "0";
  langScreen.style.transition = "opacity 0.5s ease";
  setTimeout(() => {
    langScreen.classList.add("hidden");
    const app = document.getElementById("app");
    app.classList.remove("hidden");
    app.style.opacity = "0";
    app.style.transition = "opacity 0.5s ease";
    requestAnimationFrame(() => requestAnimationFrame(() => { app.style.opacity = "1"; }));
  }, 500);

  applyUIStrings();
  renderStats();
  currentEvent = getNextEvent();
  renderEvent(currentEvent);
}
