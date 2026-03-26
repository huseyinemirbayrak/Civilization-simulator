const EVENTS = [
  // ─── EXPLORATION ───
  {
    id: "e001", category: "exploration",
    text: "Scouts report a vast fertile valley beyond the eastern mountains.",
    choices: [
      { text: "Establish a settlement", effect: { population: 4, economy: -4, happiness: 3, military: -3 }, flavor: "Your people thrive in the new lands." },
      { text: "Send traders first", effect: { economy: 4, technology: 3, military: -3 }, flavor: "Trade routes bring wealth." },
      { text: "Leave it for now", effect: { happiness: 3 }, flavor: "Some things are better left undisturbed." }
    ]
  },
  {
    id: "e002", category: "exploration",
    text: "An ancient ruin has been discovered at the edge of your territory.",
    choices: [
      { text: "Fund an excavation", effect: { technology: 5, economy: -11, happiness: 3 }, flavor: "Artifacts from a lost age reveal forgotten knowledge." },
      { text: "Loot it quickly", effect: { economy: 4, happiness: -8 }, flavor: "Gold is gold, whatever its origin." },
      { text: "Seal it off", effect: { military: 3 }, flavor: "Some doors should stay closed." }
    ]
  },
  {
    id: "e003", category: "exploration",
    text: "Your sailors have reached an uncharted island rich with exotic spices.",
    choices: [
      { text: "Establish a colony", effect: { economy: 5, population: 3, military: -8 }, flavor: "A distant colony begins to flourish." },
      { text: "Trade the discovery rights", effect: { economy: 5, technology: -3, military: -3 }, flavor: "A profitable deal is struck with foreign merchants." },
      { text: "Keep it secret", effect: { economy: 4, happiness: -4, technology: -3 }, flavor: "A private monopoly yields steady profit." }
    ]
  },
  {
    id: "e004", category: "exploration",
    text: "Nomadic wanderers arrive with maps of distant trade routes.",
    choices: [
      { text: "Hire them as guides", effect: { economy: 4, technology: 3 }, flavor: "New roads open new markets." },
      { text: "Recruit them into the army", effect: { military: 4, happiness: -8 }, flavor: "Their survival skills make them formidable soldiers." },
      { text: "Send them away", effect: { happiness: 3 }, flavor: "Your people prefer familiar faces." }
    ]
  },
  {
    id: "e005", category: "exploration",
    text: "A cave system beneath your city is discovered, vast and unexplored.",
    choices: [
      { text: "Mine for resources", effect: { economy: 4, population: -8 }, flavor: "Riches found, but the tunnels claim lives." },
      { text: "Build an underground district", effect: { population: 4, economy: 3, technology: 3 }, flavor: "A subterranean city within a city." },
      { text: "Seal the entrance", effect: { happiness: 3 }, flavor: "The unknown can stay unknown." }
    ]
  },

  // ─── MILITARY ───
  {
    id: "m001", category: "military",
    text: "A neighboring tribe threatens your borders with growing aggression.",
    choices: [
      { text: "Prepare the army", effect: { military: 4, economy: -11 }, flavor: "Your soldiers stand ready." },
      { text: "Negotiate peace", effect: { happiness: 3, military: -11 }, flavor: "Diplomacy prevails — for now." },
      { text: "Offer tribute", effect: { economy: -14, happiness: -11 }, flavor: "Peace bought is peace fragile." }
    ]
  },
  {
    id: "m002", category: "military",
    text: "A mercenary company offers their services at a steep price.",
    choices: [
      { text: "Hire them", effect: { military: 5, economy: -14 }, flavor: "Professional soldiers bolster your defenses." },
      { text: "Negotiate a lower rate", effect: { military: 4, economy: -11, technology: 3 }, flavor: "A fair deal for both sides." },
      { text: "Decline", effect: { economy: 3, happiness: -8 }, flavor: "Self-reliance has its own costs." }
    ]
  },
  {
    id: "m003", category: "military",
    text: "Your general proposes a pre-emptive strike against a rival city-state.",
    choices: [
      { text: "Approve the campaign", effect: { military: 4, economy: 4, happiness: -14 }, flavor: "Victory is swift but the people are uneasy." },
      { text: "Refuse — maintain peace", effect: { happiness: 4, military: -8 }, flavor: "Your people breathe easier." },
      { text: "Request a diplomatic solution first", effect: { technology: 3, economy: 3, happiness: 3 }, flavor: "An unexpected alliance forms." }
    ]
  },
  {
    id: "m004", category: "military",
    text: "Pirates are raiding your coastal trade routes.",
    choices: [
      { text: "Build a naval fleet", effect: { military: 5, economy: -14, technology: 3 }, flavor: "Your new fleet dominates the seas." },
      { text: "Hire pirate hunters", effect: { military: 3, economy: -14 }, flavor: "Thieves catch thieves." },
      { text: "Reroute trade inland", effect: { economy: -11, happiness: -8 }, flavor: "Longer routes, smaller profits." }
    ]
  },
  {
    id: "m005", category: "military",
    text: "A desertion crisis is weakening your army from within.",
    choices: [
      { text: "Increase soldier pay", effect: { military: 4, economy: -14 }, flavor: "Loyalty has a price." },
      { text: "Public trials for deserters", effect: { military: 3, happiness: -14 }, flavor: "Fear restores discipline." },
      { text: "Investigate the cause", effect: { technology: 3, happiness: 3, military: -8 }, flavor: "The root problem reveals itself." }
    ]
  },
  {
    id: "m006", category: "military",
    text: "An enemy spy has been captured within your palace walls.",
    choices: [
      { text: "Interrogate and execute", effect: { military: 3, happiness: -11 }, flavor: "A message sent to your enemies." },
      { text: "Turn them into a double agent", effect: { technology: 4, military: 3, happiness: -5 }, flavor: "Information flows both ways now." },
      { text: "Release as a gesture of goodwill", effect: { happiness: 4, military: -6 }, flavor: "Mercy can be more powerful than force." }
    ]
  },
  {
    id: "m007", category: "military",
    text: "Your border fortress crumbles after years of neglect.",
    choices: [
      { text: "Rebuild it immediately", effect: { military: 4, economy: -14 }, flavor: "Stone and mortar rise again." },
      { text: "Build a new modern fortification", effect: { military: 5, economy: -14, technology: 3 }, flavor: "A fortress for the ages." },
      { text: "Abandon and refortify inland", effect: { military: -11, economy: -8, happiness: -11 }, flavor: "Strategic retreat is still retreat." }
    ]
  },

  // ─── ECONOMY ───
  {
    id: "eco001", category: "economy",
    text: "Merchants propose building a grand marketplace at the city center.",
    choices: [
      { text: "Fund it fully", effect: { economy: 4, happiness: 3, population: 3, military: -4 }, flavor: "Commerce flourishes in the new market." },
      { text: "Public-private partnership", effect: { economy: 4, happiness: 3, technology: -3 }, flavor: "Shared investment, shared reward." },
      { text: "Reject the proposal", effect: { happiness: -8, economy: 3 }, flavor: "The merchants grumble but move on." }
    ]
  },
  {
    id: "eco002", category: "economy",
    text: "A prolonged drought threatens the harvest.",
    choices: [
      { text: "Open the grain reserves", effect: { economy: -14, happiness: 4, population: 3 }, flavor: "The people are fed. The vaults are thinner." },
      { text: "Ration food strictly", effect: { economy: -8, happiness: -14, population: -8 }, flavor: "Hunger breeds resentment." },
      { text: "Invest in irrigation", effect: { economy: -14, technology: 4, happiness: 3 }, flavor: "A long-term solution to an old problem." }
    ]
  },
  {
    id: "eco003", category: "economy",
    text: "A foreign merchant guild offers a lucrative but exclusive trade deal.",
    choices: [
      { text: "Accept the exclusivity", effect: { economy: 5, happiness: -11, technology: 3 }, flavor: "Wealth pours in. Local traders are furious." },
      { text: "Negotiate open terms", effect: { economy: 4, happiness: 3 }, flavor: "A fair deal benefits everyone." },
      { text: "Decline entirely", effect: { happiness: 3, economy: -8 }, flavor: "Independence has its price." }
    ]
  },
  {
    id: "eco004", category: "economy",
    text: "Gold has been discovered in a river near your border.",
    choices: [
      { text: "State-controlled mining", effect: { economy: 5, happiness: -8, military: 3 }, flavor: "The treasury grows. Workers toil under guard." },
      { text: "Sell mining rights", effect: { economy: 6, technology: -5, military: -3 }, flavor: "Easy money from a lease." },
      { text: "Distribute claims to citizens", effect: { happiness: 4, economy: -3, population: 3, technology: -3 }, flavor: "Every family has a stake in the nation." }
    ]
  },
  {
    id: "eco005", category: "economy",
    text: "Inflation is rising and the currency is losing value.",
    choices: [
      { text: "Mint more coins", effect: { economy: -14, happiness: -11 }, flavor: "More money, less worth." },
      { text: "Introduce economic reforms", effect: { economy: 3, technology: 3, happiness: -8 }, flavor: "Pain now, gain later." },
      { text: "Peg to a trade commodity", effect: { economy: 3, happiness: 3, technology: 3 }, flavor: "Stability returns slowly." }
    ]
  },
  {
    id: "eco006", category: "economy",
    text: "A banking house offers to finance your expansion at high interest.",
    choices: [
      { text: "Take the loan", effect: { economy: 5, population: 3, happiness: -11 }, flavor: "Debt fuels growth." },
      { text: "Partial loan only", effect: { economy: 4, happiness: -8 }, flavor: "Manageable risk." },
      { text: "Self-finance slowly", effect: { economy: 3, happiness: 3 }, flavor: "Slow and steady." }
    ]
  },
  {
    id: "eco007", category: "economy",
    text: "Your largest trade partner imposes new tariffs on your goods.",
    choices: [
      { text: "Retaliate with counter-tariffs", effect: { economy: -14, military: 3, happiness: -8 }, flavor: "A trade war begins." },
      { text: "Negotiate a new treaty", effect: { economy: -8, technology: 3, happiness: 3 }, flavor: "Cooler heads prevail." },
      { text: "Find new trade partners", effect: { economy: 3, technology: 3, population: 3 }, flavor: "Diversification proves its worth." }
    ]
  },

  // ─── TECHNOLOGY ───
  {
    id: "t001", category: "technology",
    text: "Your scholars have developed a new method of crop rotation.",
    choices: [
      { text: "Implement nationwide", effect: { population: 4, economy: 3, happiness: -4, military: -3 }, flavor: "Food security improves dramatically." },
      { text: "Test in one province first", effect: { technology: 3, population: 3, economy: -4 }, flavor: "Cautious progress." },
      { text: "Sell the technique abroad", effect: { economy: 5, military: -5, population: -3 }, flavor: "Knowledge becomes currency." }
    ]
  },
  {
    id: "t002", category: "technology",
    text: "An inventor presents a steam-powered machine that could replace manual labor.",
    choices: [
      { text: "Invest in development", effect: { technology: 5, economy: 4, happiness: -14, population: -11 }, flavor: "Progress displaces workers." },
      { text: "Adopt gradually", effect: { technology: 4, economy: 3, happiness: -8 }, flavor: "Transition is managed, if not smooth." },
      { text: "Reject — protect workers", effect: { happiness: 4, technology: -8 }, flavor: "The guilds cheer. Progress waits." }
    ]
  },
  {
    id: "t003", category: "technology",
    text: "A foreign university invites your scholars for an exchange program.",
    choices: [
      { text: "Send your best minds", effect: { technology: 5, economy: -11 }, flavor: "They return transformed." },
      { text: "Host them instead", effect: { technology: 4, happiness: 3, economy: 3 }, flavor: "Your city gains a cosmopolitan energy." },
      { text: "Decline to protect knowledge", effect: { technology: 3, happiness: -8 }, flavor: "Isolation breeds stagnation." }
    ]
  },
  {
    id: "t004", category: "technology",
    text: "Your engineers propose an aqueduct system to supply fresh water.",
    choices: [
      { text: "Build it", effect: { technology: 4, population: 4, economy: -14, happiness: 3 }, flavor: "Clean water transforms public health." },
      { text: "Partial system first", effect: { technology: 3, population: 3, economy: -11 }, flavor: "A step in the right direction." },
      { text: "Use wells as always", effect: { economy: 3, happiness: -8 }, flavor: "Tradition holds — for now." }
    ]
  },
  {
    id: "t005", category: "technology",
    text: "A new printing press allows information to spread faster than ever.",
    choices: [
      { text: "Encourage free press", effect: { technology: 4, happiness: 4, military: -11 }, flavor: "Ideas spread freely. Control loosens." },
      { text: "State-controlled printing", effect: { technology: 3, military: 3, happiness: -11 }, flavor: "Information is power." },
      { text: "License it to merchants", effect: { economy: 4, technology: 3 }, flavor: "Commerce and knowledge intertwine." }
    ]
  },
  {
    id: "t006", category: "technology",
    text: "Astronomers request funding for an observatory tower.",
    choices: [
      { text: "Fund it fully", effect: { technology: 4, happiness: 3, economy: -14 }, flavor: "The stars reveal their secrets." },
      { text: "Partial funding", effect: { technology: 3, economy: -8 }, flavor: "Science advances, slowly." },
      { text: "Redirect funds elsewhere", effect: { economy: 3, technology: -8 }, flavor: "The stars can wait." }
    ]
  },
  {
    id: "t007", category: "technology",
    text: "A mathematician has developed a new number system that could revolutionize accounting.",
    choices: [
      { text: "Adopt it officially", effect: { technology: 4, economy: 4, happiness: -4, military: -3 }, flavor: "Ledgers have never been more accurate." },
      { text: "Teach it in schools only", effect: { technology: 3, happiness: 3 }, flavor: "The next generation will benefit." },
      { text: "Ignore it", effect: { technology: -8 }, flavor: "Skeptics always regret later." }
    ]
  },

  // ─── SOCIAL ───
  {
    id: "s001", category: "social",
    text: "A charismatic priest is drawing massive crowds with radical sermons.",
    choices: [
      { text: "Endorse the movement", effect: { happiness: 5, military: -11, economy: -8 }, flavor: "Faith unites — and sometimes blinds." },
      { text: "Monitor but allow", effect: { happiness: 3, technology: 3 }, flavor: "A balance struck between freedom and caution." },
      { text: "Suppress the sermons", effect: { military: 3, happiness: -14 }, flavor: "The crowds disperse. Resentment festers." }
    ]
  },
  {
    id: "s002", category: "social",
    text: "A devastating plague breaks out in the eastern districts.",
    choices: [
      { text: "Quarantine the area", effect: { population: -11, happiness: -14, economy: -11 }, flavor: "The disease is contained. Barely." },
      { text: "Invest in healers and medicine", effect: { population: -8, economy: -14, technology: 3 }, flavor: "Medical knowledge grows from tragedy." },
      { text: "Do nothing — let it run", effect: { population: -14, economy: -14, happiness: -14 }, flavor: "The death toll is catastrophic." }
    ]
  },
  {
    id: "s003", category: "social",
    text: "The working class is organizing and demanding shorter work days.",
    choices: [
      { text: "Grant their demands", effect: { happiness: 5, economy: -14 }, flavor: "Workers celebrate. Productivity shifts." },
      { text: "Compromise — shorter hours for key trades", effect: { happiness: 3, economy: -8, technology: 3 }, flavor: "A reasonable middle ground." },
      { text: "Crack down on organizers", effect: { military: 3, happiness: -14, economy: 3 }, flavor: "The movement is crushed — for now." }
    ]
  },
  {
    id: "s004", category: "social",
    text: "A famous philosopher is writing a treatise questioning your rule.",
    choices: [
      { text: "Embrace the criticism", effect: { happiness: 4, technology: 3, military: -8 }, flavor: "Open debate strengthens governance." },
      { text: "Invite them to court", effect: { technology: 4, happiness: 3 }, flavor: "Better to have them inside the tent." },
      { text: "Exile them", effect: { military: 3, happiness: -14, technology: -11 }, flavor: "Ideas cannot be exiled as easily as people." }
    ]
  },
  {
    id: "s005", category: "social",
    text: "Refugees from a collapsed neighboring state flood your borders.",
    choices: [
      { text: "Welcome them openly", effect: { population: 5, economy: -14, happiness: -11 }, flavor: "Your cities strain but grow." },
      { text: "Controlled intake with screening", effect: { population: 3, economy: -8, happiness: 3 }, flavor: "A managed approach." },
      { text: "Close the borders", effect: { military: 3, happiness: -14, economy: 3 }, flavor: "Your people feel safe. The refugees do not." }
    ]
  },
  {
    id: "s006", category: "social",
    text: "A grand festival is proposed to celebrate your civilization's founding.",
    choices: [
      { text: "Spare no expense", effect: { happiness: 5, economy: -14 }, flavor: "The people will talk of this for generations." },
      { text: "Modest celebration", effect: { happiness: 3, economy: -8 }, flavor: "Simple joy is still joy." },
      { text: "Cancel — focus on work", effect: { economy: 3, happiness: -14 }, flavor: "All work and no play..." }
    ]
  },
  {
    id: "s007", category: "social",
    text: "Your census reveals a sharp decline in birth rates.",
    choices: [
      { text: "Incentivize large families", effect: { population: 4, economy: -14, happiness: 3 }, flavor: "The nurseries fill once more." },
      { text: "Invest in immigration", effect: { population: 4, economy: -11, happiness: -8 }, flavor: "New blood for old cities." },
      { text: "Focus on productivity per capita", effect: { technology: 4, economy: 3 }, flavor: "Quality over quantity." }
    ]
  },
  {
    id: "s008", category: "social",
    text: "A famous architect offers to redesign your capital city.",
    choices: [
      { text: "Accept the grand redesign", effect: { happiness: 4, economy: -14, technology: 3 }, flavor: "A city reborn in beauty." },
      { text: "Targeted improvements only", effect: { happiness: 3, economy: -11 }, flavor: "Practical beauty." },
      { text: "Decline — the city is fine", effect: { economy: 3, happiness: -8 }, flavor: "Beauty deferred." }
    ]
  },
  {
    id: "s009", category: "social",
    text: "Gladiatorial games are proposed as public entertainment.",
    choices: [
      { text: "Build an arena", effect: { happiness: 5, economy: -14, military: 3 }, flavor: "The crowd roars. Blood and bread." },
      { text: "Allow private games only", effect: { happiness: 3, economy: 3 }, flavor: "Entertainment thrives without state control." },
      { text: "Ban such violence", effect: { happiness: -11, technology: 3 }, flavor: "A more enlightened stance, unpopularly held." }
    ]
  },

  // ─── DIPLOMACY ───
  {
    id: "d001", category: "diplomacy",
    text: "A powerful empire offers a non-aggression pact.",
    choices: [
      { text: "Sign the pact", effect: { military: 3, economy: 3, happiness: 3 }, flavor: "Peace secured — at least on paper." },
      { text: "Negotiate mutual defense", effect: { military: 4, economy: -8 }, flavor: "A stronger alliance forged." },
      { text: "Decline — maintain independence", effect: { military: -8, happiness: 3 }, flavor: "Sovereignty above all." }
    ]
  },
  {
    id: "d002", category: "diplomacy",
    text: "A rival civilization proposes a royal marriage to strengthen ties.",
    choices: [
      { text: "Accept the union", effect: { economy: 4, happiness: -4, military: 3 }, flavor: "Two dynasties become one." },
      { text: "Accept but limit political ties", effect: { economy: 3, happiness: 3, military: -5 }, flavor: "A diplomatic gesture, nothing more." },
      { text: "Decline gracefully", effect: { happiness: -8, economy: -8 }, flavor: "Relations cool." }
    ]
  },
  {
    id: "d003", category: "diplomacy",
    text: "An ambassador from a distant continent arrives with exotic gifts.",
    choices: [
      { text: "Establish formal relations", effect: { economy: 4, technology: 4, military: -5 }, flavor: "A world of new possibilities opens." },
      { text: "Accept gifts, defer commitments", effect: { economy: 3, technology: 3, happiness: -3 }, flavor: "Cautious diplomacy." },
      { text: "Send them away", effect: { happiness: -11 }, flavor: "An opportunity squandered." }
    ]
  },
  {
    id: "d004", category: "diplomacy",
    text: "Two allied states ask you to mediate a border dispute.",
    choices: [
      { text: "Mediate fairly", effect: { happiness: 3, economy: 3, technology: 3 }, flavor: "Your wisdom earns respect." },
      { text: "Favor the stronger ally", effect: { military: 3, happiness: -11 }, flavor: "Realpolitik at its finest." },
      { text: "Stay out of it", effect: { economy: 3, happiness: -8 }, flavor: "Neutrality has its costs." }
    ]
  },
  {
    id: "d005", category: "diplomacy",
    text: "A vassal state is demanding greater autonomy.",
    choices: [
      { text: "Grant limited autonomy", effect: { happiness: 3, economy: -8, military: -8 }, flavor: "Loosened reins, lighter burden." },
      { text: "Strengthen integration instead", effect: { economy: 3, happiness: -11, military: 3 }, flavor: "Tighter grip, greater tension." },
      { text: "Open negotiations", effect: { happiness: 3, technology: 3, economy: 3 }, flavor: "A peaceful resolution evolves." }
    ]
  },

  // ─── NATURE / DISASTERS ───
  {
    id: "n001", category: "nature",
    text: "A massive earthquake has struck your coastal city.",
    choices: [
      { text: "Emergency relief effort", effect: { economy: -14, happiness: 3, population: -8 }, flavor: "The people feel supported in crisis." },
      { text: "Rebuild stronger", effect: { economy: -14, technology: 4, population: -8 }, flavor: "The new city will endure for centuries." },
      { text: "Relocate the population inland", effect: { population: -11, economy: -14, happiness: -11 }, flavor: "A painful but pragmatic decision." }
    ]
  },
  {
    id: "n002", category: "nature",
    text: "Floods have washed away three farming villages.",
    choices: [
      { text: "Build flood barriers", effect: { economy: -14, technology: 3, population: 3 }, flavor: "Engineering protects what nature threatens." },
      { text: "Relocate farmers upstream", effect: { economy: -11, population: -8, happiness: -8 }, flavor: "Disruption, but safety." },
      { text: "Pray and wait", effect: { happiness: -14, population: -11 }, flavor: "Faith without action is insufficient." }
    ]
  },
  {
    id: "n003", category: "nature",
    text: "A rare comet is visible in the night sky, stirring omens and prophecy.",
    choices: [
      { text: "Declare it a good omen", effect: { happiness: 4, military: 3, technology: -5 }, flavor: "Morale soars under the celestial sign." },
      { text: "Fund astronomical study", effect: { technology: 4, economy: -5, happiness: -3 }, flavor: "Fear turns to fascination." },
      { text: "Ignore the superstition", effect: { economy: 3, happiness: -11 }, flavor: "Rational leaders are rarely popular ones." }
    ]
  },
  {
    id: "n004", category: "nature",
    text: "A volcano near your territory has begun to show signs of activity.",
    choices: [
      { text: "Evacuate the region", effect: { population: -11, economy: -14, happiness: -8 }, flavor: "Safety first." },
      { text: "Monitor and prepare", effect: { technology: 3, economy: -8 }, flavor: "Watchful patience." },
      { text: "Ignore the signs", effect: { economy: 3, population: -14, happiness: -14 }, flavor: "The eruption is devastating." }
    ]
  },
  {
    id: "n005", category: "nature",
    text: "A swarm of locusts is devouring crops across the eastern plains.",
    choices: [
      { text: "Deploy extermination teams", effect: { economy: -14, military: 3, technology: 3 }, flavor: "The swarm is beaten back." },
      { text: "Import food to compensate", effect: { economy: -14, happiness: 3 }, flavor: "Foreign grain fills the gap." },
      { text: "Let the season pass", effect: { economy: -14, population: -11, happiness: -14 }, flavor: "A year of suffering." }
    ]
  },
  {
    id: "n006", category: "nature",
    text: "Unusually harsh winters have frozen your northern supply roads.",
    choices: [
      { text: "Build heated indoor passages", effect: { technology: 4, economy: -14, happiness: 3 }, flavor: "Innovation born of necessity." },
      { text: "Stockpile supplies before winter", effect: { economy: -11, happiness: 3 }, flavor: "Preparation pays off." },
      { text: "Reroute southern", effect: { economy: -8, military: -8 }, flavor: "Longer paths, slower trade." }
    ]
  },

  // ─── INTERNAL POLITICS ───
  {
    id: "p001", category: "politics",
    text: "A faction within your council is plotting to undermine your authority.",
    choices: [
      { text: "Expose and exile them", effect: { military: 3, happiness: -14, economy: -8 }, flavor: "The conspiracy is crushed. Trust erodes." },
      { text: "Absorb them into power", effect: { happiness: 3, economy: 3, military: -8 }, flavor: "Co-opted rivals become cautious allies." },
      { text: "Ignore it — show confidence", effect: { happiness: 3, military: -11 }, flavor: "Confidence is its own power." }
    ]
  },
  {
    id: "p002", category: "politics",
    text: "Citizens are demanding a written code of laws.",
    choices: [
      { text: "Draft a constitution", effect: { happiness: 5, technology: 3, military: -11 }, flavor: "A new era of governance begins." },
      { text: "Codify existing customs", effect: { happiness: 3, economy: 3 }, flavor: "Tradition given legal form." },
      { text: "Resist — rule by decree", effect: { military: 3, happiness: -14 }, flavor: "Absolute power absolutely alienates." }
    ]
  },
  {
    id: "p003", category: "politics",
    text: "A noble family demands a hereditary seat on the council.",
    choices: [
      { text: "Grant it", effect: { economy: 4, happiness: -11, military: 3 }, flavor: "Wealth buys influence, as always." },
      { text: "Create an elected council instead", effect: { happiness: 4, economy: -8, military: -8 }, flavor: "Democracy stirs." },
      { text: "Decline firmly", effect: { economy: -11, military: 3, happiness: 3 }, flavor: "You stand firm. They seethe." }
    ]
  },
  {
    id: "p004", category: "politics",
    text: "A provincial governor is becoming dangerously popular.",
    choices: [
      { text: "Elevate them to the capital", effect: { happiness: 3, economy: 3, military: -8 }, flavor: "Keep your friends close." },
      { text: "Investigate for corruption", effect: { military: 3, happiness: -11 }, flavor: "Even heroes have skeletons." },
      { text: "Let them be — they serve well", effect: { happiness: 4, economy: 3 }, flavor: "Trust is earned and given." }
    ]
  },
  {
    id: "p005", category: "politics",
    text: "Your treasury minister proposes a new tax on luxury goods.",
    choices: [
      { text: "Implement the tax", effect: { economy: 4, happiness: -14 }, flavor: "The wealthy grumble. The treasury grows." },
      { text: "Tax all goods equally", effect: { economy: 3, happiness: -11 }, flavor: "Fairness, in a blunt sort of way." },
      { text: "Reject — no new taxes", effect: { happiness: 3, economy: -11 }, flavor: "Popular, but fiscally reckless." }
    ]
  },

  // ─── CULTURE & ARTS ───
  {
    id: "c001", category: "culture",
    text: "A renowned sculptor offers to create a monument to your civilization.",
    choices: [
      { text: "Commission a grand statue", effect: { happiness: 4, economy: -14, technology: 3 }, flavor: "A symbol of greatness carved in stone." },
      { text: "Commission a practical public building", effect: { happiness: 3, economy: -11, population: 3 }, flavor: "Beauty with purpose." },
      { text: "Decline the vanity project", effect: { economy: 3, happiness: -11 }, flavor: "Some leaders prefer results to monuments." }
    ]
  },
  {
    id: "c002", category: "culture",
    text: "A school of poetry is gaining influence, romanticizing rebellion.",
    choices: [
      { text: "Patronize and redirect the arts", effect: { happiness: 3, economy: -8, technology: 3 }, flavor: "Art channeled becomes culture." },
      { text: "Ban the subversive works", effect: { military: 3, happiness: -14 }, flavor: "Burned books have a way of becoming sacred texts." },
      { text: "Engage the poets publicly", effect: { happiness: 4, technology: 3, economy: -8 }, flavor: "Dialogue disarms rebellion." }
    ]
  },
  {
    id: "c003", category: "culture",
    text: "A master chef from overseas wants to open a culinary school in your capital.",
    choices: [
      { text: "Welcome and fund them", effect: { happiness: 4, economy: -4, population: 3, military: -3 }, flavor: "The city becomes a culinary destination." },
      { text: "Allow without funding", effect: { happiness: 3, economy: 3, technology: -3 }, flavor: "Culture grows organically." },
      { text: "Reject foreign influence", effect: { happiness: -11, economy: -8 }, flavor: "Insularity has a flavor too." }
    ]
  },
  {
    id: "c004", category: "culture",
    text: "Your libraries are overflowing — a new archive is urgently needed.",
    choices: [
      { text: "Build a grand library", effect: { technology: 5, happiness: 3, economy: -14 }, flavor: "Knowledge preserved for millennia." },
      { text: "Digitize — carve into stone tablets", effect: { technology: 3, economy: -11 }, flavor: "A more modest archive." },
      { text: "Distribute books to provinces", effect: { happiness: 4, technology: 3, economy: -11 }, flavor: "Knowledge flows outward." }
    ]
  },
  {
    id: "c005", category: "culture",
    text: "A traveling theater troupe requests permission to perform across the nation.",
    choices: [
      { text: "Grant a royal tour", effect: { happiness: 5, economy: -5, military: -3 }, flavor: "Laughter and drama reach every corner." },
      { text: "Commission original plays about your history", effect: { happiness: 5, economy: -4, military: -3 }, flavor: "Art and propaganda entwined." },
      { text: "Restrict to the capital only", effect: { happiness: 3, economy: 3, population: -4 }, flavor: "Culture concentrated." }
    ]
  },

  // ─── RELIGION ───
  {
    id: "r001", category: "religion",
    text: "High priests demand the construction of a new temple.",
    choices: [
      { text: "Build the grand temple", effect: { happiness: 5, economy: -14, military: 3 }, flavor: "Divine favor, they say, is priceless." },
      { text: "Build a smaller shrine instead", effect: { happiness: 3, economy: -11 }, flavor: "The gods accept modest offerings." },
      { text: "Decline — spend on the people", effect: { economy: 3, happiness: -14 }, flavor: "The priests are displeased." }
    ]
  },
  {
    id: "r002", category: "religion",
    text: "A heretical sect is spreading a new faith that challenges the old order.",
    choices: [
      { text: "Persecute the heretics", effect: { military: 3, happiness: -14, technology: -8 }, flavor: "Fear enforces orthodoxy." },
      { text: "Allow religious pluralism", effect: { happiness: 4, technology: 3, military: -8 }, flavor: "Tolerance breeds innovation." },
      { text: "Incorporate elements into the state religion", effect: { happiness: 3, economy: 3, technology: 3 }, flavor: "Faith evolves or it dies." }
    ]
  },
  {
    id: "r003", category: "religion",
    text: "Religious leaders claim a holy relic has been stolen.",
    choices: [
      { text: "Fund a recovery mission", effect: { economy: -14, happiness: 4, military: 3 }, flavor: "The relic is recovered. Faith strengthened." },
      { text: "Investigate quietly", effect: { technology: 3, happiness: 3, economy: -8 }, flavor: "The truth is more complicated." },
      { text: "Declare it a false relic", effect: { happiness: -14, technology: 3 }, flavor: "Rationalism has enemies." }
    ]
  },

  // ─── SCIENCE & DISCOVERY ───
  {
    id: "sc001", category: "science",
    text: "Your alchemists claim to have found a substance that doubles crop yields.",
    choices: [
      { text: "Mass produce and distribute", effect: { population: 4, economy: 4, technology: -4, military: -4 }, flavor: "Food abundance transforms society." },
      { text: "Test on a small scale first", effect: { technology: 4, population: 3, economy: -5 }, flavor: "Cautious science is good science." },
      { text: "Sell the formula abroad", effect: { economy: 5, technology: -4, military: -4 }, flavor: "Knowledge monetized." }
    ]
  },
  {
    id: "sc002", category: "science",
    text: "A physician has discovered that disease spreads through contaminated water.",
    choices: [
      { text: "Overhaul the water system immediately", effect: { economy: -14, population: 4, technology: 4 }, flavor: "A public health revolution." },
      { text: "Educate the populace", effect: { happiness: 3, technology: 3, population: 3 }, flavor: "Knowledge saves lives." },
      { text: "Dismiss the theory", effect: { population: -14, happiness: -11 }, flavor: "Ignorance has a body count." }
    ]
  },
  {
    id: "sc003", category: "science",
    text: "An engineer proposes a suspension bridge over the great river.",
    choices: [
      { text: "Build it", effect: { technology: 4, economy: 4, military: -6 }, flavor: "Trade and travel revolutionized." },
      { text: "Build a ferry service instead", effect: { economy: 3, population: 3, technology: -4 }, flavor: "Cheaper, slower, sufficient." },
      { text: "Reject as too risky", effect: { economy: -8, technology: -8 }, flavor: "Fear of failure is its own failure." }
    ]
  },
  {
    id: "sc004", category: "science",
    text: "Scholars have mapped the stars and propose a new calendar.",
    choices: [
      { text: "Adopt the new calendar", effect: { technology: 4, happiness: -5, economy: 3 }, flavor: "Time itself is rationalized." },
      { text: "Test it for one year", effect: { technology: 3, happiness: 3, economy: -4 }, flavor: "Prudent adoption." },
      { text: "Keep the old calendar", effect: { happiness: -8, technology: -8 }, flavor: "Change is frightening." }
    ]
  },

  // ─── ESPIONAGE & INTRIGUE ───
  {
    id: "i001", category: "intrigue",
    text: "Your spymaster has uncovered a foreign plot to assassinate you.",
    choices: [
      { text: "Use it as a casus belli", effect: { military: 4, happiness: -11, economy: -11 }, flavor: "War rallies the people." },
      { text: "Counter the plot quietly", effect: { military: 3, technology: 3 }, flavor: "The assassins disappear. No one asks questions." },
      { text: "Make it public — rally the nation", effect: { happiness: 4, military: 3, economy: -8 }, flavor: "Nothing unites like a common enemy." }
    ]
  },
  {
    id: "i002", category: "intrigue",
    text: "Your spies can steal advanced weapon designs from a rival nation.",
    choices: [
      { text: "Steal the plans", effect: { military: 5, technology: 4, happiness: -11 }, flavor: "Ethics aside — your army advances." },
      { text: "Develop your own instead", effect: { technology: 4, economy: -14, military: 3 }, flavor: "Slower, but yours." },
      { text: "Sell the intelligence to a third party", effect: { economy: 5, military: -8 }, flavor: "Pragmatic profiteering." }
    ]
  },
  {
    id: "i003", category: "intrigue",
    text: "A trusted advisor is revealed to be a double agent.",
    choices: [
      { text: "Execute them publicly", effect: { military: 3, happiness: -11, economy: -8 }, flavor: "Trust is a luxury." },
      { text: "Feed them false information", effect: { military: 4, technology: 3, happiness: -5 }, flavor: "Turn the betrayal around." },
      { text: "Exile quietly", effect: { happiness: 3, economy: 3 }, flavor: "Mercy over spectacle." }
    ]
  },

  // ─── TRADE & COMMERCE ───
  {
    id: "tr001", category: "trade",
    text: "A silk road connecting east and west is proposed through your territory.",
    choices: [
      { text: "Invest in the route", effect: { economy: 5, population: 3, technology: 3, happiness: 3 }, flavor: "Your city becomes the center of the known world." },
      { text: "Levy heavy tolls", effect: { economy: 5, happiness: -11 }, flavor: "Profitable but unpopular." },
      { text: "Block the route to protect local trade", effect: { economy: -11, happiness: 3, military: 3 }, flavor: "Protectionism has limits." }
    ]
  },
  {
    id: "tr002", category: "trade",
    text: "A new harbor could double your trade capacity.",
    choices: [
      { text: "Build the grand harbor", effect: { economy: 5, military: -8, technology: 3, happiness: 3 }, flavor: "Ships fill the horizon." },
      { text: "Expand the existing harbor", effect: { economy: 4, population: 3, happiness: -4 }, flavor: "Sufficient and practical." },
      { text: "Invest in land trade instead", effect: { economy: 3, military: 3 }, flavor: "Roads, not ships." }
    ]
  },
  {
    id: "tr003", category: "trade",
    text: "Counterfeit currency is flooding your markets.",
    choices: [
      { text: "Redesign the currency", effect: { economy: 3, technology: 3, military: -5 }, flavor: "A new coin that cannot be faked." },
      { text: "Execute the counterfeiters publicly", effect: { economy: 3, happiness: -11, military: 3 }, flavor: "Fear is a deterrent." },
      { text: "Switch to commodity-backed currency", effect: { economy: 4, technology: 3 }, flavor: "Gold speaks louder than law." }
    ]
  },

  // ─── SPECIAL / RARE ───
  {
    id: "x001", category: "special",
    text: "A time of unprecedented peace has descended upon the land.",
    choices: [
      { text: "Invest everything in infrastructure", effect: { economy: 5, technology: 4, military: -8 }, flavor: "Peace time is building time." },
      { text: "Focus on culture and arts", effect: { happiness: 5, technology: 3, military: -6 }, flavor: "A golden age of culture." },
      { text: "Strengthen the military while you can", effect: { military: 5, economy: -11 }, flavor: "Prepare in peace for war." }
    ]
  },
  {
    id: "x002", category: "special",
    text: "A child prodigy has been born in your capital, said to possess extraordinary intellect.",
    choices: [
      { text: "Educate them at state expense", effect: { technology: 5, happiness: 3, economy: -11 }, flavor: "A mind for the ages is nurtured." },
      { text: "Let them develop naturally", effect: { happiness: 4, technology: -3, economy: -4 }, flavor: "Genius finds its own way." },
      { text: "Recruit them into the palace", effect: { technology: 4, military: 3, economy: 3 }, flavor: "Brilliance in service of power." }
    ]
  },
  {
    id: "x003", category: "special",
    text: "An oracle makes a prophecy: your civilization will face its greatest test soon.",
    choices: [
      { text: "Prepare for war", effect: { military: 5, economy: -14, happiness: -8 }, flavor: "Better ready than right." },
      { text: "Prepare for famine", effect: { economy: 4, population: 3, military: -6 }, flavor: "Stocked granaries are always wise." },
      { text: "Ignore prophecy — trust reason", effect: { technology: 4, happiness: 3 }, flavor: "Rational leadership over superstition." }
    ]
  },
  {
    id: "x004", category: "special",
    text: "A secret society claims to hold the key to immortality.",
    choices: [
      { text: "Fund their research", effect: { technology: 4, economy: -14, happiness: 3 }, flavor: "Progress stranger than fiction." },
      { text: "Expose and disband them", effect: { military: 3, happiness: -11, economy: 3 }, flavor: "Reason over mysticism." },
      { text: "Join them secretly", effect: { technology: 3, military: 3, happiness: 3 }, flavor: "Power rarely comes from obvious places." }
    ]
  },
  {
    id: "x005", category: "special",
    text: "A massive meteor falls near your city — the crater reveals strange glowing minerals.",
    choices: [
      { text: "Mine the minerals for weapons", effect: { military: 5, technology: 4, population: -8 }, flavor: "Power from the stars — at a cost." },
      { text: "Study them scientifically", effect: { technology: 5, economy: -5, military: -3 }, flavor: "A scientific revolution begins." },
      { text: "Declare the site sacred", effect: { happiness: 5, military: 3 }, flavor: "The divine has fallen to earth." }
    ]
  },
  {
    id: "x006", category: "special",
    text: "A philosopher proposes that your civilization adopt a universal language.",
    choices: [
      { text: "Mandate it across the nation", effect: { technology: 4, happiness: -11, economy: 3 }, flavor: "Unity through language." },
      { text: "Teach it alongside native tongues", effect: { happiness: 3, technology: 3, economy: 3 }, flavor: "Bilingualism blooms." },
      { text: "Reject — preserve local identity", effect: { happiness: 4, technology: -8 }, flavor: "Identity above efficiency." }
    ]
  },

  // ─── ESPIONAGE ───
  {
    id: "esp001", category: "espionage",
    text: "Your spymaster intercepts a coded message between two rival noble houses. The content is damaging — to both of them.",
    choices: [
      { text: "Blackmail both houses privately", effect: { economy: 8, happiness: -5, military: 3 }, flavor: "A ruler who knows secrets holds power." },
      { text: "Expose one house to humiliate them", effect: { military: 5, happiness: -8, economy: -3 }, flavor: "An enemy made, a lesson sent." },
      { text: "Return the message unread", effect: { happiness: 5, military: -3 }, flavor: "What you don't know can't corrupt you." },
      { text: "Archive it — use it later", effect: { technology: 4 }, flavor: "Information is infrastructure." }
    ]
  },
  {
    id: "esp002", category: "espionage",
    text: "A foreign agent offers to sell you intelligence on your strongest neighbor's military positions — for a steep price.",
    choices: [
      { text: "Buy the intelligence", effect: { economy: -10, military: 8, technology: 4 }, flavor: "Forewarned is forearmed." },
      { text: "Negotiate the price down", effect: { economy: -5, military: 4 }, flavor: "Half the map is still a map." },
      { text: "Report the agent to the neighbor", effect: { happiness: 4, military: 3, economy: 5 }, flavor: "Goodwill as currency." },
      { text: "Reject — intelligence from traitors is unreliable", effect: { military: 3 }, flavor: "A spy who sells once sells twice." }
    ]
  },
  {
    id: "esp003", category: "espionage",
    text: "One of your own generals has been passing troop positions to a neighboring state. Your counter-intelligence caught them in the act.",
    choices: [
      { text: "Execute publicly — make an example", effect: { military: -5, happiness: -5, economy: 3 }, flavor: "Fear is a kind of loyalty." },
      { text: "Feed them false information — use the leak", effect: { military: 8, technology: 5 }, flavor: "The traitor becomes the trap." },
      { text: "Quietly imprison, avoid scandal", effect: { military: -3, happiness: 3 }, flavor: "Stability over satisfaction." },
      { text: "Offer pardon in exchange for their handler's name", effect: { technology: 8, military: -3 }, flavor: "The network matters more than the node." }
    ]
  },

  // ─── ARCHITECTURE ───
  {
    id: "arc001", category: "architecture",
    text: "Your master builder presents three visions for the city's future: a grand palace, a ring of fortifications, or a network of public baths and libraries.",
    choices: [
      { text: "Build the grand palace", effect: { happiness: 8, economy: -12, military: -3 }, flavor: "Power must be visible to be felt." },
      { text: "Build the fortifications", effect: { military: 10, economy: -12, happiness: -5 }, flavor: "Beauty waits. Walls don't." },
      { text: "Build the public works", effect: { happiness: 10, technology: 5, economy: -10 }, flavor: "A city its people love is a city they defend." }
    ]
  },
  {
    id: "arc002", category: "architecture",
    text: "An aging bridge connecting your two wealthiest districts has been deemed structurally unsound. Closing it will cost the city dearly.",
    choices: [
      { text: "Close it immediately — safety first", effect: { economy: -8, happiness: -5, technology: 3 }, flavor: "Trust erodes faster than stone." },
      { text: "Patch it and keep it open", effect: { economy: -3, population: -3 }, flavor: "A calculated risk on a crumbling foundation." },
      { text: "Build a new bridge alongside it", effect: { economy: -14, technology: 5, happiness: 5 }, flavor: "Expensive. Lasting." },
      { text: "Reroute trade — let it collapse naturally", effect: { economy: -5, happiness: -8 }, flavor: "Inevitable, just managed." }
    ]
  },
  {
    id: "arc003", category: "architecture",
    text: "A massive earthquake has struck the merchant quarter. Half the district is rubble. The other half is looting.",
    choices: [
      { text: "Prioritize rebuilding immediately", effect: { economy: -12, population: 5, happiness: 5 }, flavor: "A city rebuilt is a city recommitted." },
      { text: "Deploy military to stop the looting first", effect: { military: -5, economy: -5, happiness: -3 }, flavor: "Order before reconstruction." },
      { text: "Accept foreign aid and labor", effect: { economy: 3, military: -5, happiness: -3 }, flavor: "Gratitude is a debt that compounds." },
      { text: "Relocate the district entirely", effect: { economy: -10, technology: 5, population: -5 }, flavor: "Rebuild smarter, not just faster." }
    ]
  },

  // ─── JUSTICE ───
  {
    id: "jus001", category: "justice",
    text: "A beloved general stands accused of executing prisoners of war without trial. The evidence is overwhelming. The people are divided.",
    choices: [
      { text: "Court martial — full public trial", effect: { happiness: -5, military: -8, technology: 4 }, flavor: "Justice seen is justice believed." },
      { text: "Quietly demote and exile", effect: { military: -3, happiness: -5 }, flavor: "Shame without spectacle." },
      { text: "Pardon — he won you three wars", effect: { military: 6, happiness: -10 }, flavor: "The law bends for the indispensable." },
      { text: "Investigate further before deciding", effect: { technology: 3, happiness: -3 }, flavor: "Certainty before consequence." }
    ]
  },
  {
    id: "jus002", category: "justice",
    text: "The prisons are dangerously overcrowded. A reform council proposes releasing non-violent offenders with labor sentences instead.",
    choices: [
      { text: "Approve the reform fully", effect: { happiness: 8, economy: 5, military: -5 }, flavor: "Mercy as policy." },
      { text: "Pilot it in one district first", effect: { happiness: 3, technology: 3 }, flavor: "Careful reform outlasts reckless revolution." },
      { text: "Reject — crime must have consequence", effect: { happiness: -8, military: 3 }, flavor: "The law is only as strong as its enforcement." },
      { text: "Build more prisons instead", effect: { economy: -10, military: 4, happiness: -5 }, flavor: "Expansion as solution." }
    ]
  },
  {
    id: "jus003", category: "justice",
    text: "A merchant has been caught bribing three judges. He is also your largest tax contributor. The legal case is airtight.",
    choices: [
      { text: "Prosecute fully", effect: { economy: -8, happiness: 8, technology: 3 }, flavor: "No one buys the law here." },
      { text: "Settle quietly — fine and warning", effect: { economy: 5, happiness: -5 }, flavor: "Revenue over principle." },
      { text: "Nationalize his business as punishment", effect: { economy: 8, military: -3, happiness: -5 }, flavor: "The state absorbs the scandal." },
      { text: "Use him as an informant instead", effect: { technology: 6, military: 3, economy: 3 }, flavor: "A leash is worth more than a verdict." }
    ]
  },

  // ─── PHILOSOPHY ───
  {
    id: "phi001", category: "philosophy",
    text: "A growing movement argues that rulers derive authority from the people, not from divine right. The idea is spreading among the educated classes.",
    choices: [
      { text: "Embrace the philosophy publicly", effect: { happiness: 10, military: -5, technology: 4 }, flag: "embraced_philosophy", flavor: "A ruler loved is a ruler secure." },
      { text: "Allow private debate, not public speech", effect: { technology: 5, happiness: -4, military: -3 }, flavor: "Ideas contained are ideas controlled." },
      { text: "Suppress it — authority cannot be questioned", effect: { military: 5, happiness: -10, technology: -5 }, flavor: "Silence is not agreement." },
      { text: "Co-opt it — publish your own version", effect: { happiness: 5, technology: 3, economy: 3 }, flavor: "The best way to lead a movement is to get in front of it." }
    ]
  },
  {
    id: "phi002", category: "philosophy",
    text: "Your court philosopher argues that the purpose of civilization is the flourishing of the individual, not the glory of the state.",
    choices: [
      { text: "Agree — and reform laws accordingly", effect: { happiness: 10, military: -8, economy: 3 }, flavor: "The state serves, not rules." },
      { text: "Disagree publicly — the state is supreme", effect: { military: 5, happiness: -8 }, flavor: "Doctrine as governance." },
      { text: "Fund a rebuttal philosopher", effect: { technology: 6, economy: -5 }, flavor: "Ideas need competition." },
      { text: "Let the debate run — it sharpens thinking", effect: { technology: 4, happiness: 3 }, flavor: "A civilization that argues is a civilization that thinks." }
    ]
  },

  // ─── AGRICULTURE ───
  {
    id: "agr001", category: "agriculture",
    text: "A new farming technique promises double the yield but requires clearing the ancient forest on the western hills. The loggers are ready.",
    choices: [
      { text: "Clear the forest — feed the people", effect: { economy: 8, population: 6, happiness: -5 }, flavor: "Progress has a price. So does hunger." },
      { text: "Test it on a small plot first", effect: { economy: 3, technology: 4, population: -3 }, flavor: "Proof before commitment." },
      { text: "Find an alternative — less land, less yield", effect: { economy: -4, happiness: 5, technology: 3 }, flavor: "The forest has fed us longer than the field." },
      { text: "Reject it — the technique is unproven", effect: { happiness: 4 }, flavor: "Old roots hold longer than new promises." }
    ]
  },
  {
    id: "agr002", category: "agriculture",
    text: "Farmers in three provinces are refusing to pay the grain tax, citing a drought that halved their harvest. They are not wrong about the drought.",
    choices: [
      { text: "Waive the tax — they can't afford it", effect: { economy: -8, happiness: 10, population: 3 }, flavor: "Mercy earns what taxation cannot." },
      { text: "Reduce it by half", effect: { economy: -4, happiness: 5 }, flavor: "A compromise no one loves but everyone accepts." },
      { text: "Enforce collection — the treasury needs it", effect: { economy: 6, happiness: -12, population: -3 }, flavor: "The law applies in drought as in plenty." },
      { text: "Defer collection — collect double next harvest", effect: { economy: 3, happiness: -3 }, flavor: "Debt deferred is not debt forgiven." }
    ]
  },
  {
    id: "agr003", category: "agriculture",
    text: "A merchant proposes converting farmland to vineyards and orchards — luxury goods that fetch far higher prices but feed far fewer people.",
    choices: [
      { text: "Approve the conversion", effect: { economy: 10, population: -8, happiness: 3 }, flavor: "Wealth over sustenance." },
      { text: "Allow partial conversion only", effect: { economy: 5, population: -3 }, flavor: "Balance as policy." },
      { text: "Reject — food security is not negotiable", effect: { population: 4, happiness: 4, economy: -3 }, flavor: "A full stomach is a stable one." },
      { text: "Subsidize luxury farming in surplus regions only", effect: { economy: 6, technology: 4, economy: 3 }, flavor: "Geography as strategy." }
    ]
  },

  // ─── FOREIGN AFFAIRS ───
  {
    id: "for001", category: "foreign affairs",
    text: "A small neighboring city-state requests to be absorbed into your civilization peacefully. Their territory is valuable. Their people are proud.",
    choices: [
      { text: "Accept — grant full citizenship", effect: { population: 8, economy: 6, military: -3, happiness: -3 }, flavor: "Absorption is not always digestion." },
      { text: "Accept as a vassal state", effect: { economy: 8, military: 3, happiness: -5 }, flavor: "Power without partnership." },
      { text: "Negotiate a trade alliance instead", effect: { economy: 6, happiness: 3, military: -4 }, flavor: "Neighbors make better partners than subjects." },
      { text: "Decline — expansion brings instability", effect: { happiness: 4, military: 3 }, flavor: "The strongest borders are the ones you choose." }
    ]
  },
  {
    id: "for002", category: "foreign affairs",
    text: "Two rival empires are at war with each other. Both have sent envoys asking for your support. Both have offered generous terms.",
    choices: [
      { text: "Side with the stronger empire", effect: { military: 8, economy: 6, happiness: -5 }, flavor: "Power recognizes power." },
      { text: "Side with the weaker empire", effect: { economy: 8, happiness: 5, military: -5 }, flavor: "The underdog remembers its allies." },
      { text: "Declare neutrality and profit from both", effect: { economy: 12, military: -8, happiness: 3 }, flavor: "War is best observed from a distance." },
      { text: "Offer to mediate — broker the peace", effect: { happiness: 8, technology: 5, economy: -3 }, flavor: "The mediator inherits the gratitude of both sides." }
    ]
  },
  {
    id: "for003", category: "foreign affairs",
    text: "A refugee crisis at your border: fifty thousand people fleeing a collapsed neighboring state seek entry. Your border towns are overwhelmed.",
    choices: [
      { text: "Open the borders — absorb them", effect: { population: 10, economy: -8, happiness: -8 }, flag: "opened_borders", flavor: "The people you save become the people who build." },
      { text: "Controlled entry — skilled workers only", effect: { population: 4, economy: 3, technology: 4, happiness: -3 }, flavor: "Selection as compassion." },
      { text: "Establish refugee camps outside the border", effect: { economy: -5, happiness: -5, military: -3 }, flavor: "Containment is not a solution." },
      { text: "Close the border — your people first", effect: { military: 5, happiness: -10, economy: 3 }, flag: "closed_borders", flavor: "Every choice costs something." }
    ]
  },
  {
    id: "for004", category: "foreign affairs",
    text: "A foreign empire has gifted you a fully crewed warship — an extraordinary gesture. Your admirals suspect it may be equipped with listening devices.",
    choices: [
      { text: "Accept graciously", effect: { military: 8, economy: 3, technology: -3 }, flavor: "A gift horse you chose not to inspect." },
      { text: "Accept and have it swept for devices", effect: { military: 5, technology: 6 }, flavor: "Trust, then verify." },
      { text: "Return it with a counter-gift", effect: { economy: -5, happiness: 4, military: 3 }, flavor: "Diplomacy in kind." },
      { text: "Decline with polite suspicion", effect: { military: 3, happiness: 3, economy: -3 }, flavor: "The best gift is the one you didn't need to refuse." }
    ]
  },

  // ─── SCIENCE ───
  {
    id: "sci005", category: "science",
    text: "Your astronomers have calculated that a comet will pass close to the planet in three years. The mathematics are certain. The public reaction is not.",
    choices: [
      { text: "Publish the findings immediately", effect: { technology: 8, happiness: -8 }, flavor: "Truth, regardless of comfort." },
      { text: "Inform the council only", effect: { technology: 5, military: 3 }, flavor: "Managed knowledge." },
      { text: "Suppress it — panic serves no one", effect: { happiness: 5, technology: -5 }, flavor: "Sometimes the kindest act is silence." },
      { text: "Turn it into a celebratory event", effect: { happiness: 8, technology: -5, economy: 3 }, flavor: "Wonder, not dread." }
    ]
  },
  {
    id: "sci006", category: "science",
    text: "A rogue inventor has built a working prototype of a machine that could automate most manual labor — but would displace half the city's workforce.",
    choices: [
      { text: "Fund mass production", effect: { technology: 12, economy: 8, happiness: -10, population: -5 }, flavor: "Progress is always someone's disruption." },
      { text: "License it slowly over a decade", effect: { technology: 6, economy: 4, happiness: -3 }, flavor: "Managed revolution." },
      { text: "Buy and shelve it", effect: { economy: -5, technology: -3, happiness: 5 }, flavor: "The future can wait." },
      { text: "Nationalize the invention", effect: { technology: 8, economy: 5, happiness: -5 }, flavor: "The state owns the future." }
    ]
  },
  {
    id: "sci007", category: "science",
    text: "Physicians have discovered a treatment that cures a common illness — but requires ingredients only found in sacred groves protected by ancient law.",
    choices: [
      { text: "Override the law — harvest the groves", effect: { population: 8, happiness: -8, technology: 5 }, flavor: "The living matter more than the sacred." },
      { text: "Fund research into synthetic alternatives", effect: { economy: -8, technology: 10 }, flavor: "The long solution is usually the right one." },
      { text: "Limit the treatment to the critically ill", effect: { population: 3, happiness: -3 }, flavor: "Triage as policy." },
      { text: "Negotiate with the grove's guardians", effect: { happiness: 5, technology: 4, economy: -3 }, flavor: "Persuasion over force." }
    ]
  },

  // ─── INTRIGUE ───
  {
    id: "int004", category: "intrigue",
    text: "Your most trusted advisor has been secretly meeting with a faction seeking to limit your power. They haven't broken any laws — yet.",
    choices: [
      { text: "Confront them directly", effect: { military: 3, happiness: -5, technology: -3 }, flavor: "Trust broken in daylight." },
      { text: "Have them watched — gather evidence", effect: { technology: 6, military: 3, happiness: -4 }, flavor: "Patience before action." },
      { text: "Reassign them to a distant post", effect: { happiness: -3, military: 4 }, flavor: "Distance as solution." },
      { text: "Do nothing — loyalty is earned, not forced", effect: { happiness: 5, technology: 3 }, flavor: "The bird watched flies differently." }
    ]
  },
  {
    id: "int005", category: "intrigue",
    text: "A rumor spreads that the heir to the throne is not of royal blood. The rumor is false — but widely believed, and growing.",
    choices: [
      { text: "Publish documentation disproving it", effect: { happiness: -3, technology: 3, military: -3 }, flavor: "Truth against a tide." },
      { text: "Find and silence the rumor's source", effect: { military: 5, happiness: -8 }, flavor: "Cut the vine, not the fruit." },
      { text: "Declare the rumor treasonous", effect: { military: 8, happiness: -10 }, flavor: "Fear in place of legitimacy." },
      { text: "Ignore it — it will fade", effect: { happiness: -5, economy: -3 }, flavor: "Rumors ignored tend to calcify." }
    ]
  },

  // ─── ECONOMY ───
  {
    id: "ec008", category: "economy",
    text: "A foreign empire offers to buy mining rights to your southern mountains for a century. The sum is enormous. The mountains hold more than ore.",
    choices: [
      { text: "Sell the rights", effect: { economy: 14, military: -5, technology: -5 }, flag: "sold_mining_rights", flavor: "A century is someone else's problem." },
      { text: "Sell partial rights — retain strategic areas", effect: { economy: 7, military: -2 }, flavor: "Half a deal, half the risk." },
      { text: "Reject — sovereignty over wealth", effect: { military: 4, technology: 3 }, flavor: "Some prices are not prices." },
      { text: "Develop the mines yourself", effect: { economy: -8, technology: 6, population: -3 }, flavor: "Slow wealth, full ownership." }
    ]
  },
  {
    id: "ec009", category: "economy",
    text: "Your currency has been devalued by foreign speculators buying and dumping it en masse. Prices have doubled overnight.",
    choices: [
      { text: "Peg the currency to grain reserves", effect: { economy: -5, happiness: 5, technology: -3 }, flavor: "Stability through tangibility." },
      { text: "Flood the market — print more currency", effect: { economy: 8, happiness: -8, technology: -3 }, flavor: "Inflation as counterattack." },
      { text: "Expel foreign speculators", effect: { economy: -5, military: 5, happiness: 3 }, flag: "expelled_speculators", flavor: "Your market, your rules." },
      { text: "Let the market correct itself", effect: { economy: -3, technology: 4 }, flavor: "Hands off. Trust the mechanism." }
    ]
  },
  {
    id: "ec010", category: "economy",
    text: "Guild leaders demand exclusive trade licenses, threatening a strike that would shut the city for a month. Their leverage is real.",
    choices: [
      { text: "Grant the licenses", effect: { economy: 5, happiness: 5, technology: -5 }, flavor: "Peace purchased." },
      { text: "Negotiate partial concessions", effect: { economy: 3, happiness: 3, military: -3 }, flavor: "Half a loaf." },
      { text: "Break the guilds — bring in outside labor", effect: { economy: -5, happiness: -10, military: 5 }, flavor: "Short pain, long control." },
      { text: "Let the strike happen — outlast them", effect: { economy: -8, happiness: -8, military: 3 }, flavor: "Who blinks first." }
    ]
  },

  // ─── SOCIAL ───
  {
    id: "soc010", category: "social",
    text: "A new generation of artists is producing work that critiques the government openly — and it is selling faster than anything before it.",
    choices: [
      { text: "Embrace the criticism — commission them", effect: { happiness: 10, technology: 4, economy: 5 }, flavor: "A ruler unafraid of art is a ruler unafraid of truth." },
      { text: "Ignore it — it will peak and fade", effect: { happiness: -4, technology: 3, economy: 3 }, flavor: "Culture is not policy." },
      { text: "Censor the most inflammatory works", effect: { happiness: -8, military: 3, economy: -3 }, flavor: "The forbidden always sells better." },
      { text: "Buy the artists out — make them court artists", effect: { economy: -5, happiness: -3, technology: 5 }, flavor: "Capture the voice, control the message." }
    ]
  },
  {
    id: "soc011", category: "social",
    text: "A charismatic street preacher has gathered thousands, promising a simpler life outside the city walls. People are actually leaving.",
    choices: [
      { text: "Let them go — freedom of movement", effect: { population: -5, happiness: 5 }, flavor: "You cannot cage a people and call it civilization." },
      { text: "Arrest the preacher for incitement", effect: { military: 5, happiness: -10, population: -3 }, flavor: "Martyrs multiply faster than followers." },
      { text: "Meet the preacher — listen", effect: { happiness: 6, technology: 3 }, flavor: "The grievance is real even if the solution is not." },
      { text: "Improve city conditions — address the root", effect: { economy: -8, happiness: 8, population: 3 }, flavor: "People leave when staying offers less." }
    ]
  },
  {
    id: "soc012", category: "social",
    text: "The city's youth are joining a radical fraternity that glorifies the old warrior traditions. Membership has doubled in six months.",
    choices: [
      { text: "Channel it — create a military cadet program", effect: { military: 8, happiness: 3, economy: -3 }, flavor: "Energy directed is energy controlled." },
      { text: "Investigate the fraternity's leadership", effect: { technology: 5, military: 3 }, flavor: "Movements have patrons." },
      { text: "Ban the organization", effect: { military: -3, happiness: -8 }, flavor: "Suppression drives underground." },
      { text: "Ignore it — youthful enthusiasm fades", effect: { happiness: -3, military: -3 }, flavor: "Sometimes it does. Sometimes it doesn't." }
    ]
  },

  // ─── MILITARY ───
  {
    id: "mil008", category: "military",
    text: "Your general proposes a preemptive strike against a neighbor who has been quietly building up forces for three years. Strike now or wait.",
    choices: [
      { text: "Strike preemptively", effect: { military: 8, economy: -10, happiness: -8 }, flag: "preemptive_strike", flavor: "The first blow lands where it aims." },
      { text: "Mobilize defensively — show strength", effect: { military: 5, economy: -6 }, flavor: "The posture of war without the cost of it." },
      { text: "Open diplomatic channels", effect: { economy: 5, happiness: 3, military: -3 }, flavor: "The neighbor who explains themselves may not be an enemy." },
      { text: "Do nothing — intel may be wrong", effect: { economy: 3, military: -3 }, flavor: "Inaction is also a choice." }
    ]
  },
  {
    id: "mil009", category: "military",
    text: "Veteran soldiers returning from campaign are struggling to reintegrate. Crime among demobilized troops has risen sharply.",
    choices: [
      { text: "Establish veterans' programs and pensions", effect: { economy: -8, happiness: 8, military: 4 }, flag: "veteran_programs", flavor: "The war's cost continues after the fighting." },
      { text: "Redeploy them — keep them in service", effect: { military: 6, economy: -5, happiness: -3 }, flavor: "A soldier at rest is a soldier lost." },
      { text: "Fund resettlement in frontier territories", effect: { economy: -5, population: 4, military: 3 }, flavor: "Borders need people, people need purpose." },
      { text: "Let cities manage it locally", effect: { economy: 3, happiness: -8, military: -4 }, flavor: "Delegation as abdication." }
    ]
  },
  {
    id: "mil010", category: "military",
    text: "Your navy has captured three enemy merchant vessels loaded with luxury goods. Technically an act of war. Practically, an enormous windfall.",
    choices: [
      { text: "Sell the cargo — pocket the profit", effect: { economy: 12, military: -5, happiness: 3 }, flavor: "Spoils are their own justification." },
      { text: "Return the ships — deny the provocation", effect: { economy: -3, happiness: 5, military: 3 }, flavor: "Restraint as diplomacy." },
      { text: "Keep the ships — add them to the fleet", effect: { military: 8, economy: -3, happiness: -3 }, flavor: "A navy grown without cost." },
      { text: "Ransom the crew and cargo", effect: { economy: 8, military: 3, happiness: -5 }, flavor: "Profit without escalation. Probably." }
    ]
  },

  // ─── CULTURE ───
  {
    id: "cul006", category: "culture",
    text: "A traveling theatrical troupe wants to stage a play dramatizing your greatest historical defeat. The script is brilliant. The timing is awkward.",
    choices: [
      { text: "Allow it — history belongs to everyone", effect: { happiness: 8, technology: 4, military: -5 }, flavor: "Civilizations that can laugh at themselves last longest." },
      { text: "Allow a censored version", effect: { happiness: -4, economy: 3, technology: 3 }, flavor: "Art through a filter." },
      { text: "Commission a counter-play about the victory that followed", effect: { happiness: 5, economy: -5, military: 3 }, flavor: "Control the narrative by expanding it." },
      { text: "Ban it — defeats are not for entertainment", effect: { happiness: -8, military: 3 }, flavor: "Pride as policy." }
    ]
  },
  {
    id: "cul007", category: "culture",
    text: "A museum curator proposes returning a priceless artifact — taken in war two centuries ago — to its nation of origin. It has been the centerpiece of your national collection.",
    choices: [
      { text: "Return it unconditionally", effect: { happiness: 5, economy: -3, military: -3 }, flavor: "What was taken cannot become what was given." },
      { text: "Negotiate — ask for something in return", effect: { economy: 5, happiness: -3, technology: 3 }, flavor: "Gesture as transaction." },
      { text: "Refuse — it is part of your cultural heritage now", effect: { military: 4, happiness: -5, economy: 3 }, flavor: "Possession is its own argument." },
      { text: "Loan it indefinitely — retain legal ownership", effect: { economy: 3, happiness: 3, technology: 3 }, flavor: "A compromise both sides can accept." }
    ]
  },

  // ─── RELIGION ───
  {
    id: "rel004", category: "religion",
    text: "Two major religious sects within your borders have declared each other heretical. Violence has broken out in two cities. Both sects have loyal followers among your army.",
    choices: [
      { text: "Declare state neutrality — enforce peace by law", effect: { military: -5, happiness: -5, technology: 4 }, flavor: "The secular line is the only one they both cross." },
      { text: "Side with the majority sect", effect: { military: 5, happiness: -8 }, flavor: "Unity through imposition." },
      { text: "Convene a religious council — force dialogue", effect: { happiness: 5, technology: 3, economy: -5 }, flavor: "Agreement by exhaustion." },
      { text: "Expel both sects' most radical leaders", effect: { military: 3, happiness: -5, economy: -3 }, flavor: "Cut the head, leave the body." }
    ]
  },
  {
    id: "rel005", category: "religion",
    text: "The high priest has declared that a solar eclipse next month is a divine sign that the current ruler should step down. People are listening.",
    choices: [
      { text: "Publicly dismiss the prediction", effect: { happiness: -5, military: -3, technology: 3 }, flavor: "The sun does not vote." },
      { text: "Use the eclipse as a spectacle — reframe it", effect: { happiness: 8, economy: 5, technology: -5 }, flavor: "Turn their symbol into yours." },
      { text: "Arrest the high priest", effect: { military: 5, happiness: -12 }, flavor: "Martyrs are made, not born." },
      { text: "Consult the priest privately — find common ground", effect: { happiness: 5, technology: 3, military: -4 }, flavor: "The meeting no one sees is the one that works." }
    ]
  },

  // ─── DIPLOMACY ───
  {
    id: "dip006", category: "diplomacy",
    text: "A delegation arrives bearing a marriage proposal: their princess to your heir. The political alliance is significant. The families involved are complicated.",
    choices: [
      { text: "Accept — politics before sentiment", effect: { military: 6, economy: 6, happiness: -5 }, flavor: "Dynasties are built on inconvenient unions." },
      { text: "Decline politely", effect: { economy: -3, happiness: 4, military: -3 }, flavor: "A soft no is still a no." },
      { text: "Counter-propose a trade alliance instead", effect: { economy: 8, technology: 3, military: -3 }, flavor: "Partnership without entanglement." },
      { text: "Stall — let the terms be negotiated endlessly", effect: { technology: 3, economy: 3 }, flavor: "Delay as strategy." }
    ]
  },
  {
    id: "dip007", category: "diplomacy",
    text: "A once-hostile neighboring state has sent an envoy seeking peace. Their last three treaties with you were broken. By them.",
    choices: [
      { text: "Negotiate in good faith", effect: { happiness: 5, economy: 4, military: -5 }, flavor: "Trust extended is not trust guaranteed." },
      { text: "Negotiate — but demand reparations first", effect: { economy: 8, military: -3, happiness: -3 }, flavor: "Peace with a price." },
      { text: "Refuse until they demonstrate good faith", effect: { military: 5, happiness: -3 }, flavor: "Words are cheaper than acts." },
      { text: "Agree publicly, prepare privately", effect: { military: 5, technology: 4, happiness: -8 }, flavor: "Smile and sharpen." }
    ]
  },

  // ─── TECHNOLOGY ───
  {
    id: "tec008", category: "technology",
    text: "A mathematician has discovered a flaw in the encryption used for all state communications. It has likely been exploited for years.",
    choices: [
      { text: "Replace all systems immediately", effect: { technology: 8, economy: -10, military: -5 }, flavor: "The clean slate costs." },
      { text: "Quietly patch the flaw", effect: { technology: 5, military: 3, happiness: -4 }, flavor: "Fix without announcement." },
      { text: "Feed false information through the broken channel", effect: { military: 10, technology: 4 }, flavor: "A known leak can become a weapon." },
      { text: "Hire the mathematician to lead state security", effect: { technology: 8, economy: -5, military: 4 }, flavor: "Reward the person who tells you what you didn't want to know." }
    ]
  },
  {
    id: "tec009", category: "technology",
    text: "Artisans are protesting your decision to import superior foreign tools. They claim it will destroy their trade. The tools are twice as good.",
    choices: [
      { text: "Import anyway — efficiency wins", effect: { technology: 8, economy: 5, happiness: -8 }, flavor: "Better tools build better civilizations." },
      { text: "Subsidize artisans to adopt the new tools", effect: { economy: -8, technology: 6, happiness: 4 }, flavor: "Transition with support." },
      { text: "Restrict imports — protect domestic craft", effect: { economy: -3, happiness: 6, technology: -5 }, flavor: "The short game." },
      { text: "Fund local tool innovation instead", effect: { technology: 6, economy: -5, happiness: 3 }, flavor: "Invent your way out of the dilemma." }
    ]
  },

  // ─── EXPLORATION ───
  {
    id: "e006", category: "exploration",
    text: "Your cartographers have returned from the deep jungle with maps of a new civilization — one that has never heard of you. First contact must be made.",
    choices: [
      { text: "Send diplomats with gifts", effect: { happiness: 6, economy: 5, technology: 4 }, flavor: "The handshake before the handshake." },
      { text: "Send a military escort — project strength", effect: { military: 5, economy: -3, happiness: -3 }, flavor: "Power as introduction." },
      { text: "Send scholars — observe before engaging", effect: { technology: 8, economy: -3 }, flavor: "Curiosity before ambition." },
      { text: "Leave them be — contact changes both parties", effect: { happiness: 4 }, flavor: "The greatest gift is the one you don't give." }
    ]
  },
  {
    id: "e007", category: "exploration",
    text: "A sailor claims to have found a sea passage that would cut trade routes in half — but the route passes through waters claimed by three rival navies.",
    choices: [
      { text: "Fund a full expedition", effect: { economy: -10, technology: 6, military: -5 }, flavor: "Fortune does not reward caution." },
      { text: "Share the discovery — split the route", effect: { economy: 6, military: 3, happiness: 3 }, flavor: "A shared road is still a faster road." },
      { text: "Quietly test the route first", effect: { economy: -5, technology: 5, military: -3 }, flavor: "Proof before proclamation." },
      { text: "Sell the information to the highest bidder", effect: { economy: 10, military: -3, happiness: -5 }, flavor: "Discovery as commodity." }
    ]
  },

  // ─── NATURE ───
  {
    id: "nat007", category: "nature",
    text: "An unusual species of animal has begun nesting in your city's largest granary. They eat insects that would otherwise destroy the grain — but they also terrify the workers.",
    choices: [
      { text: "Protect the animals — they're useful", effect: { population: 4, economy: 4, happiness: -5 }, flavor: "Utility over comfort." },
      { text: "Relocate them carefully outside the city", effect: { economy: -4, technology: 3, happiness: 3 }, flavor: "Coexistence, at a distance." },
      { text: "Exterminate them", effect: { economy: -5, happiness: 5, population: -3 }, flavor: "Short-term calm, long-term cost." },
      { text: "Study them — maybe they have other uses", effect: { technology: 6, economy: 3 }, flavor: "Nature as research." }
    ]
  },
  {
    id: "nat008", category: "nature",
    text: "A river that supplies your city with fresh water is slowly being poisoned by upstream mining operations — operated by your own treasury.",
    choices: [
      { text: "Shut down the mines immediately", effect: { economy: -12, population: 5, happiness: 5 }, flavor: "Some costs are non-negotiable." },
      { text: "Fund clean-up technology — keep mining", effect: { economy: -8, technology: 8, population: 3 }, flavor: "Innovation as absolution." },
      { text: "Relocate the water supply — expensive but viable", effect: { economy: -10, population: 4, technology: 4 }, flavor: "Redirect, don't stop." },
      { text: "Ignore it — the effects take decades", effect: { economy: 6, population: -5, happiness: -5 }, flavor: "Someone else's problem." }
    ]
  },

  // ─── POLITICS ───
  {
    id: "pol006", category: "politics",
    text: "A proposal reaches your desk: establish an independent judiciary, fully insulated from your direct influence. It would permanently limit your control over legal outcomes.",
    choices: [
      { text: "Sign it — rule of law above all", effect: { happiness: 10, technology: 5, military: -5 }, flag: "independent_judiciary", flavor: "A ruler who creates limits creates legitimacy." },
      { text: "Sign a weakened version", effect: { happiness: 4, technology: 3 }, flavor: "Half the reform, half the loss of control." },
      { text: "Reject it — judicial independence is political cover for enemies", effect: { military: 5, happiness: -10 }, flavor: "Power retained is power exposed." },
      { text: "Delay indefinitely — study committees", effect: { technology: 3, happiness: -5 }, flavor: "Process as obstruction." }
    ]
  },
  {
    id: "pol007", category: "politics",
    text: "Your council is proposing term limits on regional governors who have held power for decades. Several are your closest allies.",
    choices: [
      { text: "Support the reform fully", effect: { happiness: 8, technology: 4, military: -5 }, flavor: "Institutions outlast individuals." },
      { text: "Grandfather current governors — apply to new ones only", effect: { happiness: 3, military: 3 }, flavor: "Change for everyone but the people in the room." },
      { text: "Reject — experienced governors are an asset", effect: { military: 5, happiness: -8 }, flavor: "Loyalty rewarded." },
      { text: "Let the governors vote on it", effect: { happiness: -5, technology: 3 }, flavor: "Turkeys voting on Thanksgiving." }
    ]
  },

  // ─── TRADE ───
  {
    id: "tra004", category: "trade",
    text: "A merchant consortium has built an entirely parallel economy in your southern ports — operating outside your tax system, but also outside your courts.",
    choices: [
      { text: "Integrate them — negotiate taxation", effect: { economy: 8, military: -3, happiness: 4 }, flavor: "Bring the shadow into the light." },
      { text: "Raid and dismantle the operation", effect: { economy: -3, military: 5, happiness: -5 }, flavor: "Force as regulation." },
      { text: "Tax the ports instead of the trade", effect: { economy: 5, technology: 3 }, flavor: "Indirect control is still control." },
      { text: "Leave it alone — it provides employment", effect: { economy: 4, population: 3, happiness: 3, military: -5 }, flavor: "Informal economies are economies." }
    ]
  },
  {
    id: "tra005", category: "trade",
    text: "The overland trade route that made your city wealthy has shifted — caravans now bypass you for a faster coastal route. Revenue has dropped 30% in a year.",
    choices: [
      { text: "Build a port — join the coastal route", effect: { economy: -12, technology: 5, population: 4 }, flavor: "Adapt or decline." },
      { text: "Reduce tariffs — make the overland route more attractive", effect: { economy: -4, happiness: 3 }, flavor: "Competition through concession." },
      { text: "Invest in road improvements", effect: { economy: -8, technology: 4, economy: 5 }, flavor: "Infrastructure as argument." },
      { text: "Diversify — become a producer, not just a waypoint", effect: { economy: -8, technology: 8, happiness: 3 }, flavor: "Routes move. What you make stays." }
    ]
  },

  // ══════════════════════════════════════════
  //  MORAL DILEMMAS
  //  No clean answer. Every choice costs something real.
  // ══════════════════════════════════════════

  {
    id: "mor001", category: "morality",
    text: "A child soldier — no older than twelve — was captured leading a raid that killed fourteen of your citizens. Under your law, he is an adult combatant. His commander sent him.",
    choices: [
      { text: "Apply the law — treat him as a combatant", effect: { military: 5, happiness: -8 }, flavor: "The law cannot be applied selectively without becoming meaningless." },
      { text: "Try him as a minor — lighter sentence", effect: { happiness: 3, military: -3 }, flavor: "He was a weapon before he was a person." },
      { text: "Release him — he was a victim too", effect: { happiness: 5, military: -8 }, flavor: "Mercy for the instrument, not the hand that wielded it." },
      { text: "Imprison and rehabilitate — make the story public", effect: { happiness: 4, technology: 4, military: -3 }, flavor: "The child becomes the argument against the war." }
    ]
  },
  {
    id: "mor002", category: "morality",
    text: "Your court physician can save the life of a wounded enemy general — the same general who ordered the massacre of a border village. He is unconscious and at your mercy.",
    choices: [
      { text: "Save him — he is a prisoner, not a target", effect: { happiness: 4, military: -5 }, flavor: "Healing the enemy is the hardest proof of principle." },
      { text: "Let him die — the village deserves justice", effect: { military: 5, happiness: -8 }, flavor: "Some call it justice. Some call it murder." },
      { text: "Save him to stand trial", effect: { technology: 5, happiness: 3, military: -3 }, flavor: "The living can be held accountable. The dead cannot." },
      { text: "Save him and use him as a bargaining piece", effect: { economy: 6, military: 3, happiness: -5 }, flavor: "Principle traded for pragmatism." }
    ]
  },
  {
    id: "mor003", category: "morality",
    text: "A whistleblower has leaked documents proving your treasury has been systematically underpaying laborers for a decade. The documents were obtained illegally. The facts are real.",
    choices: [
      { text: "Prosecute the whistleblower — the method matters", effect: { economy: 5, happiness: -10, technology: -3 }, flavor: "Process is the foundation of order. Even when it protects the wrong." },
      { text: "Pardon the whistleblower and fix the pay", effect: { economy: -8, happiness: 10, population: 3 }, flag: "pardoned_whistleblower", flavor: "The truth matters more than the means." },
      { text: "Fix the pay quietly — no comment on the leak", effect: { economy: -5, happiness: 5 }, flavor: "The outcome over the drama." },
      { text: "Deny everything — discredit the source", effect: { economy: 3, happiness: -12, technology: -5 }, flag: "suppressed_propaganda_truth", flavor: "Institutions defended by lies are institutions already failing." }
    ]
  },
  {
    id: "mor004", category: "morality",
    text: "A plague is spreading. You have enough medicine for your city — or half the medicine for your city and half for the refugee camp outside your walls. Both populations are dying.",
    choices: [
      { text: "Treat your citizens first — you have a duty to them", effect: { population: 6, happiness: 4, military: 3 }, flavor: "Every ruler draws a circle. Yours is your city." },
      { text: "Divide the medicine equally", effect: { population: -3, happiness: 3, economy: -3 }, flavor: "Half-saved on both sides. Half-lost on both sides." },
      { text: "Treat those most likely to survive — regardless of origin", effect: { population: 5, technology: 4, happiness: -5 }, flavor: "Triage is not cruelty. It is arithmetic." },
      { text: "Request emergency medicine from a neighbor — delay distributing", effect: { economy: -8, population: -3, happiness: -3 }, flavor: "The gamble on a third option." }
    ]
  },
  {
    id: "mor005", category: "morality",
    text: "Your most effective general wins battles through brutality — burning villages, taking hostages, breaking conventions of war. He has never lost. His methods horrify your advisors.",
    choices: [
      { text: "Keep him — winning matters most", effect: { military: 10, happiness: -10 }, flavor: "An undefeated army led by a monster is still undefeated." },
      { text: "Dismiss him — victory on those terms is defeat", effect: { military: -8, happiness: 8 }, flavor: "The kind of civilization you are is the civilization worth defending." },
      { text: "Reassign him to a post where his methods don't apply", effect: { military: 3, happiness: 3 }, flavor: "Use the tool without the price." },
      { text: "Put him on trial — publicly", effect: { military: -8, happiness: 10, technology: 4 }, flavor: "Accountability is more powerful than victory." }
    ]
  },
  {
    id: "mor006", category: "morality",
    text: "Your engineers have discovered that a bridge you built will likely collapse within five years. Rebuilding it will bankrupt two districts. Closing it will destroy the economy connecting them. Saying nothing means people will keep using it.",
    choices: [
      { text: "Disclose and close immediately", effect: { economy: -10, happiness: -5, technology: 3 }, flavor: "People have the right to know the risks they live with." },
      { text: "Quietly begin replacement — don't disclose yet", effect: { economy: -8, technology: 5 }, flavor: "Managed truth until the fix is ready." },
      { text: "Commission a second opinion — delay decision", effect: { technology: 4, economy: -3 }, flavor: "Certainty before sacrifice." },
      { text: "Reinforce it minimally and say nothing", effect: { economy: 3, population: -5, happiness: -8 }, flavor: "Bet against the math. People often do." }
    ]
  },
  {
    id: "mor007", category: "morality",
    text: "An innocent man has been convicted of a crime you know was committed by a loyal general. Overturning the verdict means destroying the general's career and losing a war ally.",
    choices: [
      { text: "Overturn the verdict — justice requires it", effect: { happiness: 8, military: -8, technology: 4 }, flavor: "One innocent imprisoned is one too many, regardless of the cost." },
      { text: "Secretly compensate the man — leave the verdict", effect: { economy: -5, happiness: -5 }, flavor: "A private wrong cannot undo a public one." },
      { text: "Wait for the general to retire — then overturn", effect: { military: 3, happiness: -8 }, flavor: "Justice deferred is justice denied. You defer it anyway." },
      { text: "Do nothing — the system ruled and the system stands", effect: { military: 5, happiness: -10, technology: -3 }, flavor: "The state protects itself. It does not always protect the right." }
    ]
  },
  {
    id: "mor008", category: "morality",
    text: "A dam you approved — against the advice of engineers — has failed. Three hundred people are dead. The engineers' warnings are in the record. The choice was yours.",
    choices: [
      { text: "Accept full public responsibility", effect: { happiness: 5, military: -3, economy: -5 }, flavor: "Accountability without deflection. It costs what it costs." },
      { text: "Blame the engineers — the advice was unclear", effect: { economy: 3, happiness: -12, technology: -8 }, flavor: "The deflection holds for a while. Then it doesn't." },
      { text: "Announce reforms and move forward", effect: { happiness: -3, technology: 5, economy: -3 }, flavor: "Action as apology." },
      { text: "Declare a national day of mourning — say nothing of fault", effect: { happiness: -5, economy: 3 }, flavor: "Grief without accountability is just theatre." }
    ]
  },
  {
    id: "mor009", category: "morality",
    text: "A terminally ill philosopher has publicly requested the right to end his life on his own terms. The law forbids it. Half the population supports him. The other half considers it sacrilege.",
    choices: [
      { text: "Legalize it — bodily autonomy is fundamental", effect: { happiness: 5, technology: 5, military: -5 }, flavor: "The state has no right to the last moments of a person's life." },
      { text: "Allow it privately — change nothing officially", effect: { happiness: 3, technology: 3 }, flavor: "Mercy through inaction." },
      { text: "Uphold the law — the state does not permit it", effect: { military: 4, happiness: -8 }, flavor: "The law reflects a value. Enforce it or abandon it." },
      { text: "Convene a public debate — defer the decision", effect: { technology: 4, happiness: -3 }, flavor: "The process is also a kind of answer." }
    ]
  },
  {
    id: "mor010", category: "morality",
    text: "Your soldiers discovered a cache of looted artworks in enemy territory — taken generations ago from a people your civilization once conquered. They now belong, legally, to you.",
    choices: [
      { text: "Return them to the people they were taken from", effect: { happiness: 6, economy: -3, military: -3 }, flavor: "Legal ownership and rightful ownership are not the same thing." },
      { text: "Keep them — they are war spoils under your law", effect: { military: 5, economy: 3, happiness: -5 }, flavor: "Your law, your terms." },
      { text: "Display them with full historical context", effect: { happiness: 4, technology: 4 }, flavor: "Truth as compromise." },
      { text: "Use them as diplomatic leverage in negotiations", effect: { economy: 6, happiness: -3, military: 3 }, flavor: "History as currency." }
    ]
  },
  {
    id: "mor011", category: "morality",
    text: "A foreign dignitary visiting your court has quietly asked for asylum. Granting it would insult his home nation — a nation you need for trade. Refusing may send him to his death.",
    choices: [
      { text: "Grant asylum — his life comes before trade", effect: { economy: -8, happiness: 8, military: -3 }, flavor: "Some prices cannot be negotiated." },
      { text: "Deny and deport — the treaty requires it", effect: { economy: 5, happiness: -10 }, flavor: "The state honors its commitments. Even this one." },
      { text: "Help him disappear — unofficially", effect: { economy: 3, happiness: 3, military: -3 }, flavor: "Plausible deniability as mercy." },
      { text: "Stall — pressure his home nation through back channels", effect: { economy: -3, technology: 4, military: 3 }, flavor: "Buy time. Use it." }
    ]
  },
  {
    id: "mor012", category: "morality",
    text: "You have discovered that a sacred religious text — the foundation of your civilization's faith — contains a passage that was forged three centuries ago to justify a land seizure. The scholars are certain.",
    choices: [
      { text: "Publish the findings — truth belongs to everyone", effect: { technology: 8, happiness: -12, military: -5 }, flavor: "The truth doesn't need to be comfortable to be necessary." },
      { text: "Share with religious leaders only — let them decide", effect: { happiness: -3, technology: 4 }, flavor: "Institutional truth-telling." },
      { text: "Suppress it — faith is more important than the forgery", effect: { happiness: 5, technology: -8 }, flavor: "What holds people together matters more than how it was built." },
      { text: "Reinterpret — frame the passage as metaphor", effect: { happiness: 3, technology: 3, military: -3 }, flavor: "Theology as damage control." }
    ]
  },
  {
    id: "mor013", category: "morality",
    text: "A prison informant gave you information that prevented a massacre — by fabricating evidence that sent three innocent men to prison. The men are still there. The massacre never happened.",
    choices: [
      { text: "Release the three men and prosecute the informant", effect: { happiness: 8, military: -5, economy: -3 }, flavor: "The outcome doesn't retroactively justify the method." },
      { text: "Quietly compensate the men — leave the informant free", effect: { economy: -5, happiness: -5 }, flavor: "A private wrong in exchange for a public good." },
      { text: "Keep them imprisoned — the city's safety required it", effect: { military: 5, happiness: -10 }, flavor: "Three lives against hundreds. The math is simple. The decision isn't." },
      { text: "Pardon the men, protect the informant's identity", effect: { happiness: 4, military: 3, economy: -3 }, flavor: "Half-justice." }
    ]
  },
  {
    id: "mor014", category: "morality",
    text: "Your census reveals that a minority group makes up 8% of the population but 60% of the prison population. The data is accurate. The causes are disputed.",
    choices: [
      { text: "Launch a full investigation into systemic causes", effect: { technology: 6, happiness: 3, economy: -5 }, flavor: "Data is not an answer. It is a question." },
      { text: "Reform sentencing — reduce the disparity by policy", effect: { happiness: 5, military: -5, economy: -3 }, flavor: "Outcomes first, causes second." },
      { text: "Attribute it to cultural factors — no action needed", effect: { military: 4, happiness: -8 }, flavor: "The explanation that requires nothing of you." },
      { text: "Fund community programs in affected areas", effect: { economy: -8, happiness: 6, population: 3 }, flavor: "Intervention before it becomes incarceration." }
    ]
  },
  {
    id: "mor015", category: "morality",
    text: "A beloved festival has been celebrated for five centuries — but historians have just proven it commemorates the founding massacre of a people your civilization displaced. The festival employs thousands.",
    choices: [
      { text: "Cancel it — you cannot celebrate atrocity", effect: { happiness: -10, economy: -5, technology: 4 }, flavor: "Some traditions are wounds dressed as celebrations." },
      { text: "Rebrand it — new name, same economic function", effect: { economy: 3, happiness: -5 }, flavor: "The aesthetic changes. The silence remains." },
      { text: "Reframe it as a day of remembrance for all", effect: { happiness: 3, technology: 4, economy: 3 }, flavor: "History acknowledged is history not repeated." },
      { text: "Keep it — history is complicated, the jobs are real", effect: { economy: 5, happiness: 3, military: -3 }, flavor: "Pragmatism over purity." }
    ]
  },
  {
    id: "mor016", category: "morality",
    text: "A scientist asks permission to test a life-saving drug on prisoners who volunteered — in exchange for reduced sentences. The drug could save thousands. The prisoners are desperate.",
    choices: [
      { text: "Approve it — they volunteered, they benefit", effect: { technology: 8, population: 4, happiness: -5 }, flavor: "Consent inside coercion is still consent. Mostly." },
      { text: "Refuse — coercion nullifies consent", effect: { technology: -3, happiness: 5 }, flavor: "The desperation of the offer is its own disqualification." },
      { text: "Allow it with independent ethics oversight", effect: { technology: 5, population: 3, economy: -3 }, flavor: "Process as protection." },
      { text: "Test on volunteers from the general population instead", effect: { technology: 4, economy: -5, happiness: 3 }, flavor: "Same science, different ethics." }
    ]
  },
  {
    id: "mor017", category: "morality",
    text: "Your forces have won a war. The enemy's general offers surrender — on the condition that his soldiers receive amnesty. Without amnesty, they will fight to the last man. Thousands more will die on both sides.",
    choices: [
      { text: "Accept the amnesty — end the killing", effect: { military: -5, happiness: 5, economy: 5 }, flag: "granted_amnesty", flavor: "The war ends when you choose to end it." },
      { text: "Reject — they committed war crimes that cannot be amnestied", effect: { military: 8, happiness: -5, economy: -8 }, flavor: "Accountability even at cost." },
      { text: "Accept for soldiers, not officers — split the offer", effect: { military: 3, happiness: 3, economy: 3 }, flavor: "Partial compromise." },
      { text: "Agree publicly — break the agreement after surrender", effect: { military: 10, happiness: -12, technology: -5 }, flavor: "Victory through betrayal. It works. It stains." }
    ]
  },
  {
    id: "mor018", category: "morality",
    text: "A drought has hit. Your city has water for six months. A neighboring city — one you have no treaty with — will run dry in two. Sharing means both cities face hardship. Not sharing means their children die first.",
    choices: [
      { text: "Share equally — no distinction between cities", effect: { population: -3, happiness: 3, economy: -5 }, flavor: "Proximity is not the only basis for obligation." },
      { text: "Share surplus only — protect your own supply first", effect: { population: -1, happiness: 3, economy: -3 }, flavor: "Your duty to your people first. Then what remains." },
      { text: "Offer water in exchange for labor rights", effect: { economy: 5, happiness: -5, population: 3 }, flavor: "Necessity as negotiation." },
      { text: "Keep everything — your people, your responsibility", effect: { population: 3, economy: 3, happiness: -8 }, flavor: "The circle drawn tightly." }
    ]
  },
  {
    id: "mor019", category: "morality",
    text: "You learn that your most popular general fabricated the intelligence that started the war — a war your civilization won at the cost of forty thousand lives. He is now a national hero.",
    choices: [
      { text: "Expose him — the dead deserve truth", effect: { military: -10, happiness: -5, technology: 5 }, flavor: "History belongs to the dead too." },
      { text: "Confront him privately — force his retirement", effect: { military: -5, happiness: 3 }, flavor: "Justice in shadow." },
      { text: "Do nothing — the war is over, the victory real", effect: { military: 6, happiness: -8 }, flavor: "You become complicit in the silence." },
      { text: "Commission a secret historical record — sealed for fifty years", effect: { technology: 6, happiness: -3 }, flavor: "Truth deferred is not truth buried." }
    ]
  },
  {
    id: "mor020", category: "morality",
    text: "A dying citizen has donated their entire fortune to your city — with one condition: the money funds a monument to a controversial historical figure your civilization considers a founding hero, others consider a tyrant.",
    choices: [
      { text: "Accept and build the monument as requested", effect: { economy: 10, happiness: -8 }, flavor: "A gift accepted on its terms." },
      { text: "Accept the money, build a different monument", effect: { economy: 8, happiness: -5, technology: -3 }, flavor: "The gift without the condition." },
      { text: "Refuse — the condition cannot be met", effect: { economy: -3, happiness: 4 }, flavor: "Some money costs too much." },
      { text: "Build it — with a plaque presenting both histories", effect: { economy: 8, happiness: 3, technology: 4 }, flavor: "The monument as conversation." }
    ]
  },
  {
    id: "mor021", category: "morality",
    text: "Your city's water supply is being privatized by a company that will provide better quality — but charge prices that will make water unaffordable for the poorest 20% of residents.",
    choices: [
      { text: "Block the privatization — water is a right", effect: { economy: -5, happiness: 8, population: 3 }, flavor: "Some things are too fundamental to have a price." },
      { text: "Allow it with a mandatory subsidy for the poor", effect: { economy: -3, happiness: 5, technology: 3 }, flavor: "The market, with a floor." },
      { text: "Allow it — better service for most is better than poor service for all", effect: { economy: 6, happiness: -8, population: -3 }, flavor: "The arithmetic of improvement." },
      { text: "Nationalize and improve quality yourself", effect: { economy: -10, population: 4, technology: 5 }, flavor: "The state as provider." }
    ]
  },
  {
    id: "mor022", category: "morality",
    text: "A powerful earthquake has buried a town. There are survivors in the rubble — but continuing the rescue risks your engineers' lives. After 72 hours, survival odds drop to near zero.",
    choices: [
      { text: "Continue rescue as long as there is any hope", effect: { population: 3, military: -5, happiness: 5 }, flavor: "We do not abandon people while there is breath." },
      { text: "Call it after 72 hours — protect the rescuers", effect: { military: 3, happiness: -8, population: -3 }, flavor: "The living cannot be sacrificed for the likely-dead." },
      { text: "Ask for volunteers only — no mandatory risk", effect: { population: 1, military: -3, happiness: 3 }, flavor: "Courage offered, not commanded." },
      { text: "Deploy military equipment — reduce human risk", effect: { military: -5, economy: -8, population: 4 }, flavor: "Machines first, people second." }
    ]
  },
  {
    id: "mor023", category: "morality",
    text: "A brilliant young scholar has produced groundbreaking research — using data stolen from a rival institution. The findings are genuine. The method was theft.",
    choices: [
      { text: "Suppress the research — stolen knowledge cannot be used", effect: { technology: -5, happiness: 4 }, flavor: "Process matters even when the result is good." },
      { text: "Publish it — the knowledge is real regardless of origin", effect: { technology: 10, happiness: -5, economy: 4 }, flavor: "Truth doesn't become false because of how it was found." },
      { text: "Prosecute the scholar, publish the research separately", effect: { technology: 6, happiness: -3, military: -3 }, flavor: "Both things can be true at once." },
      { text: "Let the rival institution decide what to do with it", effect: { technology: 4, happiness: 3 }, flavor: "Return the choice to the wronged party." }
    ]
  },
  {
    id: "mor024", category: "morality",
    text: "A rebel leader who killed hundreds of soldiers has turned himself in — citing the atrocities committed by your own forces as his justification. An investigation confirms: your forces did commit atrocities too.",
    choices: [
      { text: "Try both sides — no immunity for anyone", effect: { military: -8, happiness: 5, technology: 5 }, flavor: "The law is only impartial if it applies to you too." },
      { text: "Try the rebel, investigate your own forces separately", effect: { military: -3, happiness: 3, technology: 3 }, flavor: "Sequential justice." },
      { text: "Offer amnesty to both sides — close the chapter", effect: { military: 3, happiness: 5, economy: 4 }, flavor: "Peace before justice." },
      { text: "Try the rebel, shield your forces from prosecution", effect: { military: 8, happiness: -10 }, flavor: "Victory justice." }
    ]
  },
  {
    id: "mor025", category: "morality",
    text: "Your city's oldest neighborhood must be demolished to build housing for thousands of displaced families. The residents — many elderly — have lived there their entire lives.",
    choices: [
      { text: "Proceed — the many outweigh the few", effect: { population: 8, happiness: -8, economy: -5 }, flavor: "The arithmetic of displacement is still displacement." },
      { text: "Find an alternative site — it will cost more and take longer", effect: { population: 4, economy: -10, happiness: 4 }, flavor: "The harder right." },
      { text: "Build around the neighborhood — reduce demolition", effect: { population: 5, economy: -8, happiness: 3 }, flavor: "Compromise that fully satisfies no one." },
      { text: "Offer generous relocation — then proceed", effect: { population: 6, economy: -8, happiness: -3 }, flavor: "Compensation is not consent." }
    ]
  },
  {
    id: "mor026", category: "morality",
    text: "Intercepted communications reveal that a neutral nation has been secretly aiding your enemy — while publicly declaring neutrality. Exposing them will destabilize the region. Staying silent lets it continue.",
    choices: [
      { text: "Expose them publicly — let the region respond", effect: { military: 5, happiness: -3, economy: -5 }, flavor: "Silence about deception is a kind of complicity." },
      { text: "Confront them privately — demand they stop", effect: { military: 3, economy: 4 }, flavor: "Diplomacy before spectacle." },
      { text: "Use the information as leverage — say nothing public", effect: { economy: 8, military: 5, happiness: -5 }, flavor: "Blackmail in a suit." },
      { text: "Do nothing — stability is worth more than truth here", effect: { economy: 3, military: -3 }, flavor: "The calculation that keeps the peace." }
    ]
  },
  {
    id: "mor027", category: "morality",
    text: "Your city has one remaining dialysis machine. Two patients need it to survive: a young mother of three, and an elderly physician who has saved thousands of lives. You must choose.",
    choices: [
      { text: "The young mother — more life years remaining", effect: { population: 3, happiness: -5 }, flavor: "The utilitarian calculation. It does not feel like math." },
      { text: "The physician — his skills will save more lives", effect: { technology: 4, happiness: -5 }, flavor: "The instrumental calculation. It does not feel like ethics." },
      { text: "A lottery — neither you nor your council should decide this", effect: { happiness: 3, technology: 3 }, flavor: "Randomness as the only impartial judge." },
      { text: "Commission emergency procurement of a second machine", effect: { economy: -12, population: 3, happiness: 4 }, flavor: "Refuse the premise of the dilemma." }
    ]
  },
  {
    id: "mor028", category: "morality",
    text: "A court poet has written a truthful and devastating poem about the conditions in your city's poorest district — and read it publicly to great acclaim. You did not know the conditions were this bad.",
    choices: [
      { text: "Acknowledge the truth — begin reforms immediately", effect: { economy: -8, happiness: 8, population: 3 }, flavor: "The poem did its job. Now do yours." },
      { text: "Thank the poet privately, act slowly", effect: { economy: -3, happiness: 3 }, flavor: "Gratitude without urgency." },
      { text: "Discredit the poem — it is exaggerated for effect", effect: { happiness: -10, technology: -3 }, flavor: "The powerful have always called the truth an exaggeration." },
      { text: "Commission a report — investigate before acting", effect: { technology: 4, happiness: -3, economy: -3 }, flavor: "Process as delay." }
    ]
  },
  {
    id: "mor029", category: "morality",
    text: "Your intelligence service has obtained proof that an allied nation's leader is planning a genocide against a minority within their borders. Acting will break the alliance. Not acting means watching it happen.",
    choices: [
      { text: "Break the alliance — intervene", effect: { military: -8, happiness: 5, economy: -8 }, flavor: "Some things matter more than alliances." },
      { text: "Issue a private ultimatum — act if ignored", effect: { military: -3, happiness: 3, economy: -3 }, flavor: "One warning before the line." },
      { text: "Raise it in regional councils — build a coalition", effect: { military: -3, technology: 5, economy: -3 }, flavor: "Collective action over unilateral cost." },
      { text: "Do nothing — your own people come first", effect: { economy: 5, military: 3, happiness: -12 }, flavor: "The circle drawn. The price of it." }
    ]
  },
  {
    id: "mor030", category: "morality",
    text: "A dying emperor of an enemy civilization has asked to be buried in your city — the place of his birth, before his nation and yours went to war. His people have made no such request. Only he has.",
    choices: [
      { text: "Grant it — a dying man's wish transcends politics", effect: { happiness: 5, military: -3 }, flavor: "The enemy was also a person." },
      { text: "Refuse — he led forces that killed your people", effect: { military: 5, happiness: -5 }, flavor: "Death does not erase the choices of life." },
      { text: "Grant it privately — no ceremony, no public announcement", effect: { happiness: 3 }, flavor: "Mercy without spectacle." },
      { text: "Let his own people decide — forward the request to them", effect: { technology: 3, happiness: 3, military: -3 }, flavor: "Remove yourself from the decision entirely." }
    ]
  },

  {
    id: "mor031", category: "morality",
    text: "A famine threatens your eastern provinces. You have grain stored for war reserves — enough to end the famine entirely. Your generals warn that depleting reserves invites attack. People are dying now. The war is hypothetical.",
    choices: [
      { text: "Release the reserves — feed the people", effect: { population: 8, happiness: 8, military: -12 }, flavor: "A starving army cannot be defended anyway." },
      { text: "Release half — balance the risk", effect: { population: 4, happiness: 4, military: -5 }, flavor: "Neither the famine nor the war fully addressed." },
      { text: "Keep the reserves — buy grain from neighbors instead", effect: { economy: -10, population: 3, military: 3 }, flavor: "Security maintained. At a price." },
      { text: "Keep the reserves — the famine will resolve itself", effect: { military: 6, population: -8, happiness: -10 }, flavor: "It will not resolve itself." }
    ]
  },
  {
    id: "mor032", category: "morality",
    text: "A spy you sent into enemy territory has been captured. She is being tortured for information that, if revealed, will cost dozens of your soldiers their lives. You can negotiate her release — but it will take months she may not have.",
    choices: [
      { text: "Pursue diplomacy — refuse to abandon her", effect: { military: -5, happiness: 5 }, flavor: "You sent her. You owe her the effort." },
      { text: "Authorize a rescue mission — high risk", effect: { military: -8, happiness: 6 }, flavor: "Some debts are paid in blood." },
      { text: "Change the information she knows — render her useless to them", effect: { military: 5, technology: 4, happiness: -5 }, flavor: "Protect the mission. Accept what happens to her." },
      { text: "Disavow her — deny she was yours", effect: { military: 6, happiness: -10 }, flavor: "The institution survives. She may not." }
    ]
  },
  {
    id: "mor033", category: "morality",
    text: "Your most beloved public physician has been discovered to have falsified his credentials decades ago. He has no formal training. He has also saved hundreds of lives through instinct and observation. He is still practicing.",
    choices: [
      { text: "Revoke his license and prosecute", effect: { technology: 3, happiness: -8 }, flavor: "The credential exists because expertise matters." },
      { text: "Quietly retire him — keep the truth private", effect: { happiness: -3, technology: 3 }, flavor: "The institution protected. The lie preserved." },
      { text: "Test him formally — let results decide", effect: { technology: 5, happiness: 3 }, flavor: "What he knows matters more than how he learned it." },
      { text: "Grant a special dispensation — his record speaks", effect: { happiness: 5, technology: -3 }, flavor: "Outcomes over process." }
    ]
  },
  {
    id: "mor034", category: "morality",
    text: "A flood is coming. You have time to warn two villages — but issuing a public warning will trigger a panic that collapses the market and causes deaths in the city. The villages are poor. The city is wealthy. You cannot do both.",
    choices: [
      { text: "Warn the villages publicly — accept the panic", effect: { population: 5, economy: -8, happiness: -5 }, flavor: "The warning is owed to them." },
      { text: "Send quiet word to village leaders only", effect: { population: 3, economy: -3 }, flavor: "Managed disclosure." },
      { text: "Prioritize the city — stabilize, then warn", effect: { economy: 5, population: -6, happiness: -8 }, flavor: "The calculus of proximity." },
      { text: "Deploy military to evacuate villages — skip the warning", effect: { military: -5, population: 4, economy: -3 }, flavor: "Action instead of information." }
    ]
  },
  {
    id: "mor035", category: "morality",
    text: "An elderly war hero is publicly losing his mind — making incoherent speeches, naming state secrets, accusing allies of treachery that never occurred. The people revere him. The damage to diplomacy is real.",
    choices: [
      { text: "Retire him with full honors — privately manage his condition", effect: { military: 3, happiness: 3, economy: 3 }, flavor: "Dignity preserved. The problem contained." },
      { text: "Let him speak — the people deserve to see him as he is", effect: { happiness: -5, military: -5, technology: 3 }, flavor: "Honesty at cost." },
      { text: "Restrict his public access — frame it as security protocol", effect: { military: 4, happiness: -5 }, flavor: "The convenient explanation." },
      { text: "Ask his family to intervene", effect: { happiness: 4, military: -3 }, flavor: "Private solution to a public problem." }
    ]
  },
  {
    id: "mor036", category: "morality",
    text: "A cartographer has mapped a sea route that makes your city's port irrelevant — and offered to sell it to you exclusively before sharing it with the world. The price is his son's freedom. His son is convicted of murder.",
    choices: [
      { text: "Buy the map — release the son", effect: { economy: 8, technology: 6, happiness: -8 }, flavor: "Justice sold. The map is real." },
      { text: "Refuse — justice cannot be a transaction", effect: { happiness: 5, economy: -5 }, flavor: "The principle costs you the map." },
      { text: "Investigate the murder conviction first", effect: { technology: 4, happiness: 3, economy: -3 }, flavor: "Maybe the conviction was wrong. Maybe not." },
      { text: "Seize the map without dealing — he has no leverage", effect: { economy: 10, happiness: -10, technology: 3 }, flavor: "Power used because it can be." }
    ]
  },
  {
    id: "mor037", category: "morality",
    text: "Your treasury funded a mine that collapsed, killing forty workers. An internal report shows the safety failures were known and ignored to save money. The report is marked confidential. The families are asking questions.",
    choices: [
      { text: "Release the report and compensate families fully", effect: { economy: -10, happiness: 6, technology: 3 }, flavor: "The families deserve the truth they are already sensing." },
      { text: "Compensate families generously — keep the report sealed", effect: { economy: -8, happiness: 3 }, flavor: "Money without accountability." },
      { text: "Commission a new investigation — bury the first", effect: { economy: -3, happiness: -5, technology: -3 }, flavor: "Process as cover." },
      { text: "Deny liability — workers knew the risks", effect: { economy: 3, happiness: -12, technology: -5 }, flavor: "The defense that destroys the institution that makes it." }
    ]
  },
  {
    id: "mor038", category: "morality",
    text: "A young general disobeyed direct orders to hold position — and in doing so, saved three hundred soldiers from an ambush your command had unknowingly walked them into. Disobedience prevented a massacre. Disobedience is still disobedience.",
    choices: [
      { text: "Decorate him — the outcome justifies it", effect: { military: 6, happiness: 5 }, flavor: "Results are the final argument." },
      { text: "Formally reprimand him — then promote him", effect: { military: -4, happiness: 3, technology: 3 }, flavor: "The record reflects the rule. The outcome changes his rank." },
      { text: "Court martial — orders are orders", effect: { military: -5, happiness: -8 }, flavor: "The army that punishes the correct choice trains for obedience above survival." },
      { text: "Neither punish nor reward — let the ambiguity stand", effect: { military: 3 }, flavor: "The message sent is unclear. That may be the message." }
    ]
  },
  {
    id: "mor039", category: "morality",
    text: "A healer in your poorest district has been treating patients with remedies not approved by the state medical council. They are effective. They are also unregulated, and one patient died — though probably not from the treatment.",
    choices: [
      { text: "Shut her down — unregulated medicine is dangerous", effect: { technology: 4, happiness: -8 }, flavor: "The rule exists because deaths happen before the evidence does." },
      { text: "Fast-track her remedies through official review", effect: { technology: 6, economy: -5, happiness: 3 }, flavor: "Legitimize what works." },
      { text: "Let her continue — the poor have no other option", effect: { population: 4, happiness: 5, technology: -4 }, flavor: "The perfect is the enemy of the only available." },
      { text: "Investigate the one death — decide after", effect: { technology: 4, happiness: 3 }, flavor: "Evidence before verdict." }
    ]
  },
  {
    id: "mor040", category: "morality",
    text: "Your advisors recommend a trade embargo that would cripple a neighbor's economy and force political concessions. It would also cause widespread food shortages among their civilian population — people with no say in their government's decisions.",
    choices: [
      { text: "Impose the embargo — pressure the government", effect: { economy: 5, military: 5, happiness: -8 }, flavor: "Political pressure travels through civilian pain." },
      { text: "Impose partial restrictions — exclude food and medicine", effect: { economy: 3, military: 3, happiness: -3 }, flavor: "Pressure with a floor." },
      { text: "Reject the embargo — collective punishment is wrong", effect: { military: -5, happiness: 5 }, flavor: "The people are not the government." },
      { text: "Offer trade deals instead — incentivize change", effect: { economy: -4, happiness: 4, military: -3 }, flavor: "Carrots where sticks were planned." }
    ]
  },
  {
    id: "mor041", category: "morality",
    text: "Two of your most brilliant scholars are rivals. One has just died — and it emerges the other had been systematically stealing and publishing his work for years. The dead scholar has no family. His life's work will be lost if uncredited.",
    choices: [
      { text: "Publicly expose the plagiarist", effect: { technology: -5, happiness: 5 }, flavor: "The dead cannot defend their legacy. You can." },
      { text: "Quietly remove the plagiarist from his post", effect: { technology: -3, happiness: 3 }, flavor: "Justice without spectacle." },
      { text: "Posthumously restore credit to the dead scholar only", effect: { technology: 4, happiness: 4, economy: -3 }, flavor: "The record corrected. The thief left to history." },
      { text: "Do nothing — the work exists, the author doesn't", effect: { technology: 5, happiness: -5 }, flavor: "Pragmatic. Unjust. Pragmatic." }
    ]
  },
  {
    id: "mor042", category: "morality",
    text: "A prisoner has been on hunger strike for thirty days, demanding political recognition for his rebel cause. He will die within days. His cause has real grievances. His methods have cost lives.",
    choices: [
      { text: "Force-feed him — preserve his life against his will", effect: { military: 4, happiness: -8 }, flavor: "Keeping someone alive who is trying to die is its own violence." },
      { text: "Negotiate — meet some of his demands", effect: { happiness: 5, military: -5 }, flavor: "The hunger strike worked. That will be remembered." },
      { text: "Release him — let him die or live as he chooses", effect: { happiness: 3, military: -8 }, flavor: "Autonomy extended even to the enemy." },
      { text: "Let him die — martyrs are dangerous, but so is capitulation", effect: { military: 5, happiness: -10 }, flavor: "You chose. Now live with what he becomes." }
    ]
  },
  {
    id: "mor043", category: "morality",
    text: "Your city's oldest and most beloved tree — planted by the founder of the civilization, tended for three hundred years — is diseased and must come down. A surgeon believes she can save it, but the procedure will cost as much as feeding the poorest district for a year.",
    choices: [
      { text: "Fund the surgery — some things are beyond price", effect: { economy: -8, happiness: 8 }, flavor: "Civilizations need symbols. This is one." },
      { text: "Let it die with dignity — no special treatment", effect: { happiness: -5, economy: 3 }, flavor: "What grows also ends." },
      { text: "Feed the poor — plant a new tree", effect: { population: 4, happiness: 3, economy: -5 }, flavor: "Living people over living symbols." },
      { text: "Take cuttings — preserve the lineage, not the tree", effect: { happiness: 3, technology: 3 }, flavor: "Continuity without the cost." }
    ]
  },
  {
    id: "mor044", category: "morality",
    text: "A peace treaty ends a decade-long war — but requires releasing a war criminal your forces captured, as part of the prisoner exchange. Without his release, there is no treaty. With it, he returns to his country unpunished.",
    choices: [
      { text: "Release him — the war's end matters more", effect: { military: -5, economy: 5, happiness: 5 }, flavor: "Peace built on an injustice is still peace." },
      { text: "Refuse — impunity for war crimes ends future deterrence", effect: { military: 8, economy: -8, happiness: -5 }, flavor: "This peace ends. The precedent remains." },
      { text: "Demand a war crimes tribunal as part of the treaty terms", effect: { technology: 5, military: -3, economy: -3 }, flavor: "Justice embedded in the deal." },
      { text: "Release him — and publish everything he did", effect: { military: -3, happiness: 3, economy: 3 }, flavor: "Free in body. Condemned in record." }
    ]
  },
  {
    id: "mor045", category: "morality",
    text: "A philosopher argues that history will judge your civilization's treatment of animals — used for labor, food, and spectacle — as its defining moral failure, equivalent to how you now view the atrocities of prior eras.",
    choices: [
      { text: "Dismiss him — human welfare comes first", effect: { military: 3, happiness: -3 }, flavor: "Every age has its blind spots. This may be yours." },
      { text: "Fund research into alternatives — take it seriously", effect: { technology: 8, economy: -5 }, flavor: "The argument may be right. Prepare as if it is." },
      { text: "Reform the worst practices — not all at once", effect: { happiness: 4, economy: -3, technology: 3 }, flavor: "Incremental conscience." },
      { text: "Invite public debate — let the civilization decide", effect: { happiness: 3, technology: 4 }, flavor: "Moral progress usually starts as a fringe argument." }
    ]
  },
  {
    id: "mor046", category: "morality",
    text: "A brilliant but terminally ill general has requested to lead one final campaign — knowing he won't survive it. His tactical genius is real. His death is certain. His soldiers don't know either.",
    choices: [
      { text: "Approve it — honor his wish", effect: { military: 8, happiness: -8 }, flavor: "His life, his choice. His soldiers' lives are not." },
      { text: "Refuse — you cannot send men into battle under a dying commander", effect: { military: -3, happiness: 3 }, flavor: "His right ends where their risk begins." },
      { text: "Tell the soldiers — let them choose", effect: { military: -5, happiness: 4, technology: 3 }, flavor: "Transparency as respect." },
      { text: "Assign him as advisor — keep him from the front", effect: { military: 5, technology: 4, happiness: -4 }, flavor: "His mind, not his body." }
    ]
  },
  {
    id: "mor047", category: "morality",
    text: "An artist has created a work depicting your founding myth — but the painting shows the founding heroes as ordinary, frightened people who nearly turned back. It is the most technically brilliant work your civilization has produced. It destabilizes the myth.",
    choices: [
      { text: "Display it — great art tells uncomfortable truths", effect: { happiness: 5, technology: 5, military: -5 }, flavor: "A civilization confident enough to see itself clearly." },
      { text: "Purchase it privately — keep it from public display", effect: { economy: -5, technology: 3 }, flavor: "Preserved. Hidden." },
      { text: "Commission an official response painting", effect: { economy: -5, happiness: 3, technology: 3 }, flavor: "Counter-narrative as policy." },
      { text: "Burn it — some truths destabilize more than they illuminate", effect: { technology: -8, military: 5, happiness: -5 }, flavor: "The bonfire of the inconvenient." }
    ]
  },
  {
    id: "mor048", category: "morality",
    text: "Your city's prison holds a man who has been incarcerated for twenty years for a crime he maintains he did not commit. New evidence is ambiguous — not exonerating, not confirming. He has spent his entire adult life imprisoned.",
    choices: [
      { text: "Release him — twenty years is punishment enough regardless", effect: { happiness: 6, military: -3 }, flavor: "At some point the duration becomes its own injustice." },
      { text: "Order a full retrial with new evidence", effect: { technology: 5, happiness: 3, economy: -3 }, flavor: "Process over outcome." },
      { text: "Keep him imprisoned — ambiguous evidence cuts both ways", effect: { military: 3, happiness: -8 }, flavor: "The system made a choice. You're maintaining it." },
      { text: "Pardon him but don't exonerate — split the difference", effect: { happiness: 3, technology: -3 }, flavor: "Free but not cleared." }
    ]
  },
  {
    id: "mor049", category: "morality",
    text: "A new religion is spreading that preaches total pacifism — its followers will not fight, not even in self-defense. Among its first converts: thirty of your most elite soldiers.",
    choices: [
      { text: "Respect the conversion — discharge them honorably", effect: { military: -8, happiness: 6 }, flavor: "Conscience cannot be conscripted." },
      { text: "Prohibit service-age men from converting during wartime", effect: { military: 5, happiness: -8 }, flag: "banned_pacifist_religion", flavor: "The state's survival over individual belief." },
      { text: "Reassign them to non-combat roles", effect: { military: -3, happiness: 4 }, flavor: "Serve differently." },
      { text: "Meet with the religious leaders — negotiate exemptions", effect: { technology: 4, happiness: 4, military: -3 }, flavor: "Accommodation over confrontation." }
    ]
  },
  {
    id: "mor050", category: "morality",
    text: "You discover that your predecessor deliberately poisoned a river in enemy territory during a war that ended thirty years ago. Thousands of their people developed illnesses that persist today. No one alive ordered it. The cost of remediation would be enormous.",
    choices: [
      { text: "Acknowledge it publicly and begin remediation", effect: { economy: -12, happiness: 5, military: -5 }, flavor: "You didn't cause it. You inherited it. The obligation travels with the title." },
      { text: "Acknowledge it — offer symbolic compensation only", effect: { economy: -3, happiness: 3, military: -3 }, flavor: "Recognition without the full price." },
      { text: "Deny it — the records are sealed, no proof exists", effect: { economy: 3, military: 3, happiness: -8 }, flavor: "Denial deferred is evidence preserved." },
      { text: "Fund private medical aid — no official acknowledgment", effect: { economy: -6, population: 3, happiness: 3 }, flavor: "Help without admission." }
    ]
  },
  {
    id: "mor051", category: "morality",
    text: "A foreign child was found abandoned in your city — alone, unregistered, speaking no known language. Investigation shows she was trafficked and released when she became ill. She has recovered. No nation claims her.",
    choices: [
      { text: "Grant her citizenship — she is yours now", effect: { happiness: 6, economy: -3 }, flavor: "A person found is a person owed." },
      { text: "Place her with a family — informally, no legal status", effect: { happiness: 4 }, flavor: "Care without the paperwork." },
      { text: "House her in state care until origin is determined", effect: { technology: 3, economy: -3, happiness: -3 }, flavor: "Process as protection. Or delay." },
      { text: "Send a diplomatic inquiry to every neighboring nation", effect: { technology: 3, military: -3 }, flavor: "Due diligence. She waits while it proceeds." }
    ]
  },
  {
    id: "mor052", category: "morality",
    text: "Your civilization has been using a medicinal herb to near-extinction for three centuries. A new synthetic alternative exists but is ten times more expensive. The herb will be gone within a decade regardless of what you do. Continuing to harvest it employs thousands.",
    choices: [
      { text: "Immediately ban harvesting — protect what remains", effect: { economy: -8, technology: 3, happiness: -5 }, flavor: "What little remains deserves protection." },
      { text: "Fund transition to synthetic — subsidize workers", effect: { economy: -10, technology: 6, population: 3 }, flavor: "Change with a safety net." },
      { text: "Harvest until it's gone — it's already too late", effect: { economy: 5, population: -3, happiness: -5 }, flavor: "Hasten what is inevitable." },
      { text: "Attempt emergency cultivation and seed banks", effect: { economy: -6, technology: 8 }, flavor: "The last chance at reversal." }
    ]
  },
  {
    id: "mor053", category: "morality",
    text: "An assassin in your employ has been captured by a rival nation. He knows the names of every operative in your intelligence network. Under torture, he will eventually talk. He is asking you to have him killed before that happens.",
    choices: [
      { text: "Honor his request — protect the network", effect: { military: 6, technology: 4, happiness: -8 }, flavor: "He knew what he signed up for. So did you." },
      { text: "Attempt extraction — save him and the network", effect: { military: -8, technology: 3 }, flavor: "The promise implied by the contract." },
      { text: "Dismantle the network immediately — render his knowledge worthless", effect: { military: -6, technology: -5, happiness: 3 }, flavor: "Sacrifice the system. Save the man." },
      { text: "Deny any knowledge of him — he is on his own", effect: { military: 5, happiness: -10 }, flavor: "Deniability is the price of this work." }
    ]
  },
  {
    id: "mor054", category: "morality",
    text: "Your civilization's law requires executions to be public. A condemned man — who committed a terrible crime — has asked that his family be protected from witnessing it. The law does not allow exceptions. His family is present in the crowd.",
    choices: [
      { text: "Grant the exception — the law serves justice, not cruelty", effect: { happiness: 4, military: -3 }, flavor: "Mercy within the system." },
      { text: "Uphold the law — no exceptions regardless of circumstance", effect: { military: 5, happiness: -8 }, flavor: "The law's integrity requires uniformity." },
      { text: "Change the law after — apply it as written today", effect: { military: 3, happiness: -5, technology: 4 }, flavor: "Acknowledge the wrong. Complete the act." },
      { text: "Delay the execution — find a legal workaround", effect: { technology: 4, happiness: 3, military: -3 }, flavor: "The law has gaps if you look." }
    ]
  },
  {
    id: "mor055", category: "morality",
    text: "A highly effective propaganda program you authorized — using fabricated stories about enemy atrocities — successfully turned public opinion in favor of a war. The war was won. An investigation now confirms: the stories were lies. The people still believe them.",
    choices: [
      { text: "Disclose the fabrication — the people deserve the truth", effect: { technology: 5, happiness: -12, military: -5 }, flavor: "The truth about the lie is also a lie's victim." },
      { text: "Let the lie stand — the war is won, the truth changes nothing", effect: { military: 4, economy: 4, happiness: -5 }, flag: "suppressed_propaganda_truth", flavor: "The useful untruth." },
      { text: "Quietly begin correcting the record over years", effect: { technology: 4, happiness: -3 }, flavor: "The slow truth." },
      { text: "Prosecute those who implemented the program — not yourself", effect: { military: -3, happiness: -8, technology: 3 }, flavor: "Accountability pointed down." }
    ]
  },
  {
    id: "mor056", category: "morality",
    text: "A child prodigy — age nine — has developed a mathematical proof that could revolutionize military strategy. She doesn't understand what her work will be used for. Her parents have refused to allow military applications.",
    choices: [
      { text: "Respect the parents — the work stays civilian", effect: { technology: 5, happiness: 5, military: -5 }, flavor: "The child's gift does not belong to your war." },
      { text: "Acquire it through official channels — override the refusal", effect: { military: 10, technology: 5, happiness: -8 }, flavor: "State necessity over parental consent." },
      { text: "Wait until she is of age to decide for herself", effect: { technology: 3, military: -3 }, flavor: "The proof will still be true in nine years." },
      { text: "Fund her education broadly — let her direct her own work", effect: { technology: 8, economy: -5, happiness: 4 }, flavor: "The gift nurtured, not conscripted." }
    ]
  },
  {
    id: "mor057", category: "morality",
    text: "Your soldiers burned a village during a battle — believing it sheltered enemy combatants. It didn't. The commander made an honest mistake. Twenty-three civilians died. He has turned himself in and is awaiting your judgment.",
    choices: [
      { text: "Full court martial — honest mistakes cost lives", effect: { military: -8, happiness: 5, technology: 3 }, flavor: "Accountability regardless of intent." },
      { text: "Formal reprimand — mistake, not malice", effect: { military: -3, happiness: 3 }, flavor: "Intent matters to the sentence." },
      { text: "Honorable discharge — his record ends here", effect: { military: -5, happiness: 4 }, flavor: "Out of the army. Into the reckoning." },
      { text: "Full pardon — war is fog, errors happen", effect: { military: 5, happiness: -8 }, flavor: "The dead remain dead. The officer remains free." }
    ]
  },
  {
    id: "mor058", category: "morality",
    text: "A terminally ill former enemy — a man who gave decades of his life fighting against your civilization — has requested a small piece of land in your territory to die on. He says it was his village before the war. The records are unclear.",
    choices: [
      { text: "Grant it — let him die where he believes he was born", effect: { happiness: 5, military: -3 }, flavor: "Old men and their land." },
      { text: "Deny it — enemy combatants have no claim here", effect: { military: 4, happiness: -5 }, flavor: "Service to your civilization defines what is owed." },
      { text: "Investigate the land claim first — grant if valid", effect: { technology: 4, happiness: 3 }, flavor: "Truth before mercy." },
      { text: "Grant land nearby — close, but not the claim itself", effect: { happiness: 4, military: -3 }, flavor: "Approximate justice." }
    ]
  },
  {
    id: "mor059", category: "morality",
    text: "Your civilization's most celebrated explorer has just returned — claiming to have discovered new lands. Those lands are already inhabited by a complex society. His maps, if used, will bring settlers within a decade.",
    choices: [
      { text: "Suppress the maps — leave them in peace", effect: { technology: -5, happiness: 5, economy: -5 }, flavor: "Discovery is not ownership." },
      { text: "Announce the discovery — others will find it anyway", effect: { economy: 8, technology: 6, happiness: -5 }, flavor: "The tide cannot be unturned. At least you arrive first." },
      { text: "Send diplomats first — establish contact before settlers", effect: { technology: 5, happiness: 3, economy: -3 }, flavor: "Contact over conquest." },
      { text: "Commission a study — delay the decision", effect: { technology: 4 }, flavor: "The maps exist. The decision is postponed, not avoided." }
    ]
  },
  {
    id: "mor060", category: "morality",
    text: "You are dying. You have months left. Your chosen successor is capable but uncharismatic — the people will accept him but never love him. Your second choice would be loved by all but will likely undo your reforms within a decade. Only you know this.",
    choices: [
      { text: "Choose the capable one — legacy over popularity", effect: { technology: 6, happiness: -5, economy: 4 }, flavor: "The work matters more than the feeling about it." },
      { text: "Choose the beloved one — a people united is a people strong", effect: { happiness: 8, military: 4, technology: -5 }, flavor: "Love is its own kind of governance." },
      { text: "Share what you know — let the council decide", effect: { technology: 4, happiness: 3, economy: -4 }, flavor: "Transparency as your last act." },
      { text: "Write down the truth — seal it for ten years", effect: { technology: 5, happiness: 3, military: -4 }, flavor: "The dead hand guiding from the archive." }
    ]
  }

];

