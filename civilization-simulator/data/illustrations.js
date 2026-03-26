// ─────────────────────────────────────────
//  ENDING SVG ILLUSTRATIONS
//  Returns an HTML string with the scene SVG
// ─────────────────────────────────────────

const ENDING_ILLUSTRATIONS = {

  // 🔥 REBELLION — torch-carrying crowd, palace burning
  happiness_lose: `
  <div class="end-illustration ill-rebellion">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Moon obscured by smoke -->
      <circle cx="300" cy="40" r="22" fill="rgba(255,180,80,0.15)" />
      <circle cx="300" cy="40" r="14" fill="rgba(255,180,80,0.1)" />

      <!-- Palace silhouette burning -->
      <rect x="210" y="80" width="180" height="100" fill="#1a0800"/>
      <rect x="230" y="60" width="30" height="30" fill="#1a0800"/>
      <rect x="275" y="50" width="50" height="40" fill="#1a0800"/>
      <rect x="340" y="65" width="30" height="25" fill="#1a0800"/>
      <!-- windows glowing -->
      <rect x="238" y="90" width="12" height="14" fill="rgba(255,120,20,0.7)" rx="1"/>
      <rect x="260" y="90" width="12" height="14" fill="rgba(255,80,10,0.5)" rx="1"/>
      <rect x="285" y="85" width="14" height="16" fill="rgba(255,140,30,0.8)" rx="1"/>
      <rect x="310" y="90" width="12" height="14" fill="rgba(255,100,15,0.6)" rx="1"/>
      <rect x="345" y="88" width="12" height="14" fill="rgba(255,120,20,0.7)" rx="1"/>
      <!-- fire on roof -->
      <ellipse cx="250" cy="60" rx="10" ry="6" fill="rgba(255,100,20,0.7)"/>
      <ellipse cx="300" cy="50" rx="14" ry="8" fill="rgba(255,130,20,0.8)"/>
      <ellipse cx="355" cy="65" rx="8" ry="5" fill="rgba(255,90,15,0.6)"/>

      <!-- Buildings left -->
      <rect x="40" y="110" width="80" height="70" fill="#150a00"/>
      <rect x="55" y="95" width="20" height="20" fill="#150a00"/>
      <rect x="90" y="100" width="15" height="18" fill="#150a00"/>
      <!-- Buildings right -->
      <rect x="480" y="105" width="90" height="75" fill="#150a00"/>
      <rect x="495" y="88" width="22" height="22" fill="#150a00"/>
      <rect x="535" y="95" width="18" height="20" fill="#150a00"/>

      <!-- Ground -->
      <rect x="0" y="178" width="600" height="62" fill="#0d0500"/>

      <!-- Crowd silhouettes — people holding torches -->
      <!-- Person 1 -->
      <circle cx="60" cy="168" r="7" fill="#0a0400"/>
      <rect x="56" y="175" width="8" height="20" fill="#0a0400"/>
      <!-- torch -->
      <rect x="67" y="158" width="3" height="18" fill="#2a1500"/>
      <ellipse cx="68" cy="156" rx="5" ry="7" fill="rgba(255,140,20,0.9)"/>

      <!-- Person 2 -->
      <circle cx="110" cy="165" r="8" fill="#0a0400"/>
      <rect x="105" y="173" width="10" height="22" fill="#0a0400"/>
      <rect x="118" y="155" width="3" height="16" fill="#2a1500"/>
      <ellipse cx="119" cy="153" rx="6" ry="8" fill="rgba(255,100,10,0.85)"/>

      <!-- Person 3 (raised fist) -->
      <circle cx="160" cy="162" r="9" fill="#0a0400"/>
      <rect x="155" y="171" width="10" height="24" fill="#0a0400"/>
      <rect x="146" y="148" width="8" height="16" fill="#0a0400"/>

      <!-- Person 4 -->
      <circle cx="210" cy="167" r="7" fill="#0a0400"/>
      <rect x="206" y="174" width="8" height="20" fill="#0a0400"/>
      <rect x="216" y="157" width="3" height="16" fill="#2a1500"/>
      <ellipse cx="217" cy="155" rx="5" ry="7" fill="rgba(255,130,20,0.9)"/>

      <!-- Person 5 -->
      <circle cx="390" cy="166" r="8" fill="#0a0400"/>
      <rect x="385" y="174" width="10" height="22" fill="#0a0400"/>
      <rect x="396" y="155" width="3" height="18" fill="#2a1500"/>
      <ellipse cx="397" cy="153" rx="6" ry="8" fill="rgba(255,110,15,0.9)"/>

      <!-- Person 6 -->
      <circle cx="440" cy="164" r="7" fill="#0a0400"/>
      <rect x="436" y="171" width="8" height="20" fill="#0a0400"/>

      <!-- Person 7 -->
      <circle cx="490" cy="168" r="9" fill="#0a0400"/>
      <rect x="485" y="177" width="10" height="22" fill="#0a0400"/>
      <rect x="498" y="156" width="3" height="18" fill="#2a1500"/>
      <ellipse cx="499" cy="154" rx="6" ry="9" fill="rgba(255,120,20,0.85)"/>

      <!-- Person 8 -->
      <circle cx="545" cy="165" r="7" fill="#0a0400"/>
      <rect x="541" y="172" width="8" height="20" fill="#0a0400"/>
      <rect x="551" y="154" width="3" height="16" fill="#2a1500"/>
      <ellipse cx="552" cy="152" rx="5" ry="7" fill="rgba(255,100,10,0.8)"/>

      <!-- Ground glow from crowd torches -->
      <ellipse cx="300" cy="195" rx="280" ry="20" fill="rgba(180,60,10,0.12)"/>
    </svg>
  </div>`,

  // 💀 ECONOMY RUIN — empty vault, broken scale, scattered coins
  economy_lose: `
  <div class="end-illustration ill-economy-lose">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Vault arch background -->
      <path d="M150,240 L150,100 Q300,40 450,100 L450,240 Z" fill="rgba(20,14,4,0.8)"/>
      <path d="M160,240 L160,105 Q300,50 440,105 L440,240 Z" fill="rgba(10,7,2,0.9)" stroke="rgba(100,75,30,0.3)" stroke-width="1"/>

      <!-- Stone block texture lines -->
      <line x1="160" y1="140" x2="440" y2="140" stroke="rgba(80,60,20,0.2)" stroke-width="1"/>
      <line x1="160" y1="170" x2="440" y2="170" stroke="rgba(80,60,20,0.2)" stroke-width="1"/>
      <line x1="160" y1="200" x2="440" y2="200" stroke="rgba(80,60,20,0.2)" stroke-width="1"/>
      <line x1="230" y1="140" x2="230" y2="240" stroke="rgba(80,60,20,0.15)" stroke-width="1"/>
      <line x1="300" y1="130" x2="300" y2="240" stroke="rgba(80,60,20,0.15)" stroke-width="1"/>
      <line x1="370" y1="140" x2="370" y2="240" stroke="rgba(80,60,20,0.15)" stroke-width="1"/>

      <!-- Empty treasure chest (open, lid ajar) -->
      <rect x="220" y="155" width="160" height="60" fill="#1a1000" rx="4" stroke="rgba(100,70,20,0.5)" stroke-width="1.5"/>
      <rect x="215" y="148" width="170" height="20" fill="#241800" rx="3" stroke="rgba(120,85,25,0.5)" stroke-width="1.5" transform="rotate(-12, 300, 158)"/>
      <!-- chest lock broken -->
      <rect x="290" y="172" width="20" height="16" fill="#0a0800" rx="2" stroke="rgba(80,60,20,0.4)" stroke-width="1"/>
      <circle cx="300" cy="180" r="4" fill="none" stroke="rgba(100,75,30,0.4)" stroke-width="1.5"/>

      <!-- Broken scale of justice -->
      <line x1="300" y1="75" x2="300" y2="145" stroke="rgba(120,90,30,0.6)" stroke-width="2"/>
      <!-- crossbar -->
      <line x1="240" y1="95" x2="360" y2="95" stroke="rgba(120,90,30,0.6)" stroke-width="2"/>
      <!-- left pan (empty, tilted up) -->
      <line x1="240" y1="95" x2="235" y2="115" stroke="rgba(100,75,25,0.5)" stroke-width="1"/>
      <line x1="240" y1="95" x2="255" y2="115" stroke="rgba(100,75,25,0.5)" stroke-width="1"/>
      <path d="M232,115 Q245,122 258,115" fill="none" stroke="rgba(100,75,25,0.5)" stroke-width="1.5"/>
      <!-- right pan (heavy, tilted down) — broken chain -->
      <line x1="360" y1="95" x2="355" y2="130" stroke="rgba(100,75,25,0.5)" stroke-width="1" stroke-dasharray="3,3"/>
      <circle cx="355" cy="133" r="3" fill="rgba(100,75,25,0.4)"/>

      <!-- Scattered few coins on floor (mostly empty) -->
      <ellipse cx="195" cy="220" rx="8" ry="4" fill="rgba(120,90,20,0.35)"/>
      <ellipse cx="215" cy="228" rx="6" ry="3" fill="rgba(120,90,20,0.3)"/>
      <ellipse cx="390" cy="222" rx="7" ry="3.5" fill="rgba(120,90,20,0.3)"/>
      <ellipse cx="410" cy="215" rx="5" ry="2.5" fill="rgba(120,90,20,0.25)"/>

      <!-- Shaft of cold light from above -->
      <path d="M270,0 L330,0 L360,240 L240,240 Z" fill="rgba(200,180,100,0.03)"/>

      <!-- Cobwebs in corner -->
      <path d="M155,60 Q180,80 165,100" fill="none" stroke="rgba(150,130,80,0.2)" stroke-width="0.8"/>
      <path d="M155,60 Q175,70 185,90" fill="none" stroke="rgba(150,130,80,0.2)" stroke-width="0.8"/>
      <path d="M155,60 Q170,75 175,100" fill="none" stroke="rgba(150,130,80,0.2)" stroke-width="0.8"/>
    </svg>
  </div>`,

  // ⚔️ CONQUERED — broken gate, enemy banner, soldier silhouette
  military_lose: `
  <div class="end-illustration ill-military-lose">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Distant smoke columns -->
      <ellipse cx="120" cy="60" rx="18" ry="50" fill="rgba(60,30,20,0.25)"/>
      <ellipse cx="480" cy="70" rx="14" ry="40" fill="rgba(60,30,20,0.2)"/>
      <ellipse cx="300" cy="40" rx="25" ry="60" fill="rgba(60,30,20,0.15)"/>

      <!-- Broken city wall left -->
      <rect x="0" y="100" width="160" height="100" fill="#160804"/>
      <!-- crumble -->
      <polygon points="120,100 160,100 160,80 145,95 130,78 115,92" fill="#160804"/>
      <polygon points="0,100 50,100 50,85 35,95 20,80 5,90" fill="#160804"/>
      <!-- battlements -->
      <rect x="10" y="85" width="18" height="18" fill="#1a0a06"/>
      <rect x="38" y="90" width="15" height="14" fill="#1a0a06"/>
      <rect x="62" y="88" width="16" height="16" fill="#1a0a06"/>

      <!-- Broken gate in center -->
      <rect x="230" y="120" width="60" height="80" fill="#100600" opacity="0.5"/>
      <!-- gate planks broken -->
      <line x1="235" y1="130" x2="245" y2="190" stroke="rgba(80,40,15,0.8)" stroke-width="5"/>
      <line x1="258" y1="125" x2="250" y2="195" stroke="rgba(80,40,15,0.8)" stroke-width="5"/>
      <line x1="270" y1="122" x2="285" y2="185" stroke="rgba(80,40,15,0.6)" stroke-width="4"/>
      <!-- gate arch -->
      <path d="M220,200 L220,130 Q260,95 300,130 L300,200" fill="none" stroke="rgba(80,40,15,0.5)" stroke-width="3"/>

      <!-- Broken city wall right -->
      <rect x="300" y="110" width="300" height="100" fill="#160804"/>
      <polygon points="300,110 350,110 340,90 325,105 310,88" fill="#160804"/>
      <rect x="310" y="92" width="16" height="18" fill="#1a0a06"/>
      <rect x="338" y="95" width="14" height="15" fill="#1a0a06"/>
      <rect x="362" y="90" width="16" height="18" fill="#1a0a06"/>

      <!-- Ground rubble -->
      <rect x="0" y="198" width="600" height="42" fill="#0e0500"/>
      <!-- scattered stones -->
      <ellipse cx="180" cy="208" rx="12" ry="5" fill="#170900"/>
      <ellipse cx="420" cy="205" rx="10" ry="4" fill="#170900"/>
      <ellipse cx="320" cy="210" rx="8" ry="3" fill="#170900"/>
      <ellipse cx="100" cy="212" rx="14" ry="5" fill="#170900"/>

      <!-- Enemy general on horseback (silhouette) entering gate -->
      <!-- Horse body -->
      <ellipse cx="440" cy="175" rx="38" ry="18" fill="#080300"/>
      <!-- Horse head -->
      <ellipse cx="476" cy="162" rx="14" ry="10" fill="#080300"/>
      <line x1="483" y1="155" x2="490" y2="143" stroke="#080300" stroke-width="4"/>
      <!-- Horse legs -->
      <line x1="420" y1="190" x2="418" y2="215" stroke="#080300" stroke-width="4"/>
      <line x1="435" y1="192" x2="433" y2="218" stroke="#080300" stroke-width="4"/>
      <line x1="458" y1="191" x2="460" y2="216" stroke="#080300" stroke-width="4"/>
      <line x1="472" y1="188" x2="476" y2="214" stroke="#080300" stroke-width="4"/>
      <!-- Rider -->
      <ellipse cx="445" cy="152" rx="10" ry="12" fill="#080300"/>
      <circle cx="445" cy="140" r="8" fill="#080300"/>
      <!-- Banner/spear -->
      <line x1="450" y1="130" x2="452" y2="80" stroke="#0d0500" stroke-width="2.5"/>
      <polygon points="452,80 452,100 465,90" fill="rgba(140,20,20,0.7)"/>

      <!-- Dust cloud at hooves -->
      <ellipse cx="445" cy="215" rx="50" ry="8" fill="rgba(100,60,20,0.3)"/>
    </svg>
  </div>`,

  // 🌫️ LAST SILENCE — empty plaza, lone dog, empty fountain
  population_lose: `
  <div class="end-illustration ill-population-lose">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Distant buildings — dark, empty -->
      <rect x="20"  y="80"  width="60"  height="120" fill="#0c1018"/>
      <rect x="35"  y="65"  width="15"  height="20"  fill="#0c1018"/>
      <rect x="55"  y="70"  width="12"  height="18"  fill="#0c1018"/>
      <!-- dark windows — no light -->
      <rect x="28"  y="90"  width="10"  height="12"  fill="#070a0f" rx="1"/>
      <rect x="48"  y="90"  width="10"  height="12"  fill="#070a0f" rx="1"/>
      <rect x="28"  y="115" width="10"  height="12"  fill="#070a0f" rx="1"/>
      <rect x="48"  y="115" width="10"  height="12"  fill="#070a0f" rx="1"/>

      <rect x="520" y="85"  width="70"  height="115" fill="#0b0f16"/>
      <rect x="530" y="68"  width="18"  height="22"  fill="#0b0f16"/>
      <rect x="558" y="72"  width="14"  height="18"  fill="#0b0f16"/>
      <rect x="528" y="95"  width="10"  height="12"  fill="#060810" rx="1"/>
      <rect x="550" y="95"  width="10"  height="12"  fill="#060810" rx="1"/>
      <rect x="528" y="120" width="10"  height="12"  fill="#060810" rx="1"/>

      <!-- Wide empty plaza -->
      <rect x="0" y="195" width="600" height="45" fill="#0d1118"/>
      <!-- cobblestone suggestion -->
      <line x1="0" y1="205" x2="600" y2="205" stroke="rgba(30,40,55,0.4)" stroke-width="1"/>
      <line x1="0" y1="215" x2="600" y2="215" stroke="rgba(30,40,55,0.3)" stroke-width="1"/>
      <line x1="100" y1="195" x2="100" y2="240" stroke="rgba(30,40,55,0.25)" stroke-width="1"/>
      <line x1="200" y1="195" x2="200" y2="240" stroke="rgba(30,40,55,0.25)" stroke-width="1"/>
      <line x1="300" y1="195" x2="300" y2="240" stroke="rgba(30,40,55,0.2)" stroke-width="1"/>
      <line x1="400" y1="195" x2="400" y2="240" stroke="rgba(30,40,55,0.25)" stroke-width="1"/>
      <line x1="500" y1="195" x2="500" y2="240" stroke="rgba(30,40,55,0.25)" stroke-width="1"/>

      <!-- Dry fountain in center -->
      <ellipse cx="300" cy="200" rx="55" ry="14" fill="#0a0e14" stroke="rgba(40,55,80,0.3)" stroke-width="1.5"/>
      <ellipse cx="300" cy="198" rx="40" ry="9" fill="#0d1218"/>
      <!-- center pillar -->
      <rect x="296" y="170" width="8" height="30" fill="#0a0e14"/>
      <ellipse cx="300" cy="170" rx="14" ry="5" fill="#0a0e14" stroke="rgba(40,55,80,0.3)" stroke-width="1"/>
      <!-- no water — dry basin line -->
      <path d="M262,200 Q300,193 338,200" fill="none" stroke="rgba(30,45,65,0.4)" stroke-width="1"/>

      <!-- Lone dog crossing -->
      <!-- body -->
      <ellipse cx="155" cy="205" rx="20" ry="8" fill="#080c12"/>
      <!-- head -->
      <circle cx="174" cy="200" r="7" fill="#080c12"/>
      <!-- snout -->
      <ellipse cx="180" cy="202" rx="5" ry="3" fill="#080c12"/>
      <!-- ear -->
      <path d="M170,194 Q174,188 178,193" fill="#060a0f"/>
      <!-- tail -->
      <path d="M136,203 Q128,196 132,190" fill="none" stroke="#080c12" stroke-width="3"/>
      <!-- legs -->
      <line x1="148" y1="212" x2="146" y2="224" stroke="#080c12" stroke-width="3"/>
      <line x1="157" y1="213" x2="158" y2="225" stroke="#080c12" stroke-width="3"/>
      <line x1="166" y1="212" x2="168" y2="224" stroke="#080c12" stroke-width="3"/>

      <!-- A single bird on fountain edge -->
      <ellipse cx="340" cy="188" rx="6" ry="3" fill="#0a0e14"/>
      <circle cx="345" cy="186" r="3" fill="#0a0e14"/>
      <line x1="347" y1="188" x2="350" y2="191" stroke="#0a0e14" stroke-width="1.5"/>

      <!-- Fog layer at ground -->
      <rect x="0" y="185" width="600" height="25" fill="url(#fogGrad)" opacity="0.5"/>
      <defs>
        <linearGradient id="fogGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#182030" stop-opacity="0"/>
          <stop offset="100%" stop-color="#182030" stop-opacity="0.6"/>
        </linearGradient>
      </defs>

      <!-- Abandoned cloak on ground -->
      <path d="M420,195 Q435,192 445,198 Q440,205 425,203 Z" fill="#0a0e14"/>
    </svg>
  </div>`,

  // 🕯️ ASSASSINATED — dark chamber, overturned candle
  assassinated: `
  <div class="end-illustration ill-assassinated">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Dark room — heavy curtains -->
      <rect x="0"   y="0" width="120" height="240" fill="#040200"/>
      <rect x="480" y="0" width="120" height="240" fill="#040200"/>
      <!-- Curtain folds left -->
      <path d="M0,0 Q30,60 20,120 Q35,180 10,240 L0,240 Z" fill="#060300"/>
      <path d="M60,0 Q85,70 75,130 Q90,190 65,240 L120,240 L120,0 Z" fill="#050200"/>
      <!-- Curtain folds right -->
      <path d="M600,0 Q570,60 580,120 Q565,180 590,240 L600,240 Z" fill="#060300"/>
      <path d="M540,0 Q515,70 525,130 Q510,190 535,240 L480,240 L480,0 Z" fill="#050200"/>

      <!-- Stone floor -->
      <rect x="0" y="195" width="600" height="45" fill="#060402"/>
      <!-- floor tiles -->
      <line x1="0" y1="210" x2="600" y2="210" stroke="rgba(30,20,8,0.8)" stroke-width="1"/>
      <line x1="150" y1="195" x2="150" y2="240" stroke="rgba(30,20,8,0.8)" stroke-width="1"/>
      <line x1="300" y1="195" x2="300" y2="240" stroke="rgba(30,20,8,0.8)" stroke-width="1"/>
      <line x1="450" y1="195" x2="450" y2="240" stroke="rgba(30,20,8,0.8)" stroke-width="1"/>

      <!-- Table with overturned candle -->
      <rect x="240" y="155" width="120" height="45" fill="#0a0600" rx="2"/>
      <rect x="255" y="195" width="12" height="20" fill="#0a0600"/>
      <rect x="333" y="195" width="12" height="20" fill="#0a0600"/>
      <!-- overturned candle -->
      <rect x="270" y="148" width="12" height="32" fill="#1a1508" rx="2" transform="rotate(-80, 276, 164)"/>
      <!-- wax pool -->
      <ellipse cx="255" cy="156" rx="18" ry="6" fill="rgba(220,200,140,0.12)"/>
      <!-- dying flame (small, sideways) -->
      <ellipse cx="248" cy="152" rx="8" ry="4" fill="rgba(255,180,40,0.25)" transform="rotate(-20,248,152)"/>
      <!-- documents scattered -->
      <rect x="285" y="148" width="55" height="38" fill="#0e0a03" rx="1" transform="rotate(5, 312, 167)"/>
      <rect x="295" y="145" width="48" height="35" fill="#100c04" rx="1" transform="rotate(-8, 319, 162)"/>
      <!-- text lines on doc -->
      <line x1="298" y1="153" x2="335" y2="151" stroke="rgba(80,65,30,0.4)" stroke-width="1"/>
      <line x1="296" y1="158" x2="332" y2="156" stroke="rgba(80,65,30,0.3)" stroke-width="1"/>

      <!-- Shadow of figure in doorway (right) — menacing -->
      <path d="M510,60 Q525,65 522,120 Q528,155 518,195 L505,195 Q508,155 502,120 Q500,65 510,60 Z" fill="rgba(0,0,0,0.9)"/>
      <!-- figure head -->
      <ellipse cx="515" cy="58" rx="12" ry="14" fill="rgba(0,0,0,0.9)"/>
      <!-- arm raised with blade suggestion -->
      <path d="M522,90 Q545,75 550,60" fill="none" stroke="rgba(0,0,0,0.85)" stroke-width="8"/>
      <line x1="550" y1="60" x2="558" y2="46" stroke="rgba(80,80,90,0.5)" stroke-width="2"/>

      <!-- Candle glow radius on floor/wall -->
      <radialGradient id="candleGlow" cx="42%" cy="65%" r="30%">
        <stop offset="0%" stop-color="#c87820" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#c87820" stop-opacity="0"/>
      </radialGradient>
      <rect x="0" y="0" width="600" height="240" fill="url(#candleGlow)"/>
    </svg>
  </div>`,

  // 🌌 STARS — rocket ascending, cosmos
  technology_win: `
  <div class="end-illustration ill-technology-win">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Star field -->
      <circle cx="45"  cy="18"  r="1"   fill="rgba(255,255,255,0.9)"/>
      <circle cx="110" cy="8"   r="1.5" fill="rgba(200,220,255,0.8)"/>
      <circle cx="185" cy="22"  r="1"   fill="rgba(255,255,255,0.7)"/>
      <circle cx="250" cy="6"   r="1.2" fill="rgba(255,255,255,0.9)"/>
      <circle cx="320" cy="14"  r="1"   fill="rgba(200,200,255,0.8)"/>
      <circle cx="390" cy="5"   r="1.5" fill="rgba(255,255,255,0.7)"/>
      <circle cx="455" cy="20"  r="1"   fill="rgba(220,240,255,0.8)"/>
      <circle cx="520" cy="10"  r="1.2" fill="rgba(255,255,255,0.9)"/>
      <circle cx="570" cy="25"  r="1"   fill="rgba(255,255,255,0.6)"/>
      <circle cx="80"  cy="45"  r="1"   fill="rgba(255,255,255,0.5)"/>
      <circle cx="160" cy="50"  r="1.2" fill="rgba(200,220,255,0.6)"/>
      <circle cx="290" cy="40"  r="1"   fill="rgba(255,255,255,0.7)"/>
      <circle cx="430" cy="38"  r="1"   fill="rgba(255,255,255,0.6)"/>
      <circle cx="540" cy="48"  r="1.5" fill="rgba(200,200,255,0.7)"/>
      <!-- Milky way streak -->
      <path d="M0,30 Q150,20 300,35 Q450,50 600,25" fill="none" stroke="rgba(150,160,200,0.06)" stroke-width="20"/>

      <!-- Earth horizon at bottom -->
      <ellipse cx="300" cy="260" rx="350" ry="80" fill="rgba(10,30,60,0.7)"/>
      <ellipse cx="300" cy="255" rx="340" ry="72" fill="rgba(15,40,80,0.5)"/>
      <!-- atmosphere glow -->
      <path d="M0,220 Q150,190 300,195 Q450,190 600,220 L600,240 L0,240 Z" fill="rgba(20,80,160,0.2)"/>
      <path d="M0,230 Q150,205 300,210 Q450,205 600,230 L600,240 L0,240 Z" fill="rgba(30,100,200,0.15)"/>

      <!-- City lights on horizon -->
      <rect x="80"  y="225" width="3"  height="3"  fill="rgba(255,220,80,0.4)"  rx="1"/>
      <rect x="130" y="222" width="2"  height="2"  fill="rgba(255,200,60,0.35)" rx="1"/>
      <rect x="200" y="224" width="3"  height="3"  fill="rgba(255,220,80,0.4)"  rx="1"/>
      <rect x="380" y="223" width="3"  height="3"  fill="rgba(255,220,80,0.4)"  rx="1"/>
      <rect x="450" y="225" width="2"  height="2"  fill="rgba(255,200,60,0.3)"  rx="1"/>
      <rect x="500" y="222" width="3"  height="3"  fill="rgba(255,220,80,0.35)" rx="1"/>

      <!-- Rocket ascending -->
      <!-- exhaust trail -->
      <path d="M295,240 Q298,200 300,160 Q302,200 305,240" fill="rgba(80,160,255,0.15)"/>
      <path d="M297,240 Q299,210 300,180 Q301,210 303,240" fill="rgba(100,180,255,0.2)"/>
      <!-- exhaust flame -->
      <ellipse cx="300" cy="188" rx="8" ry="14" fill="rgba(120,200,255,0.35)"/>
      <ellipse cx="300" cy="184" rx="5" ry="9"  fill="rgba(180,230,255,0.45)"/>
      <!-- rocket body -->
      <rect x="292" y="130" width="16" height="50" fill="#c8d8e8" rx="3"/>
      <!-- nose cone -->
      <path d="M292,130 Q300,108 308,130 Z" fill="#d0dce8"/>
      <!-- fins -->
      <path d="M292,168 L282,185 L292,180 Z" fill="#b0c0d0"/>
      <path d="M308,168 L318,185 L308,180 Z" fill="#b0c0d0"/>
      <!-- window -->
      <circle cx="300" cy="148" r="5" fill="rgba(100,180,255,0.5)" stroke="rgba(180,210,230,0.6)" stroke-width="1"/>
      <!-- flag on rocket -->
      <line x1="300" y1="108" x2="300" y2="98" stroke="rgba(200,210,220,0.6)" stroke-width="1"/>
      <rect x="300" y="98" width="12" height="7" fill="rgba(200,151,42,0.7)" rx="1"/>
    </svg>
  </div>`,

  // 🪙 GOLDEN DOMINION — merchant city, coin rain
  economy_win: `
  <div class="end-illustration ill-economy-win">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Warm sky -->
      <!-- Distant city skyline -->
      <rect x="0"   y="120" width="40"  height="80"  fill="#1e1000"/>
      <rect x="10"  y="100" width="20"  height="24"  fill="#1e1000"/>
      <rect x="50"  y="110" width="55"  height="90"  fill="#241400"/>
      <rect x="60"  y="90"  width="18"  height="24"  fill="#241400"/>
      <rect x="85"  y="95"  width="14"  height="20"  fill="#241400"/>
      <rect x="115" y="105" width="70"  height="95"  fill="#2a1600"/>
      <rect x="125" y="80"  width="22"  height="28"  fill="#2a1600"/>
      <!-- dome -->
      <path d="M155,80 Q175,58 195,80 Z" fill="#2a1600"/>
      <rect x="175" y="80" width="20"  height="28"  fill="#2a1600"/>

      <rect x="400" y="108" width="65"  height="92"  fill="#2a1600"/>
      <rect x="412" y="85"  width="20"  height="26"  fill="#2a1600"/>
      <rect x="440" y="90"  width="16"  height="22"  fill="#2a1600"/>
      <rect x="470" y="115" width="50"  height="85"  fill="#241400"/>
      <rect x="480" y="95"  width="18"  height="24"  fill="#241400"/>
      <rect x="530" y="108" width="70"  height="92"  fill="#1e1000"/>
      <rect x="545" y="88"  width="16"  height="24"  fill="#1e1000"/>

      <!-- Grand market in center -->
      <rect x="200" y="130" width="200" height="110" fill="#2e1800"/>
      <!-- columns -->
      <rect x="210" y="110" width="10" height="130" fill="#321c00"/>
      <rect x="240" y="118" width="10" height="122" fill="#321c00"/>
      <rect x="270" y="108" width="10" height="132" fill="#321c00"/>
      <rect x="300" y="108" width="10" height="132" fill="#321c00"/>
      <rect x="330" y="118" width="10" height="122" fill="#321c00"/>
      <rect x="360" y="110" width="10" height="130" fill="#321c00"/>
      <!-- pediment -->
      <path d="M200,110 Q300,82 400,110 Z" fill="#2e1800"/>
      <!-- golden dome -->
      <path d="M250,110 Q300,78 350,110 Z" fill="#7a5000"/>
      <path d="M260,110 Q300,84 340,110 Z" fill="#9a6800"/>
      <!-- windows lit golden -->
      <rect x="222" y="150" width="14" height="18" fill="rgba(255,180,40,0.5)" rx="1"/>
      <rect x="252" y="148" width="14" height="18" fill="rgba(255,160,30,0.4)" rx="1"/>
      <rect x="282" y="145" width="14" height="18" fill="rgba(255,190,50,0.55)" rx="1"/>
      <rect x="312" y="145" width="14" height="18" fill="rgba(255,170,35,0.5)" rx="1"/>
      <rect x="342" y="148" width="14" height="18" fill="rgba(255,180,40,0.45)" rx="1"/>
      <rect x="372" y="150" width="14" height="18" fill="rgba(255,150,25,0.4)" rx="1"/>

      <!-- Falling gold coins -->
      <ellipse cx="80"  cy="55"  rx="7" ry="4"  fill="rgba(200,150,30,0.65)" transform="rotate(-20,80,55)"/>
      <ellipse cx="150" cy="35"  rx="6" ry="3.5" fill="rgba(210,160,35,0.55)" transform="rotate(15,150,35)"/>
      <ellipse cx="220" cy="62"  rx="7" ry="4"  fill="rgba(200,150,30,0.6)"  transform="rotate(-10,220,62)"/>
      <ellipse cx="340" cy="45"  rx="8" ry="4.5" fill="rgba(215,165,38,0.7)" transform="rotate(25,340,45)"/>
      <ellipse cx="420" cy="30"  rx="6" ry="3.5" fill="rgba(200,155,32,0.55)" transform="rotate(-15,420,30)"/>
      <ellipse cx="500" cy="58"  rx="7" ry="4"  fill="rgba(210,160,35,0.6)"  transform="rotate(10,500,58)"/>
      <ellipse cx="560" cy="40"  rx="6" ry="3.5" fill="rgba(200,150,30,0.5)" transform="rotate(-25,560,40)"/>
      <ellipse cx="120" cy="80"  rx="5" ry="3"  fill="rgba(200,150,30,0.4)"  transform="rotate(20,120,80)"/>
      <ellipse cx="460" cy="75"  rx="6" ry="3.5" fill="rgba(210,160,35,0.45)" transform="rotate(-5,460,75)"/>

      <!-- Ground / plaza -->
      <rect x="0" y="200" width="600" height="40" fill="#1e1000"/>
      <!-- golden ground glow -->
      <ellipse cx="300" cy="220" rx="200" ry="15" fill="rgba(150,100,20,0.2)"/>

      <!-- Merchant figures on street -->
      <circle cx="170" cy="192" r="6"  fill="#1a0e00"/>
      <rect x="166" y="198" width="8" height="16" fill="#1a0e00"/>
      <circle cx="430" cy="190" r="7"  fill="#1a0e00"/>
      <rect x="425" y="197" width="9" height="18" fill="#1a0e00"/>
      <!-- cart suggestion -->
      <rect x="438" y="200" width="25" height="12" fill="#1a0e00" rx="2"/>
      <circle cx="443" cy="213" r="4" fill="#1a0e00"/>
      <circle cx="458" cy="213" r="4" fill="#1a0e00"/>
    </svg>
  </div>`,

  // 🕊️ UTOPIA — dawn, open gates, people celebrating
  happiness_win: `
  <div class="end-illustration ill-happiness-win">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Dawn sun rising -->
      <circle cx="300" cy="210" r="90" fill="rgba(80,180,130,0.12)"/>
      <circle cx="300" cy="210" r="60" fill="rgba(80,180,130,0.1)"/>
      <circle cx="300" cy="210" r="35" fill="rgba(100,200,150,0.15)"/>
      <!-- sun rays -->
      <line x1="300" y1="120" x2="300" y2="95"  stroke="rgba(80,180,130,0.2)"  stroke-width="2"/>
      <line x1="340" y1="130" x2="356" y2="110" stroke="rgba(80,180,130,0.15)" stroke-width="2"/>
      <line x1="260" y1="130" x2="244" y2="110" stroke="rgba(80,180,130,0.15)" stroke-width="2"/>
      <line x1="355" y1="155" x2="375" y2="142" stroke="rgba(80,180,130,0.12)" stroke-width="1.5"/>
      <line x1="245" y1="155" x2="225" y2="142" stroke="rgba(80,180,130,0.12)" stroke-width="1.5"/>
      <line x1="365" y1="185" x2="390" y2="180" stroke="rgba(80,180,130,0.1)"  stroke-width="1.5"/>
      <line x1="235" y1="185" x2="210" y2="180" stroke="rgba(80,180,130,0.1)"  stroke-width="1.5"/>

      <!-- City with open gates -->
      <!-- walls -->
      <rect x="0"   y="120" width="210" height="100" fill="#001a12"/>
      <rect x="390" y="120" width="210" height="100" fill="#001a12"/>
      <!-- battlements left -->
      <rect x="5"   y="105" width="18" height="18" fill="#002018"/>
      <rect x="30"  y="108" width="16" height="15" fill="#002018"/>
      <rect x="55"  y="105" width="18" height="18" fill="#002018"/>
      <rect x="80"  y="108" width="16" height="15" fill="#002018"/>
      <rect x="105" y="105" width="18" height="18" fill="#002018"/>
      <rect x="130" y="108" width="16" height="15" fill="#002018"/>
      <rect x="155" y="105" width="18" height="18" fill="#002018"/>
      <rect x="180" y="108" width="16" height="15" fill="#002018"/>
      <!-- battlements right -->
      <rect x="395" y="105" width="18" height="18" fill="#002018"/>
      <rect x="420" y="108" width="16" height="15" fill="#002018"/>
      <rect x="445" y="105" width="18" height="18" fill="#002018"/>
      <rect x="470" y="108" width="16" height="15" fill="#002018"/>
      <rect x="495" y="105" width="18" height="18" fill="#002018"/>
      <rect x="520" y="108" width="16" height="15" fill="#002018"/>
      <rect x="545" y="105" width="18" height="18" fill="#002018"/>
      <rect x="572" y="108" width="16" height="15" fill="#002018"/>

      <!-- Open gate arch -->
      <path d="M210,220 L210,128 Q300,90 390,128 L390,220" fill="rgba(0,30,22,0.8)" stroke="rgba(60,140,100,0.3)" stroke-width="2"/>
      <!-- gate open (swung back) — just frame -->
      <rect x="212" y="128" width="12" height="92" fill="#001a12" rx="2"/>
      <rect x="376" y="128" width="12" height="92" fill="#001a12" rx="2"/>

      <!-- Light streaming through gate -->
      <path d="M222,130 Q300,108 376,130 L376,220 Q300,200 222,220 Z" fill="rgba(80,180,130,0.06)"/>

      <!-- Ground -->
      <rect x="0" y="210" width="600" height="30" fill="#001408"/>
      <!-- path -->
      <path d="M240,240 Q300,215 360,240" fill="rgba(0,40,28,0.5)"/>

      <!-- Celebratory people -->
      <circle cx="255" cy="198" r="7"  fill="#001a12"/>
      <rect x="251" y="205" width="8" height="18" fill="#001a12"/>
      <!-- arms raised -->
      <line x1="251" y1="210" x2="242" y2="200" stroke="#001a12" stroke-width="3"/>
      <line x1="259" y1="210" x2="268" y2="200" stroke="#001a12" stroke-width="3"/>

      <circle cx="310" cy="194" r="8"  fill="#001a12"/>
      <rect x="305" y="202" width="10" height="20" fill="#001a12"/>
      <line x1="305" y1="208" x2="295" y2="197" stroke="#001a12" stroke-width="3"/>
      <line x1="315" y1="208" x2="325" y2="197" stroke="#001a12" stroke-width="3"/>

      <circle cx="355" cy="199" r="7"  fill="#001a12"/>
      <rect x="351" y="206" width="8" height="18" fill="#001a12"/>
      <line x1="351" y1="211" x2="342" y2="201" stroke="#001a12" stroke-width="3"/>

      <!-- Birds in sky -->
      <path d="M80,55 Q88,50 95,55"  fill="none" stroke="rgba(80,180,130,0.4)" stroke-width="1.5"/>
      <path d="M105,40 Q113,35 120,40" fill="none" stroke="rgba(80,180,130,0.35)" stroke-width="1.5"/>
      <path d="M480,48 Q488,43 495,48" fill="none" stroke="rgba(80,180,130,0.35)" stroke-width="1.5"/>
      <path d="M510,62 Q518,57 525,62" fill="none" stroke="rgba(80,180,130,0.3)"  stroke-width="1.5"/>
    </svg>
  </div>`,

  // 👑 UNRIVALED EMPIRE — army marching, banners flying
  military_win: `
  <div class="end-illustration ill-military-win">
    <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">
      <!-- Dramatic sky with clouds of dust/glory -->
      <ellipse cx="150" cy="60" rx="80" ry="30" fill="rgba(80,50,15,0.2)"/>
      <ellipse cx="450" cy="50" rx="90" ry="25" fill="rgba(80,50,15,0.15)"/>
      <ellipse cx="300" cy="40" rx="100" ry="20" fill="rgba(60,40,10,0.1)"/>

      <!-- Distant conquered city -->
      <rect x="180" y="100" width="240" height="100" fill="#180a00"/>
      <rect x="195" y="80"  width="25" height="24"  fill="#180a00"/>
      <rect x="235" y="72"  width="18" height="30"  fill="#180a00"/>
      <rect x="270" y="68"  width="60" height="36"  fill="#1e0e00"/>
      <!-- throne spire -->
      <rect x="293" y="52"  width="14" height="20"  fill="#1e0e00"/>
      <path d="M290,52 Q300,38 310,52 Z" fill="#1e0e00"/>
      <rect x="330" y="75"  width="20" height="28"  fill="#180a00"/>
      <rect x="365" y="80"  width="25" height="24"  fill="#180a00"/>
      <!-- enemy standard replaced -->
      <line x1="300" y1="38" x2="300" y2="22" stroke="rgba(160,100,20,0.6)" stroke-width="2"/>
      <polygon points="300,22 300,34 316,28" fill="rgba(200,151,42,0.7)"/>

      <!-- Ground -->
      <rect x="0" y="195" width="600" height="45" fill="#120800"/>
      <!-- dust trail -->
      <ellipse cx="300" cy="210" rx="260" ry="10" fill="rgba(80,50,15,0.2)"/>

      <!-- Marching army silhouettes -->
      <!-- Row 1 (front, closer) -->
      <g fill="#0e0600">
        <!-- soldier 1 -->
        <circle cx="55"  cy="178" r="7"/>
        <rect   x="51"  y="185" width="8" height="20"/>
        <line x1="55" y1="188" x2="45" y2="178" stroke="#0e0600" stroke-width="2"/>
        <!-- spear -->
        <line x1="63" y1="165" x2="64" y2="200" stroke="#0e0600" stroke-width="2"/>
        <polygon points="64,165 64,173 68,169" fill="#1a1008"/>

        <circle cx="100" cy="175" r="7"/>
        <rect   x="96"  y="182" width="8" height="20"/>
        <line x1="108" y1="163" x2="109" y2="198" stroke="#0e0600" stroke-width="2"/>
        <polygon points="109,163 109,171 113,167" fill="#1a1008"/>

        <circle cx="145" cy="177" r="8"/>
        <rect   x="140" y="185" width="10" height="22"/>
        <line x1="154" y1="164" x2="155" y2="200" stroke="#0e0600" stroke-width="2"/>
        <polygon points="155,164 155,172 159,168" fill="#1a1008"/>

        <circle cx="192" cy="176" r="7"/>
        <rect   x="188" y="183" width="8" height="20"/>
        <line x1="200" y1="163" x2="201" y2="198" stroke="#0e0600" stroke-width="2"/>

        <!-- general on horse — center -->
        <ellipse cx="310" cy="170" rx="32" ry="14"/>
        <circle  cx="340" cy="158" r="10"/>
        <line x1="346" y1="152" x2="352" y2="142" stroke="#0e0600" stroke-width="3"/>
        <!-- rider -->
        <ellipse cx="318" cy="150" rx="9" ry="11"/>
        <circle  cx="318" cy="138" r="7"/>
        <!-- banner -->
        <line x1="322" y1="128" x2="323" y2="100" stroke="#120a00" stroke-width="2.5"/>
        <polygon points="323,100 323,116 340,108" fill="rgba(200,151,42,0.85)"/>
        <!-- horse legs -->
        <line x1="290" y1="183" x2="288" y2="202" stroke="#0e0600" stroke-width="3.5"/>
        <line x1="304" y1="184" x2="302" y2="204" stroke="#0e0600" stroke-width="3.5"/>
        <line x1="324" y1="183" x2="326" y2="204" stroke="#0e0600" stroke-width="3.5"/>
        <line x1="336" y1="182" x2="340" y2="203" stroke="#0e0600" stroke-width="3.5"/>

        <circle cx="415" cy="177" r="7"/>
        <rect   x="411" y="184" width="8" height="20"/>
        <line x1="423" y1="164" x2="424" y2="200" stroke="#0e0600" stroke-width="2"/>
        <polygon points="424,164 424,172 428,168" fill="#1a1008"/>

        <circle cx="460" cy="175" r="8"/>
        <rect   x="455" y="183" width="10" height="22"/>
        <line x1="469" y1="162" x2="470" y2="200" stroke="#0e0600" stroke-width="2"/>
        <polygon points="470,162 470,170 474,166" fill="#1a1008"/>

        <circle cx="510" cy="178" r="7"/>
        <rect   x="506" y="185" width="8" height="20"/>
        <line x1="518" y1="165" x2="519" y2="202" stroke="#0e0600" stroke-width="2"/>

        <circle cx="555" cy="176" r="7"/>
        <rect   x="551" y="183" width="8" height="20"/>
      </g>

      <!-- Distant row 2 (smaller) -->
      <g fill="rgba(14,6,0,0.7)" transform="scale(0.7) translate(85, 95)">
        <circle cx="55"  cy="178" r="7"/><rect x="51" y="185" width="8" height="20"/>
        <circle cx="120" cy="175" r="7"/><rect x="116" y="182" width="8" height="20"/>
        <circle cx="200" cy="177" r="7"/><rect x="196" y="184" width="8" height="20"/>
        <circle cx="280" cy="175" r="7"/><rect x="276" y="182" width="8" height="20"/>
        <circle cx="420" cy="176" r="7"/><rect x="416" y="183" width="8" height="20"/>
        <circle cx="520" cy="178" r="7"/><rect x="516" y="185" width="8" height="20"/>
        <circle cx="620" cy="175" r="7"/><rect x="616" y="182" width="8" height="20"/>
        <circle cx="700" cy="177" r="7"/><rect x="696" y="184" width="8" height="20"/>
      </g>

      <!-- Golden glints on spears/banners -->
      <circle cx="64"  cy="165" r="2" fill="rgba(200,151,42,0.5)"/>
      <circle cx="109" cy="163" r="2" fill="rgba(200,151,42,0.45)"/>
      <circle cx="155" cy="164" r="2" fill="rgba(200,151,42,0.5)"/>
      <circle cx="424" cy="164" r="2" fill="rgba(200,151,42,0.45)"/>
      <circle cx="470" cy="162" r="2" fill="rgba(200,151,42,0.5)"/>
    </svg>
  </div>`,

  // ─── COUP — empty throne room, boot silhouette ───
  coup: `
  <div class="end-illustration ill-coup">
    <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="coup-bg" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stop-color="#1a0a0a"/>
          <stop offset="100%" stop-color="#060202"/>
        </radialGradient>
      </defs>
      <rect width="700" height="220" fill="url(#coup-bg)"/>
      <!-- Floor tiles -->
      <line x1="0" y1="180" x2="700" y2="180" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      <line x1="0" y1="195" x2="700" y2="195" stroke="rgba(255,255,255,0.02)" stroke-width="1"/>
      <!-- Empty throne (centered) -->
      <rect x="290" y="100" width="120" height="80" rx="4" fill="rgba(80,40,20,0.5)" stroke="rgba(184,150,90,0.15)" stroke-width="1"/>
      <rect x="300" y="88" width="100" height="20" rx="3" fill="rgba(80,40,20,0.6)" stroke="rgba(184,150,90,0.2)" stroke-width="1"/>
      <!-- Armrests -->
      <rect x="290" y="130" width="18" height="40" rx="2" fill="rgba(80,40,20,0.5)"/>
      <rect x="392" y="130" width="18" height="40" rx="2" fill="rgba(80,40,20,0.5)"/>
      <!-- Fallen crown on floor -->
      <ellipse cx="350" cy="186" rx="24" ry="6" fill="rgba(184,150,90,0.15)" stroke="rgba(184,150,90,0.3)" stroke-width="1"/>
      <!-- Soldier silhouette left -->
      <circle cx="160" cy="128" r="10" fill="rgba(14,6,0,0.85)"/>
      <rect x="154" y="138" width="12" height="42" fill="rgba(14,6,0,0.85)"/>
      <!-- Soldier silhouette right -->
      <circle cx="540" cy="128" r="10" fill="rgba(14,6,0,0.85)"/>
      <rect x="534" y="138" width="12" height="42" fill="rgba(14,6,0,0.85)"/>
      <!-- Spears -->
      <line x1="164" y1="100" x2="156" y2="195" stroke="rgba(14,6,0,0.8)" stroke-width="3"/>
      <line x1="544" y1="100" x2="536" y2="195" stroke="rgba(14,6,0,0.8)" stroke-width="3"/>
    </svg>
  </div>`,

  // ─── EXECUTED — scaffold silhouette at dawn ───
  executed: `
  <div class="end-illustration ill-executed">
    <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="exec-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a0a10"/>
          <stop offset="100%" stop-color="#1a1018"/>
        </linearGradient>
      </defs>
      <rect width="700" height="220" fill="url(#exec-sky)"/>
      <!-- Ground -->
      <rect x="0" y="185" width="700" height="35" fill="rgba(8,4,4,0.9)"/>
      <!-- Scaffold platform -->
      <rect x="270" y="140" width="160" height="12" fill="rgba(30,20,12,0.9)" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
      <rect x="270" y="152" width="14" height="45" fill="rgba(25,15,8,0.9)"/>
      <rect x="416" y="152" width="14" height="45" fill="rgba(25,15,8,0.9)"/>
      <!-- Gallows arm -->
      <rect x="316" y="80" width="10" height="62" fill="rgba(25,15,8,0.9)"/>
      <rect x="316" y="80" width="55" height="10" fill="rgba(25,15,8,0.9)"/>
      <!-- Rope -->
      <line x1="362" y1="90" x2="362" y2="130" stroke="rgba(120,90,50,0.6)" stroke-width="2"/>
      <!-- Crowd silhouettes -->
      <g fill="rgba(10,4,4,0.8)">
        <circle cx="80"  cy="162" r="7"/><rect x="74"  y="169" width="12" height="16"/>
        <circle cx="110" cy="160" r="7"/><rect x="104" y="167" width="12" height="18"/>
        <circle cx="140" cy="163" r="7"/><rect x="134" y="170" width="12" height="15"/>
        <circle cx="560" cy="162" r="7"/><rect x="554" y="169" width="12" height="16"/>
        <circle cx="590" cy="160" r="7"/><rect x="584" y="167" width="12" height="18"/>
        <circle cx="620" cy="163" r="7"/><rect x="614" y="170" width="12" height="15"/>
      </g>
      <!-- Pale horizon glow -->
      <ellipse cx="350" cy="185" rx="180" ry="12" fill="rgba(80,40,20,0.06)"/>
    </svg>
  </div>`,

  // ─── PLAGUE DEATH — empty sickbed, candle ───
  plague_death: `
  <div class="end-illustration ill-plague">
    <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="plague-light" cx="55%" cy="45%" r="35%">
          <stop offset="0%" stop-color="rgba(180,120,40,0.12)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
        </radialGradient>
      </defs>
      <rect width="700" height="220" fill="#060404"/>
      <rect width="700" height="220" fill="url(#plague-light)"/>
      <!-- Bed frame -->
      <rect x="160" y="120" width="320" height="70" rx="4" fill="rgba(30,18,10,0.8)" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      <rect x="160" y="108" width="30" height="82" rx="3" fill="rgba(25,15,8,0.9)"/>
      <rect x="450" y="108" width="30" height="82" rx="3" fill="rgba(25,15,8,0.9)"/>
      <!-- Sheets (empty) -->
      <ellipse cx="350" cy="148" rx="130" ry="22" fill="rgba(45,30,18,0.5)" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
      <!-- Candle on nightstand -->
      <rect x="510" y="142" width="10" height="28" fill="rgba(200,170,100,0.15)" stroke="rgba(200,170,100,0.2)" stroke-width="1"/>
      <ellipse cx="515" cy="142" rx="5" ry="3" fill="rgba(220,180,80,0.2)"/>
      <!-- Flame -->
      <ellipse cx="515" cy="137" rx="3" ry="5" fill="rgba(220,160,40,0.4)"/>
      <ellipse cx="515" cy="136" rx="1.5" ry="3" fill="rgba(255,220,120,0.5)"/>
      <!-- Physician silhouette standing back -->
      <circle cx="580" cy="118" r="9" fill="rgba(10,4,4,0.9)"/>
      <rect x="574" y="127" width="12" height="36" fill="rgba(10,4,4,0.9)"/>
      <!-- Bowed head -->
      <line x1="580" y1="127" x2="572" y2="145" stroke="rgba(10,4,4,0.9)" stroke-width="4"/>
    </svg>
  </div>`,

  // ─── ANNIHILATED — city gate broken open ───
  annihilated: `
  <div class="end-illustration ill-annihilated">
    <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="annihil-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d0505"/>
          <stop offset="100%" stop-color="#1a0808"/>
        </linearGradient>
      </defs>
      <rect width="700" height="220" fill="url(#annihil-sky)"/>
      <!-- Ground -->
      <rect x="0" y="185" width="700" height="35" fill="rgba(8,3,3,0.95)"/>
      <!-- Left wall -->
      <rect x="0" y="60" width="220" height="160" fill="rgba(20,10,6,0.9)" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      <!-- Right wall -->
      <rect x="480" y="60" width="220" height="160" fill="rgba(20,10,6,0.9)" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      <!-- Broken gate pieces on ground -->
      <rect x="230" y="165" width="80" height="12" rx="2" fill="rgba(30,15,8,0.9)" transform="rotate(-18, 270, 171)"/>
      <rect x="390" y="158" width="75" height="12" rx="2" fill="rgba(30,15,8,0.9)" transform="rotate(14, 427, 164)"/>
      <!-- Smoke wisps -->
      <ellipse cx="200" cy="50" rx="25" ry="8" fill="rgba(30,10,5,0.3)"/>
      <ellipse cx="500" cy="45" rx="20" ry="7" fill="rgba(30,10,5,0.25)"/>
      <!-- Army streaming through gap (small silhouettes) -->
      <g fill="rgba(8,4,4,0.85)" transform="translate(290, 120)">
        <circle cx="0"   cy="0"  r="5"/><rect x="-4"  y="5"  width="8" height="14"/>
        <circle cx="22"  cy="3"  r="5"/><rect x="18"  y="8"  width="8" height="14"/>
        <circle cx="44"  cy="-2" r="5"/><rect x="40"  y="3"  width="8" height="14"/>
        <circle cx="66"  cy="2"  r="5"/><rect x="62"  y="7"  width="8" height="14"/>
        <circle cx="88"  cy="-1" r="5"/><rect x="84"  y="4"  width="8" height="14"/>
        <circle cx="110" cy="3"  r="5"/><rect x="106" y="8"  width="8" height="14"/>
      </g>
      <!-- Red tinge on horizon -->
      <ellipse cx="350" cy="185" rx="200" ry="10" fill="rgba(120,20,5,0.08)"/>
    </svg>
  </div>`,

};
