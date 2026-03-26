// ─────────────────────────────────────────
//  INVESTMENT EVENTS (English)
//  Special events that queue a future bonus.
//  Three types:
//   A) SHIELD  — fires when a stat hits 0, rescues it
//   B) PASSIVE — fires after N turns, delivers a free bonus
//   C) GAMBLE  — big upfront cost, big delayed payoff (or nothing)
//
//  Stored in window.investmentQueue:
//    { type, stat, amount, fireOnTurn, used }
//
//  Each investment choice has an `investment` field:
//    { type: "shield"|"passive"|"gamble",
//      stat: "military"|"economy"|...,
//      amount: number,
//      turnsLater: number,   // for passive/gamble
//      label: string }       // shown in investment tracker
// ─────────────────────────────────────────

const INVESTMENT_EVENTS = [

  // ══════════════ MILITARY SHIELDS ══════════════

  {
    id: "inv_m01", category: "investment",
    text: "A disgraced general offers to train a secret auxiliary force — off the books, off the roster. No official military budget required.",
    choices: [
      {
        text: "Fund the shadow force",
        effect: { economy: -8 },
        flavor: "They train in the valleys. No one asks questions.",
        investment: { type: "shield", stat: "military", amount: 20, label: "🗡 Shadow Force" }
      },
      { text: "Decline — too risky", effect: { happiness: 3 }, flavor: "Some things are better left unofficial." },
      { text: "Report him to the council", effect: { military: 4, happiness: 3 }, flavor: "Loyalty demonstrated." }
    ]
  },
  {
    id: "inv_m02", category: "investment",
    text: "Architects propose a network of underground tunnels and hidden fortifications beneath the city. Expensive to build, but indestructible once complete.",
    choices: [
      {
        text: "Begin construction immediately",
        effect: { economy: -11, population: -5 },
        flavor: "Beneath the city, stone teeth are growing.",
        investment: { type: "shield", stat: "military", amount: 25, label: "🏰 Underground Fortress" }
      },
      { text: "Build only one section", effect: { economy: -5 }, flavor: "Half a fortress is better than none.", investment: { type: "shield", stat: "military", amount: 12, label: "🏰 Partial Fortress" } },
      { text: "Reject — the budget can't bear it", effect: { happiness: 3 }, flavor: "The city will have to defend itself on the surface." }
    ]
  },
  {
    id: "inv_m03", category: "investment",
    text: "A weapons merchant offers a cache of arms at a fraction of their value — apparently acquired in unclear circumstances.",
    choices: [
      {
        text: "Buy the entire cache",
        effect: { economy: -6 },
        flavor: "You don't ask where they came from.",
        investment: { type: "shield", stat: "military", amount: 18, label: "⚔️ Hidden Arsenal" }
      },
      {
        text: "Buy only half",
        effect: { economy: -3 },
        flavor: "Enough to matter.",
        investment: { type: "shield", stat: "military", amount: 9, label: "⚔️ Small Cache" }
      },
      { text: "Turn them away", effect: { happiness: 2 }, flavor: "Questionable goods bring questionable problems." }
    ]
  },

  // ══════════════ ECONOMY SHIELDS ══════════════

  {
    id: "inv_e01", category: "investment",
    text: "A trusted treasurer offers to establish a hidden emergency reserve — known only to you and a handful of loyal officials.",
    choices: [
      {
        text: "Approve the secret reserve",
        effect: { economy: -10 },
        flavor: "The vault is sealed. Only you hold the key.",
        investment: { type: "shield", stat: "economy", amount: 22, label: "💰 Secret Treasury" }
      },
      { text: "Create an official reserve instead", effect: { economy: -6, happiness: 3 }, flavor: "Transparent and trustworthy." },
      { text: "Keep spending as usual", effect: { happiness: 3 }, flavor: "The good times will last." }
    ]
  },
  {
    id: "inv_e02", category: "investment",
    text: "Smugglers operating through your docks propose a deal: they keep the trade flowing through blockades, you take a cut and ask no questions.",
    choices: [
      {
        text: "Accept the arrangement",
        effect: { economy: 3, happiness: -5 },
        flavor: "Coin moves in the dark. So does your conscience.",
        investment: { type: "shield", stat: "economy", amount: 20, label: "🚢 Smuggler Network" }
      },
      { text: "Tax them but don't formalize", effect: { economy: 5 }, flavor: "Revenue without accountability." },
      { text: "Shut it down", effect: { military: 3, happiness: 3 }, flavor: "The law means something here." }
    ]
  },
  {
    id: "inv_e03", category: "investment",
    text: "A foreign merchant guild offers to pre-purchase ten years of trade rights in exchange for an immediate payment now.",
    choices: [
      {
        text: "Accept the advance payment",
        effect: { economy: 12, technology: -5 },
        flavor: "Gold today, constraints tomorrow.",
        investment: { type: "shield", stat: "economy", amount: -15, label: "📜 Pre-sold Trade Rights", turnsLater: 8 }
      },
      { text: "Negotiate shorter terms", effect: { economy: 6 }, flavor: "Five years, not ten." },
      { text: "Decline — trade rights are not for sale", effect: { technology: 4 }, flavor: "Some advantages can't be priced." }
    ]
  },

  // ══════════════ HAPPINESS SHIELDS ══════════════

  {
    id: "inv_h01", category: "investment",
    text: "A network of anonymous benefactors offers to fund public festivals, soup kitchens, and neighborhood celebrations — with no strings attached, they claim.",
    choices: [
      {
        text: "Accept their support",
        effect: { economy: -5, happiness: 4 },
        flavor: "The city smiles. You wonder why.",
        investment: { type: "shield", stat: "happiness", amount: 20, label: "🎊 Shadow Benefactors" }
      },
      { text: "Fund it yourself", effect: { economy: -8, happiness: 6 }, flavor: "Generosity with your own coin." },
      { text: "Investigate the benefactors first", effect: { technology: 4 }, flavor: "Free gifts have hidden price tags." }
    ]
  },
  {
    id: "inv_h02", category: "investment",
    text: "A charismatic street poet has composed an epic about your reign — flattering, stirring, and spreading fast. He asks for patronage to continue.",
    choices: [
      {
        text: "Fund him generously",
        effect: { economy: -4 },
        flavor: "Art in service of stability.",
        investment: { type: "shield", stat: "happiness", amount: 15, label: "🎭 Court Poet" }
      },
      { text: "Small stipend only", effect: { economy: -2, happiness: 3 }, flavor: "Just enough to keep him singing." },
      { text: "Let him work independently", effect: { happiness: 2 }, flavor: "Some art is better unsanctioned." }
    ]
  },

  // ══════════════ POPULATION SHIELDS ══════════════

  {
    id: "inv_p01", category: "investment",
    text: "Engineers have designed a network of deep shelters beneath the city — capable of protecting thousands in the event of an attack or catastrophe.",
    choices: [
      {
        text: "Build the shelter network",
        effect: { economy: -12, technology: 3 },
        flavor: "The roots of the city grow deeper.",
        investment: { type: "shield", stat: "population", amount: 22, label: "🏚 Emergency Shelters" }
      },
      { text: "Build two shelters only", effect: { economy: -6 }, flavor: "Partial protection for partial cost.", investment: { type: "shield", stat: "population", amount: 11, label: "🏚 Two Shelters" } },
      { text: "Invest in hospitals instead", effect: { population: 4, happiness: 3 }, flavor: "Prevention beats rescue." }
    ]
  },

  // ══════════════ PASSIVE BONUSES (delayed free delivery) ══════════════

  {
    id: "inv_pas01", category: "investment",
    text: "A consortium of scholars requests funding to establish a permanent research institute. Results will take years, they warn — but the knowledge will outlast any ruler.",
    choices: [
      {
        text: "Fund it fully",
        effect: { economy: -10 },
        flavor: "Seeds planted for a harvest you may not see.",
        investment: { type: "passive", stat: "technology", amount: 18, turnsLater: 8, label: "🔬 Research Institute" }
      },
      {
        text: "Partial funding",
        effect: { economy: -5 },
        flavor: "Smaller seeds. Still seeds.",
        investment: { type: "passive", stat: "technology", amount: 9, turnsLater: 10, label: "🔬 Modest Institute" }
      },
      { text: "Decline — results too uncertain", effect: { happiness: 2 }, flavor: "You prefer visible returns." }
    ]
  },
  {
    id: "inv_pas02", category: "investment",
    text: "Farmers in the eastern districts ask permission to construct an ambitious irrigation network. The work will take years but could transform the region's output.",
    choices: [
      {
        text: "Approve and subsidize",
        effect: { economy: -8, population: -3 },
        flavor: "The canals are dug. The water waits.",
        investment: { type: "passive", stat: "economy", amount: 20, turnsLater: 7, label: "💧 Irrigation Network" }
      },
      { text: "Approve but no subsidy", effect: { economy: -2 }, flavor: "They'll figure it out themselves.", investment: { type: "passive", stat: "economy", amount: 10, turnsLater: 10, label: "💧 Self-funded Canals" } },
      { text: "Reject — not a priority", effect: { happiness: -3 }, flavor: "The farmers remember." }
    ]
  },
  {
    id: "inv_pas03", category: "investment",
    text: "A military reformer proposes a new training doctrine — it would take several years to implement but would produce soldiers of an entirely different quality.",
    choices: [
      {
        text: "Adopt the new doctrine",
        effect: { military: -5, economy: -5 },
        flavor: "Weaker now. Stronger later.",
        investment: { type: "passive", stat: "military", amount: 22, turnsLater: 8, label: "⚔️ New Doctrine" }
      },
      { text: "Test it on one regiment", effect: { military: -2 }, flavor: "Small experiment, measured risk.", investment: { type: "passive", stat: "military", amount: 10, turnsLater: 10, label: "⚔️ Doctrine Pilot" } },
      { text: "Keep the current system", effect: { military: 3 }, flavor: "If it works, don't fix it." }
    ]
  },
  {
    id: "inv_pas04", category: "investment",
    text: "An architect proposes grand public works — plazas, fountains, markets — that would reshape the city's spirit over the next decade.",
    choices: [
      {
        text: "Commission the full project",
        effect: { economy: -12 },
        flavor: "Stone rises slowly. Pride rises with it.",
        investment: { type: "passive", stat: "happiness", amount: 20, turnsLater: 8, label: "🏛 Grand Public Works" }
      },
      { text: "A single plaza, for now", effect: { economy: -4, happiness: 4 }, flavor: "One beautiful thing in a tired city." },
      { text: "Practical infrastructure only", effect: { economy: 4 }, flavor: "Roads before fountains." }
    ]
  },

  // ══════════════ GAMBLES (big cost → big delayed reward OR loss) ══════════════

  {
    id: "inv_gam01", category: "investment",
    text: "A spy master offers to embed a network of deep-cover agents in every neighboring power. The upfront cost is enormous. The future intelligence, potentially priceless.",
    choices: [
      {
        text: "Fund the entire network",
        effect: { economy: -14, military: -5 },
        flavor: "Eyes in every court. None looking back.",
        investment: { type: "passive", stat: "technology", amount: 28, turnsLater: 6, label: "🕵 Spy Network" }
      },
      { text: "Fund only the nearest three", effect: { economy: -7 }, flavor: "Local intelligence first.", investment: { type: "passive", stat: "technology", amount: 12, turnsLater: 6, label: "🕵 Partial Network" } },
      { text: "Decline — espionage cuts both ways", effect: { happiness: 3 }, flavor: "What you don't know can't haunt you." }
    ]
  },
  {
    id: "inv_gam02", category: "investment",
    text: "A merchant adventurer proposes an expedition to a distant land rumored to hold untapped trade. Half the ships may not return, he admits. The other half may return rich beyond imagining.",
    choices: [
      {
        text: "Fund the full expedition",
        effect: { economy: -12, population: -5 },
        flavor: "The ships sail at dawn. You watch until they vanish.",
        investment: { type: "passive", stat: "economy", amount: 30, turnsLater: 9, label: "⛵ Grand Expedition" }
      },
      { text: "Fund a smaller scouting mission", effect: { economy: -5 }, flavor: "Test the waters before committing.", investment: { type: "passive", stat: "economy", amount: 14, turnsLater: 9, label: "⛵ Scout Ships" } },
      { text: "Let private investors take the risk", effect: { economy: 3 }, flavor: "The glory isn't worth the gamble." }
    ]
  },
  {
    id: "inv_gam03", category: "investment",
    text: "An alchemist claims to have developed a way to purify drinking water for the entire city. The method is untested at scale. It could transform public health — or collapse under scrutiny.",
    choices: [
      {
        text: "Mandate city-wide implementation",
        effect: { economy: -10, technology: -4 },
        flavor: "The pipes are laid. The water runs. So far.",
        investment: { type: "passive", stat: "population", amount: 24, turnsLater: 7, label: "🧪 Water Purification" }
      },
      { text: "Trial run in one district", effect: { economy: -4, technology: 2 }, flavor: "If one district survives, the city follows.", investment: { type: "passive", stat: "population", amount: 12, turnsLater: 7, label: "🧪 Water Trial" } },
      { text: "Commission independent review first", effect: { technology: 5 }, flavor: "Science first. Pipes second." }
    ]
  },

];
