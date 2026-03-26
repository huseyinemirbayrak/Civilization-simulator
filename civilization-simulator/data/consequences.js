// ─────────────────────────────────────────
//  DELAYED CONSEQUENCE EVENTS
//  These are queued by certain choices and
//  fire after a set number of turns.
// ─────────────────────────────────────────

const CONSEQUENCE_EVENTS = [

  // ─── ASSASSINATION ATTEMPT ───
  {
    id: "con_assassin_ignored",
    text: "The assassination plot you dismissed has come to fruition. A blade finds its mark — not yours, but your closest advisor's. The palace is in chaos.",
    choices: [
      { text: "Purge the court", effect: { military: +3, happiness: -11, economy: -5 }, flavor: "Trust dies with the blade." },
      { text: "Grieve publicly, rally the people", effect: { happiness: -5, military: +4 }, flavor: "Grief becomes resolve." },
      { text: "Quietly investigate", effect: { technology: +3, military: -5, happiness: -8 }, flavor: "The truth is darker than expected." }
    ],
    gameOverChance: 0, // no instant death here, that's handled at trigger
  },
  {
    id: "con_assassin_ignored_fatal",
    text: "The assassination attempt you dismissed was not a rumor. In the dead of night, your chamber is breached. Your reign ends not in battle — but in silence.",
    choices: [], // instant game over
    isGameOver: true,
    gameOverResult: {
      type: "lose",
      title: "Assassinated",
      desc: "You dismissed the warning. The blade did not."
    }
  },

  // ─── IGNORED PLAGUE ───
  {
    id: "con_plague_spread",
    text: "The illness you chose to ignore has become an epidemic. Three districts are quarantined. Bodies fill the streets.",
    choices: [
      { text: "Emergency response — spare nothing", effect: { economy: -14, population: -5, happiness: -5 }, flavor: "Late action is better than none." },
      { text: "Seal off the city", effect: { population: -8, happiness: -11, economy: -8 }, flavor: "The cure is nearly as bad as the disease." },
      { text: "Pray for divine intervention", effect: { population: -14, happiness: -14, economy: -5 }, flavor: "The prayers go unanswered." }
    ]
  },

  // ─── NEGLECTED ARMY ───
  {
    id: "con_border_collapse",
    text: "The border you left unguarded has been breached. Raiders pour through the gap, burning villages and stealing grain.",
    choices: [
      { text: "Mobilize everything", effect: { military: +4, economy: -14, happiness: -8 }, flavor: "The counterattack is costly." },
      { text: "Negotiate a ceasefire", effect: { economy: -8, military: -8, happiness: -5 }, flavor: "You pay to stop bleeding." },
      { text: "Abandon the border villages", effect: { population: -8, happiness: -14 }, flavor: "You save the capital. The villages burn." }
    ]
  },

  // ─── IGNORED CORRUPTION ───
  {
    id: "con_corruption_crisis",
    text: "The corruption you turned a blind eye to has hollowed out the treasury. Auditors reveal that a third of last year's taxes never arrived.",
    choices: [
      { text: "Public trials", effect: { economy: +4, happiness: -8, military: +3 }, flavor: "Heads roll. The books balance again." },
      { text: "Quiet reform", effect: { economy: +3, technology: +3, happiness: -4 }, flavor: "Slow but stable." },
      { text: "Accept it as the cost of governance", effect: { economy: -11, happiness: -5 }, flavor: "A terrible precedent, now entrenched." }
    ]
  },

  // ─── IGNORED FAMINE WARNING ───
  {
    id: "con_famine",
    text: "The harvest failure you were warned about has arrived. Granaries are empty. People are starving in the streets.",
    choices: [
      { text: "Emergency food imports", effect: { economy: -14, happiness: +3, population: -3 }, flavor: "Borrowed grain, borrowed time." },
      { text: "Strict rationing", effect: { happiness: -11, population: -5, economy: -5 }, flavor: "Order maintained, barely." },
      { text: "Do nothing and hope", effect: { population: -14, happiness: -14, economy: -8 }, flavor: "Hope is not a policy." }
    ]
  },

  // ─── DEBT SPIRAL ───
  {
    id: "con_debt_called",
    text: "The banking house you borrowed from has called in your debt — immediately, in full. Your treasury cannot cover it.",
    choices: [
      { text: "Seize noble assets", effect: { economy: +5, happiness: -11, military: -5 }, flavor: "You survive. Your allies do not forgive." },
      { text: "Default and restructure", effect: { economy: -14, technology: -5, happiness: -8 }, flavor: "Credit destroyed. Rebuilding takes years." },
      { text: "Borrow from a rival nation", effect: { economy: +3, military: -8, happiness: -5 }, flavor: "Out of the pan, into the fire." }
    ]
  },
];

// ─────────────────────────────────────────
//  PURE NEGATIVE EVENTS (no good options)
//  These fire randomly ~15% of the time
// ─────────────────────────────────────────

const DISASTER_EVENTS = [
  {
    id: "dis001", category: "disaster",
    text: "A catastrophic fire tears through the merchant quarter. Half the district is ash before dawn.",
    choices: [
      { text: "Rebuild immediately", effect: { economy: -11, happiness: -5 }, flavor: "Stone rises from ash, slowly." },
      { text: "Relocate the quarter", effect: { economy: -8, population: -5, happiness: -8 }, flavor: "Displacement breeds resentment." },
      { text: "Leave survivors to manage", effect: { economy: -14, happiness: -11, population: -3 }, flavor: "Abandonment remembered." },
      { text: "Declare emergency — freeze all spending", effect: { economy: -5, happiness: -8, technology: -5 }, flavor: "Austerity buys time. Nothing more." },
    ]
  },
  {
    id: "dis002", category: "disaster",
    text: "A devastating storm destroys your harbor and three naval vessels overnight.",
    choices: [
      { text: "Emergency reconstruction", effect: { economy: -14, military: -5 }, flavor: "The ships will sail again. Eventually." },
      { text: "Abandon the harbor", effect: { economy: -8, military: -11, happiness: -5 }, flavor: "A strategic retreat that feels like surrender." },
      { text: "Salvage what remains", effect: { economy: -8, technology: -5, military: -5 }, flavor: "Scraps are still scraps." },
      { text: "Rebuild with foreign aid", effect: { economy: -5, military: -5, happiness: -8 }, flavor: "Help comes with strings." },
    ]
  },
  {
    id: "dis003", category: "disaster",
    text: "A mysterious illness strikes your army. Half your soldiers are bedridden.",
    choices: [
      { text: "Quarantine the barracks", effect: { military: -11, happiness: -5 }, flavor: "Contained. Barely." },
      { text: "Push through — keep training", effect: { military: -14, population: -5 }, flavor: "The illness spreads to the city." },
      { text: "Disband and rebuild the regiment", effect: { military: -8, economy: -8 }, flavor: "Start from scratch." },
      { text: "Seek foreign physicians", effect: { military: -5, economy: -8, technology: +3 }, flavor: "Knowledge is imported. Pride is not." },
    ]
  },
  {
    id: "dis004", category: "disaster",
    text: "A series of crop failures has left your granaries at dangerous levels.",
    choices: [
      { text: "Import at any price", effect: { economy: -14, happiness: -3 }, flavor: "Expensive mercy." },
      { text: "Ration everything", effect: { happiness: -11, population: -5 }, flavor: "Hunger is quiet at first." },
      { text: "Conscript farmers into food production", effect: { military: -5, economy: -5, happiness: -8 }, flavor: "Desperation as policy." },
      { text: "Open the royal granaries", effect: { economy: -8, happiness: -5, population: -3 }, flavor: "The reserves were never meant to last." },
    ]
  },
  {
    id: "dis005", category: "disaster",
    text: "An earthquake collapses a major aqueduct. Clean water access is cut in half.",
    choices: [
      { text: "Emergency repairs", effect: { economy: -11, technology: -3 }, flavor: "Water flows again, at great cost." },
      { text: "Dig wells as backup", effect: { economy: -5, population: -5, happiness: -5 }, flavor: "Medieval solutions to modern failures." },
      { text: "Ration water strictly", effect: { happiness: -14, population: -5 }, flavor: "Thirst makes enemies of neighbors." },
      { text: "Reroute supply from river", effect: { economy: -5, technology: -5, happiness: -8 }, flavor: "Slow, dirty, but it works." },
    ]
  },
  {
    id: "dis006", category: "disaster",
    text: "Bandits have seized a major trade road. Commerce has halted.",
    choices: [
      { text: "Military sweep", effect: { military: -5, economy: -8 }, flavor: "The road is cleared. The cost was high." },
      { text: "Pay ransom for safe passage", effect: { economy: -11, military: -5 }, flavor: "A precedent you'll regret." },
      { text: "Reroute trade — lose the season", effect: { economy: -14, happiness: -5 }, flavor: "Lost revenue, no solution." },
      { text: "Offer the bandits a pardon and work", effect: { military: -3, happiness: -5, economy: -5 }, flavor: "Desperate times, desperate measures." },
    ]
  },
  {
    id: "dis007", category: "disaster",
    text: "A religious riot breaks out between two factions. Three temples are destroyed before nightfall.",
    choices: [
      { text: "Military crackdown", effect: { military: -5, happiness: -11 }, flavor: "Peace by force." },
      { text: "Emergency mediation", effect: { economy: -5, happiness: -8, technology: -3 }, flavor: "Words slow the bleeding." },
      { text: "Let it burn itself out", effect: { happiness: -14, population: -5, economy: -5 }, flavor: "It burns longer than expected." },
      { text: "Exile the instigators of both sides", effect: { happiness: -8, military: -3, economy: -3 }, flavor: "Amputation to stop infection." },
    ]
  },
  {
    id: "dis008", category: "disaster",
    text: "A spy network inside your treasury has been leaking state financial secrets for months.",
    choices: [
      { text: "Prosecute and publicize", effect: { economy: -8, happiness: -5, military: -3 }, flavor: "Transparency hurts twice." },
      { text: "Quietly contain the leak", effect: { economy: -11, technology: -5 }, flavor: "Secrets buried but not gone." },
      { text: "Restructure the entire treasury", effect: { economy: -14, technology: +3 }, flavor: "Painful surgery, necessary outcome." },
      { text: "Purge and replace all treasury staff", effect: { economy: -8, happiness: -8, technology: -5 }, flavor: "The cure is nearly as bad as the disease." },
    ]
  },
  {
    id: "dis009", category: "disaster",
    text: "Flash floods destroy three bridges on your main supply route. Northern territories are cut off.",
    choices: [
      { text: "Emergency bridge construction", effect: { economy: -11, technology: -3 }, flavor: "Stone and timber, against time." },
      { text: "Supply by sea", effect: { military: -5, economy: -8 }, flavor: "Slower, costlier, but it works." },
      { text: "The north must fend for itself", effect: { population: -8, happiness: -11 }, flavor: "They remember this." },
      { text: "Airlift emergency supplies — at extreme cost", effect: { economy: -14, happiness: -3 }, flavor: "Loyalty bought dearly." },
    ]
  },
  {
    id: "dis010", category: "disaster",
    text: "A foreign diplomat was found dead in your capital. No one believes it was natural causes.",
    choices: [
      { text: "Launch a full investigation", effect: { military: -5, economy: -5, happiness: -5 }, flavor: "Truth is rarely clean." },
      { text: "Deny all involvement, expel the delegation", effect: { military: -8, economy: -8 }, flavor: "Relations collapse." },
      { text: "Offer compensation to avoid war", effect: { economy: -14, happiness: -5 }, flavor: "Expensive innocence." },
      { text: "Blame a third party publicly", effect: { happiness: -5, military: -5, economy: -5 }, flavor: "A lie that may become truth." },
    ]
  },
  {
    id: "dis011", category: "disaster",
    text: "A massive drought has dried up three rivers that fed your farmland.",
    choices: [
      { text: "Invest in emergency irrigation", effect: { economy: -14, technology: -3 }, flavor: "Engineering against nature. Barely." },
      { text: "Abandon the farmlands temporarily", effect: { population: -5, economy: -8, happiness: -8 }, flavor: "Retreat to fight another season." },
      { text: "Import grain and pray", effect: { economy: -11, happiness: -5 }, flavor: "Dependency is its own vulnerability." },
      { text: "Enforce strict water rationing", effect: { happiness: -11, military: -3, economy: -5 }, flavor: "Order maintained under duress." },
    ]
  },
  {
    id: "dis012", category: "disaster",
    text: "A mutiny breaks out aboard your naval fleet. Three admirals are overthrown.",
    choices: [
      { text: "Crush the mutiny by force", effect: { military: -11, happiness: -5 }, flavor: "Loyalty restored by fear." },
      { text: "Negotiate with the mutineers", effect: { military: -8, economy: -8 }, flavor: "Compromise with rebellion." },
      { text: "Disband the fleet — rebuild later", effect: { military: -14, economy: -5 }, flavor: "A navy that cannot be trusted is no navy." },
      { text: "Let the ringleaders escape — salvage the rest", effect: { military: -5, happiness: -8, economy: -5 }, flavor: "Pragmatism over pride." },
    ]
  },
  {
    id: "dis013", category: "disaster",
    text: "Counterfeit gold has flooded your markets — someone has been debasing the currency at scale.",
    choices: [
      { text: "Emergency currency recall", effect: { economy: -14, happiness: -8 }, flavor: "Markets grind to a halt." },
      { text: "Freeze trade until source is found", effect: { economy: -11, technology: -3, happiness: -5 }, flavor: "A blunt solution to a sharp problem." },
      { text: "Switch to barter temporarily", effect: { economy: -8, happiness: -8, technology: -5 }, flavor: "Civilizations have done worse." },
      { text: "Quietly absorb the losses", effect: { economy: -8, military: -5, happiness: -5 }, flavor: "Stability at the cost of solvency." },
    ]
  },
  {
    id: "dis014", category: "disaster",
    text: "A powerful noble has declared independence and is rallying troops at the eastern border.",
    choices: [
      { text: "March to crush the rebellion", effect: { military: -8, economy: -8, happiness: -5 }, flavor: "Unity enforced by sword." },
      { text: "Negotiate — offer concessions", effect: { economy: -8, military: -5, happiness: -5 }, flavor: "Peace bought is peace fragile." },
      { text: "Blockade and starve them out", effect: { military: -5, economy: -11, happiness: -5 }, flavor: "A siege of patience." },
      { text: "Assassinate the noble quietly", effect: { military: -3, happiness: -8, technology: -3 }, flavor: "A surgeon's solution." },
    ]
  },
  {
    id: "dis015", category: "disaster",
    text: "Your most experienced general has defected to a rival civilization — taking military secrets with them.",
    choices: [
      { text: "Publicly denounce and hunt them", effect: { military: -8, happiness: -5, economy: -5 }, flavor: "A manhunt that consumes resources." },
      { text: "Quietly replace and move on", effect: { military: -11, technology: -5 }, flavor: "The damage is done. Adapt." },
      { text: "Offer amnesty for return", effect: { military: -5, happiness: -8, economy: -5 }, flavor: "Pride swallowed. Maybe they return." },
      { text: "Accelerate training of new officers", effect: { military: -8, economy: -8, technology: +3 }, flavor: "Crisis as opportunity." },
    ]
  },
  // ─── ASSASSIN CAUGHT (warning — fired when fatalChance misses) ───
  {
    id: "con_assassin_caught",
    category: "intrigue",
    text: "Your guards have detained a hooded figure attempting to breach the palace at midnight. Under interrogation, they confess: they were sent to kill you.",
    choices: [
      { text: "Execute the assassin publicly", effect: { military: +5, happiness: +4, economy: -3 }, flavor: "A clear message to whoever sent them." },
      { text: "Interrogate further — find the sponsor", effect: { technology: +6, military: +3 }, flavor: "The blade matters less than the hand that paid for it." },
      { text: "Release them with a warning", effect: { happiness: -5, military: -3 }, flavor: "A gamble on mercy. Or foolishness." }
    ]
  },

  // ─── COUP ATTEMPT (instant death variant) ───
  {
    id: "con_coup_fatal",
    text: "The officers move at dawn. Your bedroom door is broken down before you can reach the window. The coup was not a rumor after all.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "coup" }
  },

  // ─── EXECUTED BY COUNCIL ───
  {
    id: "con_executed",
    text: "The council's vote is unanimous. The charges are read aloud in the plaza. You are given one hour. Your reign ends not with war — but with paperwork.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "executed" }
  },

  // ─── PLAGUE DEATH ───
  {
    id: "con_plague_fatal",
    text: "The illness you dismissed has reached the palace. The healers work through the night. It is not enough. The civilization you built will outlast you — but only barely.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "plague_death" }
  },

  // ─── MILITARY ANNIHILATION ───
  {
    id: "con_annihilated",
    text: "The army that crossed your border was three times larger than any estimate. There was no battle — only a procession. The gates were opened from within.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "annihilated" }
  },

];
//  These are woven into the normal event pool.
//  If player picks the dangerous option,
//  a consequence is queued.
// ─────────────────────────────────────────

const RISKY_EVENTS = [
  {
    id: "risk001", category: "intrigue",
    text: "Whispers reach you of an assassination plot against your life. The source is unverified.",
    choices: [
      { text: "Investigate immediately", effect: { military: +3, economy: -5 }, flavor: "Better safe than dead." },
      { text: "Increase palace guard quietly", effect: { military: +2, happiness: -3 }, flavor: "Vigilance without panic." },
      {
        text: "Dismiss it as rumor",
        effect: {},
        flavor: "Probably nothing.",
        consequence: { eventId: "con_assassin_ignored", turnsLater: 3, fatalChance: 0.4, fatalEventId: "con_assassin_ignored_fatal", warningEventId: "con_assassin_caught" }
      }
    ]
  },
  {
    id: "risk002", category: "social",
    text: "Your physicians warn of a spreading illness in the eastern slums. It is contained — for now.",
    choices: [
      { text: "Mobilize healers immediately", effect: { economy: -8, population: +3 }, flavor: "Caught early." },
      { text: "Quarantine the district", effect: { happiness: -8, population: +2 }, flavor: "Harsh but effective." },
      {
        text: "It's probably nothing — monitor",
        effect: { economy: +3 },
        flavor: "Surely it won't spread.",
        consequence: { eventId: "con_plague_spread", turnsLater: 4, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk003", category: "military",
    text: "Your border commander requests emergency reinforcements. Intelligence suggests a raid is imminent.",
    choices: [
      { text: "Send reinforcements immediately", effect: { military: -3, economy: -5 }, flavor: "A show of force prevents the raid." },
      { text: "Send a smaller patrol", effect: { military: -2, economy: -3 }, flavor: "Minimal, but something." },
      {
        text: "The border can hold — ignore",
        effect: { economy: +3, military: +2 },
        flavor: "They always exaggerate.",
        consequence: { eventId: "con_border_collapse", turnsLater: 3, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk004", category: "economy",
    text: "An auditor flags suspicious accounting in three government ministries. The numbers don't add up.",
    choices: [
      { text: "Full audit immediately", effect: { economy: +4, happiness: -5 }, flavor: "Painful but necessary." },
      { text: "Quiet internal review", effect: { economy: +2, technology: +2 }, flavor: "Careful and controlled." },
      {
        text: "Suppress the report",
        effect: { economy: +5, happiness: +3 },
        flavor: "What they don't know won't hurt them.",
        consequence: { eventId: "con_corruption_crisis", turnsLater: 5, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk005", category: "economy",
    text: "Your harvest projections are grim. Advisors recommend building grain reserves now.",
    choices: [
      { text: "Build reserves immediately", effect: { economy: -8, happiness: +2 }, flavor: "Prepared for the worst." },
      { text: "Partial stockpile", effect: { economy: -5 }, flavor: "Better than nothing." },
      {
        text: "The harvest will be fine",
        effect: { economy: +3, happiness: +2 },
        flavor: "Optimism over caution.",
        consequence: { eventId: "con_famine", turnsLater: 4, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk006", category: "economy",
    text: "A banking house offers an enormous loan — terms seem favorable, but the fine print is dense.",
    choices: [
      { text: "Have lawyers review it carefully", effect: { technology: +2, economy: +3 }, flavor: "Patience pays." },
      { text: "Take a smaller, safer loan", effect: { economy: +5 }, flavor: "Conservative but clear." },
      {
        text: "Sign immediately — too good to pass",
        effect: { economy: +11 },
        flavor: "Fortune favors the bold.",
        consequence: { eventId: "con_debt_called", turnsLater: 6, fatalChance: 0 }
      }
    ]
  },
];
