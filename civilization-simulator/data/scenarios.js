// ─────────────────────────────────────────
//  AETHON SCENARIO SYSTEM
//  Characters, Flags, Year System, Scenario Events
//  3 characters × 5 years × 3 choices = 45 scenario moments
// ─────────────────────────────────────────

// ─── CHARACTER DEFINITIONS ───
const CHARACTERS = {
  aldric: {
    id: "aldric",
    icon: "🏛️",
    color: "#c084fc",
    name: { en: "Aldric", tr: "Aldric" },
    title: { en: "High Priest of Aethon", tr: "Aethon Baş Rahibi" },
    tagline: { en: "\"I have never worn a crown.\"", tr: "\"Hiç taç takmadım.\"" },
    intro: {
      en: [
        "Your name is Aldric. Silver-haired. Fifty years old.",
        "In Edren's final years you were both his advisor and confessor. What he whispered on his deathbed — you told no one.",
        "The city watches you now. Not officially. But it watches.",
        "Every morning you kneel in the temple and ask the same question:",
        "\"Am I doing what is right?\""
      ],
      tr: [
        "Adın Aldric. Gümüş saçlısın. Ellili yaşlarındasın.",
        "Eski hükümdar Edren'in son yıllarında hem danışmanıydın hem itirafçısı. Ölüm döşeğinde fısıldadıklarını kimseye söylemedin.",
        "Şehir şimdi sana bakıyor. Resmi olarak değil. Ama bakıyor.",
        "Tapınakta her sabah diz çöküp aynı soruyu soruyorsun:",
        "\"Doğru mu yapıyorum?\""
      ]
    },
    bonus: { happiness: 10, military: -5, technology: 5 }
  },
  kael: {
    id: "kael",
    icon: "⚔️",
    color: "#f87171",
    name: { en: "Kael", tr: "Kael" },
    title: { en: "General of the Sword Council", tr: "Kılıç Meclisi Generali" },
    tagline: { en: "\"Those who stay defensive lose.\"", tr: "\"Savunmada kalanlar kaybeder.\"" },
    intro: {
      en: [
        "Your name is Kael. There's a thin scar on your left cheek — two wars.",
        "Edren loved you. Not like a father. The way a master sees the one who will surpass him.",
        "Edren is dead. The throne is empty. You sit alone in the barracks.",
        "Three powers in this city: the temple, the guild, you.",
        "Someone will move first."
      ],
      tr: [
        "Adın Kael. Sol yanağında iki savaştan kalmış ince bir iz var.",
        "Edren seni severdi. Baba gibi değil. Ustanın kendini geçecek olanı gördüğü gibi.",
        "Edren öldü. Taht boş. Kışlada yalnız oturuyorsun.",
        "Şehirde üç güç var: tapınak, lonca, sen.",
        "Birisi ilk adımı atacak."
      ]
    },
    bonus: { military: 10, happiness: -5, technology: 3 }
  },
  sera: {
    id: "sera",
    icon: "💰",
    color: "#facc15",
    name: { en: "Sera", tr: "Sera" },
    title: { en: "Merchant of the Guild Council", tr: "Lonca Meclisi Tüccarı" },
    tagline: { en: "\"Money is a language. What you say with it matters.\"", tr: "\"Para bir dildir. Neyi anlattığın önemlidir.\"" },
    intro: {
      en: [
        "Your name is Sera. Your handshake is firm. Your smile is calculated.",
        "You inherited your father's trading house eight years ago. The wrong word — you saved it from ruin.",
        "Now you're the youngest member of the Guild Council.",
        "Edren is dead. Varro Sein called you in this morning:",
        "\"Sera. This city has a power vacuum. And you can fill it.\""
      ],
      tr: [
        "Adın Sera. El sıkışman güçlüdür. Gülüşün hesaplıdır.",
        "Babanın ticaret evini sekiz yıl önce devraldın. Yanlış kelime — çöküşten kurtardın.",
        "Şimdi Lonca Meclisi'nin en genç üyesisin.",
        "Edren öldü. Varro Sein bu sabah seni çağırdı:",
        "\"Sera. Bu şehirde güç boşluğu var. Ve sen doldurabilirsin.\""
      ]
    },
    bonus: { economy: 10, military: -5, technology: 5, happiness: 3 }
  }
};

// ─── FLAG SYSTEM ───
let gameFlags = {};

function setFlag(key, value) { gameFlags[key] = value; }
function getFlag(key) { return gameFlags[key]; }

function flagsMatch(conditions) {
  if (!conditions) return true;
  for (const [key, val] of Object.entries(conditions)) {
    if (val === true  && !gameFlags[key]) return false;
    if (val === false && gameFlags[key])  return false;
    if (typeof val === "string" && gameFlags[key] !== val) return false;
  }
  return true;
}

// ─── YEAR SYSTEM ───
// Every 10 turns = 1 year. Scenario fires at years 5,10,15,20,25
function getYear() { return Math.floor(state.turn / 10); }

function getScenarioYear() {
  const y = getYear();
  if ([5,10,15,20,25].includes(y) && !gameFlags[`year${y}_done`]) return y;
  return null;
}

// ─── ACTIVE CHARACTER ───
let activeCharacter = null;

function applyCharacterBonus(charId) {
  activeCharacter = CHARACTERS[charId];
  for (const [stat, val] of Object.entries(activeCharacter.bonus)) {
    state[stat] = clamp(state[stat] + val);
  }
}

// ═══════════════════════════════════════════════════════
//  SCENARIO EVENTS
//  Format: { id, char, year, title, opening, choices }
//  Each choice: { text, subtext, scene, effect, flags, condition }
// ═══════════════════════════════════════════════════════

const SCENARIOS = {

  // ──────────────────────────────────────
  //  ALDRIC  ·  YIL 5  ·  KEHANET
  // ──────────────────────────────────────
  aldric_5: {
    id: "aldric_5", char: "aldric", year: 5,
    category: { en: "— YEAR FIVE —", tr: "— BEŞİNCİ YIL —" },
    title:    { en: "THE PROPHECY",  tr: "KEHANET" },
    opening:  {
      en: [
        "Workers restoring the temple's north wing found a sealed lead box inside the wall.",
        "Inside: two lines written on leather.",
        "Chief Priest Maren hands it to you. You read it.",
        "\"Silver-haired, crownless, child of three rivers — when he comes, walls will speak, the silent will hear, Aethon will be reborn.\"",
        "Your hair is silver. Aethon sits at the confluence of three rivers. You have never worn a crown.",
        "Two young priests wait outside the door. They have already heard."
      ],
      tr: [
        "Tapınağın kuzey kanadını restore eden işçiler duvarın içinde mühürlü kurşun bir kutu buldu.",
        "İçinde: deri üzerine yazılmış iki satır.",
        "Baş Rahip Maren sana uzattı. Okudun.",
        "\"Gümüş saçlı, taç taşımayan, üç nehrin çocuğu — o geldiğinde duvarlar konuşacak, sessizler duyacak, Aethon yeniden doğacak.\"",
        "Saçların gümüş. Aethon üç nehrin kavşağında. Hiç taç takmadın.",
        "Kapıda iki genç rahip bekliyor. Onlar da duydu."
      ]
    },
    choices: [
      {
        id: "declare",
        text:    { en: "Announce it to the city",          tr: "Kehانeti şehre ilan et" },
        subtext: { en: "\"Aethon needs hope. The time has come.\"", tr: "\"Aethon'un umuda ihtiyacı var. Zaman geldi.\"" },
        scene: {
          en: ["The next morning the great courtyard filled — no one had been summoned.", "Maren read the inscription aloud. You stood beside him, silent.", "Someone in the crowd began to weep. The sound spread.", "An old woman caught your arm at the gate: \"We wept for Edren. Now we can smile.\"", "Behind the crowd, two officers from the Sword Council were taking notes."],
          tr: ["Ertesi sabah tapınağın büyük avlusu doldu — kimse çağırmamıştı.", "Maren yazıtı okudu. Sen yanında sessiz durdun.", "Kalabalıkta birisi ağlamaya başladı. Ses yayıldı.", "Yaşlı bir kadın kapıda kolunu tuttu: \"Edren'in arkasından ağladık. Şimdi gülümseyebiliriz.\"", "Kalabalığın arkasında Kılıç Meclisi'nin iki subayı not alıyordu."]
        },
        effect: { happiness: 8, military: -5 },
        flags:  { aldric_Y5: "declared" }
      },
      {
        id: "hide",
        text:    { en: "Seal it away — not yet",       tr: "Kilitle — henüz değil" },
        subtext: { en: "\"Announced things can't be taken back.\"", tr: "\"İlan edilen geri alınamaz.\"" },
        scene: {
          en: ["You locked the box in the temple archive. Told Maren to speak to no one.", "He nodded. But you saw something in his eyes — obedience, not agreement.", "Three days later the rumor had spread anyway. From the two priests at the door.", "What's hidden in a temple rarely stays hidden."],
          tr: ["Kutuyu tapınak arşivine kilitledin. Maren'e kimseye söylememesini söyledin.", "Başını eğdi. Ama gözlerinde bir şey gördün — anlaşma değil, itaat.", "Üç gün sonra söylenti yayılmıştı zaten. Kapıdaki iki rahipten.", "Tapınakta saklanan şey nadiren gizli kalır."]
        },
        effect: { technology: 5, happiness: -3 },
        flags:  { aldric_Y5: "hidden" }
      },
      {
        id: "investigate",
        text:    { en: "Verify it first — who wrote this?", tr: "Önce doğrula — kim yazdı?" },
        subtext: { en: "\"Faith built on forgery serves no one.\"", tr: "\"Sahte üzerine kurulan inanç kimseye hizmet etmez.\"" },
        scene: {
          en: ["Two weeks with the archivists. Leather. Lead. Ink.", "The inscription was written forty years ago. During Edren's reign.", "The handwriting matched Edren's personal royal scribe.", "The prophecy was not ancient. It was a gift — planted, prepared, waiting.", "For you. Or for whoever was needed."],
          tr: ["İki haftayı arşivcilerle geçirdin. Deri. Kurşun. Mürekkep.", "Yazıt kırk yıl öncesine ait. Edren'in saltanatı dönemine.", "El yazısı Edren'in kişisel saray kâtibine aitti.", "Kehanet eski değildi. Bir armağandı — hazırlanmış, bekletilmiş.", "Sana. Ya da ihtiyaç duyulacak olana."]
        },
        effect: { technology: 10, happiness: -2 },
        flags:  { aldric_Y5: "investigating", aldric_truth: "kings_gift" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  ALDRIC  ·  YIL 10  ·  BÜYÜK ŞÜPHE
  // ──────────────────────────────────────
  aldric_10: {
    id: "aldric_10", char: "aldric", year: 10,
    category: { en: "— YEAR TEN —",  tr: "— ONUNCU YIL —" },
    title:    { en: "THE ACCUSATION", tr: "BÜYÜK ŞÜPHE" },
    opening:  {
      en: [
        "Ten years. Aethon has grown.",
        "But this morning something was different.",
        "The Guild Council has called an official session.",
        "Agenda: \"Allegations that the Holy Council collected irregular donations from guild members.\"",
        "There is a ledger on the table. The signature looks like yours. The dates are correct.",
        "But you have never seen this ledger before."
      ],
      tr: [
        "On yıl. Aethon büyüdü.",
        "Ama bu sabah bir şey farklıydı.",
        "Lonca Meclisi resmi bir oturum topladı.",
        "Gündem: \"Kutsal Meclis'in lonca üyelerinden usulsüz bağış topladığı iddiaları.\"",
        "Masada bir muhasebe defteri var. İmza senin imzana benziyor. Tarihler doğru.",
        "Ama sen bu defteri hiç görmedin."
      ]
    },
    choices: [
      {
        id: "confront",
        text:    { en: "Walk into the session — face it directly", tr: "Oturuma gir — doğrudan yüzleş" },
        subtext: { en: "\"Running means admitting guilt.\"", tr: "\"Kaçmak suçu kabul etmektir.\"" },
        scene: {
          en: ["The session had already started. Twelve guild members around the table. Varro at the head.", "You opened the door. Everyone turned.", "Varro didn't look surprised. He had been expecting this.", "You sat in the empty chair at the far end. No one said anything.", "The silence was yours to break."],
          tr: ["Oturum başlamıştı. On iki lonca üyesi masanın etrafında. Varro başta.", "Kapıyı açtın. Herkes döndü.", "Varro şaşırmadı. Bekliyordu.", "Masanın ucundaki boş sandalyeye oturdun. Kimse bir şey demedi.", "Sessizliği kırmak sana düşüyordu."]
        },
        effect: { happiness: 8, military: -4 },
        flags:  { aldric_Y10: "confronted" }
      },
      {
        id: "investigate",
        text:    { en: "Wait — gather intelligence first", tr: "Bekle — önce bilgi topla" },
        subtext: { en: "\"A battle entered unprepared is a battle lost.\"", tr: "\"Hazırlıksız girilen savaş kaybedilen savaştır.\"" },
        scene: {
          en: ["You didn't go to the session. You returned home. You thought.", "Who could have done this? Who had the means, the motive, the access?", "You began a list. Three names came up immediately.", "Harren. And behind Harren — someone else."],
          tr: ["Oturuma gitmedin. Eve döndün. Düşündün.", "Kim yapabilirdi? Kimin aracı, güdüsü, erişimi vardı?", "Liste yapmaya başladın. Üç isim hemen çıktı.", "Harren. Ve Harren'in arkasında — başka biri."]
        },
        effect: { technology: 8, happiness: -5 },
        flags:  { aldric_Y10: "investigating" }
      },
      {
        id: "secret",
        text:    { en: "Use Edren's secret — the time has come", tr: "Edren'in sırrını kullan — zamanı geldi" },
        subtext: { en: "\"I've carried this for five years. Perhaps now.\"", tr: "\"Bu yükü beş yıldır taşıdım. Belki şimdi.\"" },
        scene: {
          en: ["You went to the archive. The weight you'd carried since Edren's death — you saw it now as a weapon.", "Edren had told you: 'I have a child. Not the prince. A daughter. She doesn't know who she is.'", "Twenty years ago. In the city. Living an ordinary life. Her name: Mira.", "Someone was using secrets against you.", "Perhaps it was time to answer secrets with truth."],
          tr: ["Arşive gittin. Edren'in ölümünden bu yana taşıdığın yükü — ilk kez bir silah olarak gördün.", "Edren söylemişti: 'Bir çocuğum var. Prens değil. Kız. Kim olduğunu bilmiyor.'", "Yirmi yıl önce. Şehirde. Sıradan bir hayat yaşıyor. Adı: Mira.", "Birisi sana karşı sırlar kullanıyordu.", "Belki sırrı gerçekle yanıtlamanın zamanıydı."]
        },
        effect: { technology: 10, happiness: -3 },
        flags:  { aldric_Y10: "using_secret", aldric_mira_known: true },
        condition: { aldric_Y5: "declared" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  ALDRIC  ·  YIL 15  ·  LORAN
  // ──────────────────────────────────────
  aldric_15: {
    id: "aldric_15", char: "aldric", year: 15,
    category: { en: "— YEAR FIFTEEN —", tr: "— ON BEŞİNCİ YIL —" },
    title:    { en: "THE RETURN",       tr: "LORAN'IN DÖNÜŞİ" },
    opening:  {
      en: [
        "Fifteen years.",
        "Maren stopped you after morning prayer.",
        "\"Loran came back.\"",
        "Loran — a brilliant priest who studied here, who opposed your rise, who left ten years ago.",
        "He's standing at the temple gate now. With a formal request: to rejoin the Holy Council.",
        "His eyes haven't changed. Sharp. Waiting."
      ],
      tr: [
        "On beş yıl.",
        "Maren sabah namazından sonra seni tuttu.",
        "\"Loran döndü.\"",
        "Loran — burada yetişmiş, senin yükselişine karşı çıkmış, on yıl önce gitmiş parlak rahip.",
        "Şimdi tapınak kapısında duruyor. Resmi bir talepte: Kutsal Meclis'e yeniden katılmak istiyor.",
        "Gözleri değişmemiş. Keskin. Bekleyen."
      ]
    },
    choices: [
      {
        id: "accept_open",
        text:    { en: "Meet him — hear him out first", tr: "Görüş — önce dinle" },
        subtext: { en: "\"Ten years changes people. I'll hear him.\"", tr: "\"On yıl insanı değiştirir. Dinleyeyim.\"" },
        scene: {
          en: ["You brought Loran into the small room.", "\"Where were you, really?\" Not a test — genuine curiosity.", "Western provinces. Small villages. Teaching children. Visiting the sick.", "No power, no position. Just work.", "\"Do you regret leaving?\"", "\"No. But I want to come home.\"", "This time it felt real."],
          tr: ["Loran'ı küçük odaya aldın.", "\"Gerçekten neredeydin?\" Sınav değil — merak.", "Batı vilayetleri. Küçük köyler. Çocuk öğretmek. Hasta ziyaret.", "Güç yok, konum yok. Sadece iş.", "\"Gittiğine pişman mısın?\"", "\"Değilim. Ama eve dönmek istiyorum.\"", "Bu sefer gerçek hissettirdi."]
        },
        effect: { happiness: 10, technology: 6, military: -4 },
        flags:  { aldric_loran: "trusted" }
      },
      {
        id: "accept_condition",
        text:    { en: "Accept — but first, reconcile with Maren", tr: "Kabul et — ama önce Maren ile barış" },
        subtext: { en: "\"The temple can't hold old wounds.\"", tr: "\"Tapınak eski yaraları taşıyamaz.\"" },
        scene: {
          en: ["\"One condition. Speak with Maren. Resolve what happened between you.\"", "Loran was quiet for a long time.", "\"That's... difficult.\"", "\"I know.\"", "\"I'll try.\"", "The answer wasn't yes. But it wasn't no."],
          tr: ["\"Bir şartım var. Maren ile konuş. Aranızdakileri çöz.\"", "Loran uzun süre sessiz kaldı.", "\"Bu... zor.\"", "\"Biliyorum.\"", "\"Denerim.\"", "Cevap evet değildi. Ama hayır da değildi."]
        },
        effect: { happiness: 8, technology: 5 },
        flags:  { aldric_loran: "conditional", aldric_loran_maren: "attempted" }
      },
      {
        id: "reject",
        text:    { en: "Reject him — the timing is wrong", tr: "Reddet — zamanlama yanlış" },
        subtext: { en: "\"The temple is in transition. I can't add this risk.\"", tr: "\"Tapınak geçiş döneminde. Bu riski alamam.\"" },
        scene: {
          en: ["\"I can't take you in right now.\"", "\"Why?\"", "\"Because the temple is in a sensitive period.\"", "\"You're afraid of me.\"", "Silence.", "\"Perhaps,\" you said honestly. \"But I can't take this risk.\"", "Loran walked to the door.", "\"I will return to this city. With or without the temple.\""],
          tr: ["\"Şu an seni alamam.\"", "\"Neden?\"", "\"Çünkü tapınak hassas bir dönemde.\"", "\"Benden korkuyorsunuz.\"", "Sessizlik.", "\"Belki\" dedin dürüstçe. \"Ama bu riski alamam.\"", "Loran kapıya yürüdü.", "\"Bu şehre döneceğim. Tapınakla ya da tapınaksız.\""]
        },
        effect: { military: 5, happiness: -8 },
        flags:  { aldric_loran: "rejected", aldric_loran_loose: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  ALDRIC  ·  YIL 20  ·  MİRA
  // ──────────────────────────────────────
  aldric_20: {
    id: "aldric_20", char: "aldric", year: 20,
    category: { en: "— YEAR TWENTY —",  tr: "— YİRMİNCİ YIL —" },
    title:    { en: "MIRA'S QUESTION", tr: "MİRA'NIN SORUSU" },
    opening:  {
      en: [
        "Twenty years.",
        "Mira came to you this morning. Early.",
        "You have watched her from a distance for years — Edren's eyes in a stranger's face.",
        "\"I have a question,\" she said. \"I've been carrying it for a long time.\"",
        "\"Ask.\"",
        "\"Was Edren my father?\""
      ],
      tr: [
        "Yirmi yıl.",
        "Mira bu sabah geldi. Erkendi.",
        "Yıllarca uzaktan izledin — yabancı bir yüzde Edren'in gözleri.",
        "\"Sormam gereken bir şey var\" dedi. \"Uzun zamandır taşıyorum.\"",
        "\"Sor.\"",
        "\"Edren benim babam mıydı?\""
      ]
    },
    choices: [
      {
        id: "yes_simple",
        text:    { en: "\"Yes. Edren was your father.\"", tr: "\"Evet. Edren senin babaydı.\"" },
        subtext: { en: "Twenty years of silence ends here.", tr: "Yirmi yıllık sessizlik burada bitiyor." },
        scene: {
          en: ["\"Yes,\" you said.", "Mira froze. She had waited years for this answer. But hearing it was still unexpected.", "Silence. Then twenty seconds. Then thirty.", "Then Mira wept — quietly, controlled, as if accustomed to hiding this feeling.", "\"Why now?\"", "\"Because you asked.\"", "\"I asked before. In other ways.\"", "\"I know.\""],
          tr: ["\"Evet\" dedin.", "Mira dondu. Yıllarca bu cevabı bekledi. Ama duyunca yine de beklenmedik hissettirdi.", "Sessizlik. Yirmi saniye. Otuz saniye.", "Sonra Mira ağladı — sessizce, kontrollü, bu duyguyu gizlemeye alışmış gibi.", "\"Neden şimdi?\"", "\"Çünkü sordun.\"", "\"Daha önce de sordum. Farklı şekillerde.\"", "\"Biliyorum.\""]
        },
        effect: { happiness: 8, technology: 5 },
        flags:  { aldric_mira_told: true, aldric_mira_reaction: "grief" }
      },
      {
        id: "not_yet",
        text:    { en: "\"I don't know yet\" — not ready", tr: "\"Henüz bilmiyorum\" — hazır değilim" },
        subtext: { en: "\"This answer needs more time.\"", tr: "\"Bu cevap daha fazla zamana ihtiyaç duyuyor.\"" },
        scene: {
          en: ["\"I don't know, Mira.\"", "She looked at you. \"Don't know — or won't say?\"", "A pause. \"Both.\"", "Mira nodded slowly.", "\"That answer won't work forever.\"", "She left. You knew: she would find out on her own if you didn't tell her."],
          tr: ["\"Bilmiyorum, Mira.\"", "Baktı sana. \"Bilmiyorsunuz mu, yoksa söylemiyor musunuz?\"", "Duraksadın. \"İkisi de.\"", "Mira yavaşça başını eğdi.", "\"Bu cevap sonsuza kadar çalışmaz.\"", "Gitti. Biliyordun: kendi başına öğrenecekti."]
        },
        effect: { technology: 4, happiness: -6 },
        flags:  { aldric_mira_delayed: true }
      },
      {
        id: "full_truth",
        text:    { en: "Tell her everything — Edren's full secret", tr: "Her şeyi anlat — Edren'in tüm sırrını" },
        subtext: { en: "\"She deserves all of it.\"", tr: "\"Hepsine layık.\"" },
        scene: {
          en: ["\"Yes. And there's more,\" you said.", "Mira went still.", "You told her everything. Not just her parentage.", "Edren's last words. The founding families. The weight he placed on both of you.", "\"Why me?\" Mira asked quietly. \"Why did he leave this to me?\"", "\"Because you would never wear a crown,\" you said. \"And that's exactly why you can be trusted with it.\""],
          tr: ["\"Evet. Ve daha fazlası var\" dedin.", "Mira dondu.", "Her şeyi anlattın. Sadece soyunu değil.", "Edren'in son sözlerini. Kurucu aileleri. İkisine yüklenen ağırlığı.", "\"Neden ben?\" diye sordu sessizce. \"Neden bana bıraktı?\"", "\"Çünkü hiç taç takmayacaksın\" dedin. \"Ve bu yüzden güvenilirsin.\""]
        },
        effect: { happiness: 10, technology: 12, military: -5 },
        flags:  { aldric_mira_told: true, aldric_mira_full_truth: true },
        condition: { aldric_mira_known: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  ALDRIC  ·  YIL 25  ·  SON KARAR
  // ──────────────────────────────────────
  aldric_25: {
    id: "aldric_25", char: "aldric", year: 25,
    category: { en: "— YEAR TWENTY-FIVE —", tr: "— YİRMİ BEŞİNCİ YIL —" },
    title:    { en: "THE FINAL CHOICE",      tr: "SON KARAR" },
    opening:  {
      en: [
        "Twenty-five years.",
        "This morning, all three councils came to you. Uninvited.",
        "Varro spoke first: \"Aldric. Twenty-five years.\"",
        "Kael continued: \"Much has changed.\"",
        "Maren last: \"And one thing still needs to change.\"",
        "All three looked at you.",
        "\"We want you to stop making decisions alone. But we need you to continue.\""
      ],
      tr: [
        "Yirmi beş yıl.",
        "Bu sabah üç meclis de sana geldi. Çağırılmadan.",
        "Varro başladı: \"Aldric. Yirmi beş yıl.\"",
        "Kael devam etti: \"Çok şey değişti.\"",
        "Maren sonra: \"Ve değişmesi gereken bir şey kaldı.\"",
        "Üçü sana baktı.",
        "\"Tek başına karar vermekten vazgeçmeni istiyoruz. Ama devamına ihtiyacımız var.\""
      ]
    },
    choices: [
      {
        id: "four_councils",
        text:    { en: "Accept — four councils, equal votes", tr: "Kabul et — dört meclis, eşit oy" },
        subtext: { en: "\"This is exactly what I wanted.\"", tr: "\"Tam istediğim şey buydu.\"" },
        scene: {
          en: ["\"Yes,\" you said.", "Silence. Then Varro smiled — genuinely, for the first time in years.", "Kael extended his hand. You extended yours.", "Maren closed her eyes. She was praying.", "Aethon's first joint governing council. Built from twenty-five years of weight. But standing."],
          tr: ["\"Evet\" dedin.", "Sessizlik. Sonra Varro güldü — gerçekten, yıllardır ilk kez.", "Kael elini uzattı. Sen de uzattın.", "Maren gözlerini kapattı. Dua ediyordu.", "Aethon'un ilk ortak yönetim konseyi. Yirmi beş yılın ağırlığından kurulmuş. Ama ayakta."]
        },
        effect: { happiness: 20, economy: 10, military: 8, technology: 10 },
        flags:  { aldric_finale: "new_order" }
      },
      {
        id: "with_mira",
        text:    { en: "Accept — but add Mira as fifth member", tr: "Kabul et — ama Mira beşinci üye olsun" },
        subtext: { en: "\"Edren's daughter belongs at this table.\"", tr: "\"Edren'in kızı bu masada olmalı.\"" },
        scene: {
          en: ["\"One condition. A fifth member.\"", "\"Who?\"", "\"Mira.\"", "Varro frowned. \"Who is that?\"", "And you told them. Everything.", "A long silence.", "Kael: \"Edren's daughter?\"", "\"Yes.\"", "\"I accept,\" said Kael. Varro bowed his head. \"So do I.\""],
          tr: ["\"Bir şart. Beşinci üye.\"", "\"Kim?\"", "\"Mira.\"", "Varro kaşlarını çattı. \"Kim o?\"", "Ve anlattın. Her şeyi.", "Uzun bir sessizlik.", "Kael: \"Edren'in kızı mı?\"", "\"Evet.\"", "\"Kabul ediyorum\" dedi Kael. Varro başını eğdi. \"Ben de.\""]
        },
        effect: { happiness: 25, economy: 12, military: 10, technology: 12 },
        flags:  { aldric_finale: "new_order_with_mira" },
        condition: { aldric_mira_told: true }
      },
      {
        id: "demand_democracy",
        text:    { en: "Not enough — the people must have a voice too", tr: "Bu yetmez — halkın da sesi olmalı" },
        subtext: { en: "\"Four councils is still four elites.\"", tr: "\"Dört meclis hâlâ dört seçkin demek.\"" },
        scene: {
          en: ["\"No,\" you said.", "They were surprised.", "\"Four councils is not enough. The people need direct representation.\"", "This argument lasted a year.", "But in the end — it happened.", "Aethon's first democratic institution was born. Imperfect. Fragile. But real."],
          tr: ["\"Hayır\" dedin.", "Şaşırdılar.", "\"Dört meclis yetmez. Halkın doğrudan temsili olmalı.\"", "Bu tartışma bir yıl sürdü.", "Ama sonunda — oldu.", "Aethon'un ilk demokratik kurumu doğdu. Tam olmayan. Kırılgan. Ama gerçek."]
        },
        effect: { happiness: 30, technology: 15, military: -5, economy: -5 },
        flags:  { aldric_finale: "democracy" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  KAEL  ·  YIL 5  ·  SADAKAT TESTİ
  // ──────────────────────────────────────
  kael_5: {
    id: "kael_5", char: "kael", year: 5,
    category: { en: "— YEAR FIVE —", tr: "— BEŞİNCİ YIL —" },
    title:    { en: "LOYALTY TEST",   tr: "SADAKAT TESTİ" },
    opening:  {
      en: [
        "Five years. The army is strong — you ensured that.",
        "But this morning a young officer came. His face was pale.",
        "\"General. Some officers are holding a private meeting. You weren't invited.\"",
        "\"Who?\"",
        "\"Colonel Seren. And four or five others.\"",
        "Seren. An old captain you personally promoted. What were they discussing?"
      ],
      tr: [
        "Beş yıl. Ordu sağlam — sen bunu sağladın.",
        "Ama bu sabah genç bir subay geldi. Yüzü soluktu.",
        "\"General. Bazı subaylar özel bir toplantı yapıyor. Sizi davet etmediler.\"",
        "\"Kim?\"",
        "\"Albay Seren. Ve dört-beş kişi daha.\"",
        "Seren. Eski bir yüzbaşı, senin terfi ettirdiğin. Ne konuşuyorlardı?"
      ]
    },
    choices: [
      {
        id: "listen",
        text:    { en: "Listen at the door — gather intelligence", tr: "Kapıyı dinle — bilgi topla" },
        subtext: { en: "\"Know before you move.\"", tr: "\"Hareket etmeden önce bil.\"" },
        scene: {
          en: ["Seren was speaking: \"Kael is a good general. But not a leader.\"", "Another voice: \"Who does the army follow?\"", "Seren: \"That question should be asked of Kael. Have we ever asked?\"", "\"No.\"", "\"Then let's ask.\""],
          tr: ["Seren konuşuyordu: \"Kael iyi bir general. Ama lider değil.\"", "Başka bir ses: \"Ordu kime bağlı?\"", "Seren: \"Bu soru Kael'e sorulmalı. Hiç sorduk mu?\"", "\"Hayır.\"", "\"O zaman soralım.\""]
        },
        effect: { technology: 8, happiness: -4 },
        flags:  { kael_Y5: "spy", kael_seren: "heard" }
      },
      {
        id: "call_seren",
        text:    { en: "Call Seren in — confront him directly", tr: "Seren'i çağır — doğrudan yüzleş" },
        subtext: { en: "\"Confronting it is better than pretending you don't know.\"", tr: "\"Yüzleşmek bilmezden gelmekten iyidir.\"" },
        scene: {
          en: ["Seren entered. His face didn't change. Good soldier.", "\"Last night's meeting.\"", "Long silence.", "\"We discussed the city's future.\"", "\"And my role.\"", "\"That too.\"", "\"Instead of asking me directly — a secret meeting.\"", "\"Because people who ask directly don't get answers, General.\"", "This was true. And it was heavy."],
          tr: ["Seren girdi. Yüzü değişmedi. İyi asker.", "\"Dün geceki toplantı.\"", "Uzun sessizlik.", "\"Şehrin geleceğini konuştuk.\"", "\"Ve benim rolümü.\"", "\"Onu da.\"", "\"Bana doğrudan sormak yerine gizli toplantı—\"", "\"Çünkü doğrudan soranlar cevap alamıyor, General.\"", "Bu doğruydu. Ve ağırdı."]
        },
        effect: { technology: 5, happiness: 5 },
        flags:  { kael_Y5: "direct", kael_seren: "challenged" }
      },
      {
        id: "join_meeting",
        text:    { en: "Join the meeting yourself — lead it", tr: "Toplantıya kendin katıl — yönet" },
        subtext: { en: "\"If they're discussing the city's future, the General belongs there.\"", tr: "\"Şehrin geleceğini konuşuyorlarsa General de olmalı.\"" },
        scene: {
          en: ["Two days later. Seven officers. And you.", "Everyone sat in silence at first.", "\"What is the army's role in this city?\" someone asked.", "\"What do you think, General?\"", "You paused. Then honestly:", "\"I don't know yet. But I'm here to find out.\"", "This was the first real conversation."],
          tr: ["İki gün sonra. Yedi subay. Ve sen.", "Herkes önce sessiz oturdu.", "\"Ordunun bu şehirdeki rolü ne?\" diye sordu biri.", "\"Ne düşünüyorsunuz, General?\"", "Duraksadın. Sonra dürüstçe:", "\"Henüz bilmiyorum. Ama öğrenmek için buradayım.\"", "Bu ilk gerçek konuşmaydı."]
        },
        effect: { military: 10, happiness: 10, technology: 6 },
        flags:  { kael_Y5: "joined", kael_seren: "partner" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  KAEL  ·  YIL 10  ·  İTTİFAK
  // ──────────────────────────────────────
  kael_10: {
    id: "kael_10", char: "kael", year: 10,
    category: { en: "— YEAR TEN —",      tr: "— ONUNCU YIL —" },
    title:    { en: "THE ALLIANCE OFFER", tr: "İTTİFAK TEKLİFİ" },
    opening: {
      en: [
        "Ten years. The army is strong. The city has grown.",
        "This morning an envoy arrived from the north.",
        "Northern City Confederation — three small allied cities — brings a proposal:",
        "A permanent defensive alliance. Mutual military aid. Shared borders.",
        "This would make Aethon a regional power.",
        "Or a regional target."
      ],
      tr: [
        "On yıl. Ordu güçlü. Şehir büyüdü.",
        "Bu sabah kuzeyden bir elçi geldi.",
        "Kuzey Şehir Konfederasyonu — üç küçük şehir — bir teklif getiriyor:",
        "Kalıcı savunma ittifakı. Karşılıklı askeri yardım. Ortak sınır.",
        "Bu Aethon'u bölgesel bir güç yapardı.",
        "Ya da bölgesel bir hedefe."
      ]
    },
    choices: [
      {
        id: "council_first",
        text:    { en: "Bring it to all three councils — decide together", tr: "Üç meclise sun — birlikte karar ver" },
        subtext: { en: "\"A decision this size belongs to everyone.\"", tr: "\"Bu büyüklükte karar herkese ait.\"" },
        scene: {
          en: ["You called a joint session. Lonca and Temple both came.", "Varro's eyes lit up reading the terms.", "Aldric was more cautious: \"How binding is this?\"", "Two days of debate.", "Finally: a joint decision. Accept — but renegotiate terms."],
          tr: ["Ortak oturum topladın. Lonca ve Tapınak da geldi.", "Varro gözleri parlayarak okudu.", "Aldric daha temkinliydi: \"Bu ne kadar bağlayıcı?\"", "İki gün tartışma.", "Sonunda: ortak karar. Kabul — ama şartlar yeniden müzakere."]
        },
        effect: { economy: 8, military: 10, happiness: 6 },
        flags:  { kael_Y10: "council_decided", kael_councils_strong: true }
      },
      {
        id: "accept_solo",
        text:    { en: "Accept alone — military authority requires speed", tr: "Tek başına kabul et — hız önemli" },
        subtext: { en: "\"This can't wait for committee politics.\"", tr: "\"Bu komite siyasetini bekleyemez.\"" },
        scene: {
          en: ["\"Accepted,\" you told the envoy.", "When Varro heard, he was furious.", "Aldric remained silent. His silence spoke.", "The next morning, a formal objection arrived from the Temple."],
          tr: ["\"Kabul\" dedin elçiye.", "Varro öğrendiğinde sinirlendi.", "Aldric sessiz kaldı. Sessizliği konuşuyordu.", "Ertesi sabah Tapınak'tan resmi itiraz geldi."]
        },
        effect: { military: 15, economy: 6, happiness: -10 },
        flags:  { kael_Y10: "unilateral" }
      },
      {
        id: "refuse",
        text:    { en: "Refuse — wrong timing", tr: "Reddet — zamanlama yanlış" },
        subtext: { en: "\"A rare opportunity at the wrong moment is still wrong.\"", tr: "\"Yanlış zamandaki nadir fırsat hâlâ yanlıştır.\"" },
        scene: {
          en: ["\"Aethon isn't ready for this. Not yet.\"", "The envoy was surprised. \"This is a rare chance.\"", "\"I know. But rare plus wrong timing equals wrong.\"", "The envoy left. At the door, turned back:", "\"We'll bring this offer to the Eastern Empire.\""],
          tr: ["\"Aethon bunun için hazır değil. Henüz değil.\"", "Elçi şaşırdı. \"Bu nadir bir fırsat.\"", "\"Biliyorum. Ama nadir artı yanlış zamanlama yanlış demek.\"", "Elçi gitti. Kapıda döndü:", "\"Bu teklifi Doğu İmparatorluğu'na götüreceğiz.\""]
        },
        effect: { military: 8, economy: -6, happiness: 4 },
        flags:  { kael_Y10: "refused", kael_north_to_east: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  KAEL  ·  YIL 15  ·  DARBE SÖYLENTİSİ
  // ──────────────────────────────────────
  kael_15: {
    id: "kael_15", char: "kael", year: 15,
    category: { en: "— YEAR FIFTEEN —", tr: "— ON BEŞİNCİ YIL —" },
    title:    { en: "THE COUP RUMOR",   tr: "DARBE SÖYLENTİSİ" },
    opening: {
      en: [
        "Seren came one morning. His face was pale.",
        "\"General. There's a rumor in the city.\"",
        "\"What rumor?\"",
        "\"That the army is planning a coup.\"",
        "Something froze inside you.",
        "\"Who's saying this?\"",
        "\"It started in guild circles. But it's spreading fast.\""
      ],
      tr: [
        "Bir sabah Seren geldi. Yüzü soluktu.",
        "\"General. Şehirde bir söylenti var.\"",
        "\"Ne söylentisi?\"",
        "\"Ordunun bir darbe planladığı söylentisi.\"",
        "İçinde bir şey dondu.",
        "\"Kim söylüyor?\"",
        "\"Lonca çevrelerinde başladı. Ama hızla yayılıyor.\""
      ]
    },
    choices: [
      {
        id: "find_source",
        text:    { en: "Find the source — who started this?", tr: "Kaynağı bul — kim başlattı?" },
        subtext: { en: "\"A rumor without a source is a weapon without a hand.\"", tr: "\"Kaynaksız söylenti elsiz silahtır.\"" },
        scene: {
          en: ["A week of investigation.", "The trail led to the Guild. And behind the Guild — an Eastern Empire representative.", "Classic method: destabilize from within.", "Now you had a name. And a target."],
          tr: ["Bir hafta araştırma.", "İz Lonca'ya gidiyordu. Ve Lonca'nın arkasında — Doğu İmparatorluğu temsilcisi.", "Klasik yöntem: içeriden istikrarsızlaştırma.", "Artık bir ismin ve bir hedefin vardı."]
        },
        effect: { technology: 12, military: 5 },
        flags:  { kael_Y15: "investigate", kael_east_rumor: true }
      },
      {
        id: "power_statement",
        text:    { en: "Make a public statement — from strength", tr: "Kamuoyu açıklaması yap — güçten" },
        subtext: { en: "\"Let them know clearly who holds power here.\"", tr: "\"Gücü kimin tuttuğunu netçe bilsinler.\"" },
        scene: {
          en: ["\"The army is not planning a coup. But let everyone know this: if we did, who could stop us?\"", "Seren froze. \"General—\"", "\"I'm speaking from strength. Not threat.\"", "But that's not how the city heard it."],
          tr: ["\"Ordu darbe planlamıyor. Ama şunu bilsin herkes: Planlasak kim durduracak?\"", "Seren dondu. \"General—\"", "\"Güçten konuşuyorum. Tehditle değil.\"", "Ama halk böyle duymadı."]
        },
        effect: { military: 12, happiness: -15 },
        flags:  { kael_Y15: "power_show", kael_feared: true }
      },
      {
        id: "councils_together",
        text:    { en: "Go to all three councils — full transparency", tr: "Üç meclise git — tam şeffaflık" },
        subtext: { en: "\"The best answer to a lie is the truth, publicly.\"", tr: "\"Yalana en iyi cevap açık gerçektir.\"" },
        scene: {
          en: ["You called a joint session. Told them everything.", "\"Someone is spreading this rumor. I want to investigate together.\"", "Aldric looked at you. Something in his eyes shifted.", "\"Together,\" he said.", "For the first time — all three councils on the same side."],
          tr: ["Ortak oturum topladın. Her şeyi anlattın.", "\"Birisi bu söylentiyi yayıyor. Birlikte araştırmak istiyorum.\"", "Aldric sana baktı. Gözlerinde bir şey değişti.", "\"Birlikte\" dedi.", "İlk kez — üç meclis aynı cephede."]
        },
        effect: { military: 8, happiness: 10, technology: 8 },
        flags:  { kael_Y15: "transparent", kael_three_together: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  KAEL  ·  YIL 20  ·  GENERAL'İN SORUSU
  // ──────────────────────────────────────
  kael_20: {
    id: "kael_20", char: "kael", year: 20,
    category: { en: "— YEAR TWENTY —",      tr: "— YİRMİNCİ YIL —" },
    title:    { en: "THE GENERAL'S QUESTION", tr: "GENERAL'İN SORUSU" },
    opening: {
      en: ["Twenty years.", "Seren came. A different face today.", "\"General. Do you have retirement plans?\"", "Something froze inside you.", "This was the question that changed everything."],
      tr: ["Yirmi yıl.", "Seren geldi. Bugün farklı bir yüzle.", "\"General. Emeklilik planınız var mı?\"", "İçinde bir şey dondu.", "Bu her şeyi değiştirecek soruydu."]
    },
    choices: [
      {
        id: "designate_seren",
        text:    { en: "\"Yes. And you will carry this forward.\"", tr: "\"Evet. Ve sen devam ettireceksin.\"" },
        subtext: { en: "Designate Seren as your successor.", tr: "Seren'i halefi olarak belirle." },
        scene: {
          en: ["\"Are you ready?\"", "Seren looked at you. Long.", "\"I don't know.\"", "\"Good answer. That's exactly where readiness begins.\""],
          tr: ["\"Hazır mısın?\"", "Seren baktı. Uzun süre.", "\"Bilmiyorum.\"", "\"İyi cevap. Hazırlık tam oradan başlar.\""]
        },
        effect: { military: 10, happiness: 8 },
        flags:  { kael_successor: "seren", kael_succession_planned: true }
      },
      {
        id: "not_yet",
        text:    { en: "\"No — there's still work to do.\"", tr: "\"Hayır — hâlâ iş var.\"" },
        subtext: { en: "No one is ready enough yet.", tr: "Henüz kimse yeterince hazır değil." },
        scene: {
          en: ["\"No one ready enough to hand this to yet.\"", "\"When will they be?\"", "\"Unknown. But I'm still here.\""],
          tr: ["\"Görevi verebileceğim kadar hazır biri yok henüz.\"", "\"Ne zaman hazır olacak?\"", "\"Bilinmez. Ama ben hâlâ buradayım.\""]
        },
        effect: { military: 6 },
        flags:  { kael_Y20: "staying" }
      },
      {
        id: "constitution",
        text:    { en: "\"Yes — but first: a constitution.\"", tr: "\"Evet — ama önce: anayasa.\"" },
        subtext: { en: "Military power under civilian oversight.", tr: "Askeri güç sivil denetime tabi." },
        scene: {
          en: ["\"I'll retire. But when I do — you sign the constitution too.\"", "\"Military under civilian control.\"", "Seren thought. Long.", "\"That's fair,\" he said. \"And right.\""],
          tr: ["\"Emekli olurum. Ama olduğumda — sen de anayasayı imzalarsın.\"", "\"Askeri güç sivil denetime tabi.\"", "Seren düşündü. Uzun süre.", "\"Bu adil\" dedi. \"Ve doğru.\""]
        },
        effect: { military: 8, happiness: 12, technology: 10 },
        flags:  { kael_succession_planned: true, kael_Y20_constitution: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  KAEL  ·  YIL 25  ·  SON EMİR
  // ──────────────────────────────────────
  kael_25: {
    id: "kael_25", char: "kael", year: 25,
    category: { en: "— YEAR TWENTY-FIVE —", tr: "— YİRMİ BEŞİNCİ YIL —" },
    title:    { en: "THE LAST COMMAND",    tr: "SON EMİR" },
    opening: {
      en: [
        "Twenty-five years.",
        "Today Seren stands ready to take over.",
        "Or doesn't — depending on what you built.",
        "The city watches.",
        "As it always has."
      ],
      tr: [
        "Yirmi beş yıl.",
        "Bugün Seren görevi devralmaya hazır.",
        "Ya da değil — neyi inşa ettiğine bağlı.",
        "Şehir izliyor.",
        "Her zaman olduğu gibi."
      ]
    },
    choices: [
      {
        id: "full_transfer",
        text:    { en: "Hand over command — completely", tr: "Komutu devret — tamamen" },
        subtext: { en: "\"The city no longer needs a general. It needs a system.\"", tr: "\"Şehir artık general değil, sistem istiyor.\"" },
        scene: {
          en: ["Seren stood before you. Saluted.", "\"General.\"", "\"Not my title anymore.\"", "Seren raised his eyes. \"For me, always.\"", "You turned and walked. Didn't look back.", "Because behind you was something worth trusting. And things worth trusting are easy to leave behind."],
          tr: ["Seren karşında duruyordu. Selamlama yaptı.", "\"General.\"", "\"Artık benim değil bu unvan.\"", "Seren başını kaldırdı. \"Sizin için her zaman.\"", "Döndün ve yürüdün. Arkana bakmadın.", "Çünkü arkanda güvenilecek bir şey vardı. Ve güvenilecek şeyleri bırakmak kolaydı."]
        },
        effect: { military: 12, happiness: 15, technology: 8 },
        flags:  { kael_finale: "reformer" }
      },
      {
        id: "stay_advisor",
        text:    { en: "Transfer command — but stay as advisor", tr: "Komutu devret — ama danışman kal" },
        subtext: { en: "\"Experience doesn't disappear just because the title does.\"", tr: "\"Unvan gidince tecrübe gitmez.\"" },
        scene: {
          en: ["\"I'm stepping back. But I'll be here if you need me.\"", "Seren: \"I'll need you often.\"", "\"Less than you think.\""],
          tr: ["\"Geri çekiliyorum. Ama ihtiyacınız olursa buradayım.\"", "Seren: \"Sık sık ihtiyacım olacak.\"", "\"Düşündüğünden az.\""]
        },
        effect: { military: 10, happiness: 10 },
        flags:  { kael_finale: "elder_statesman" }
      },
      {
        id: "remain",
        text:    { en: "Stay — Aethon still needs you directly", tr: "Kal — Aethon hâlâ sana ihtiyaç duyuyor" },
        subtext: { en: "\"Not yet. Too much still at stake.\"", tr: "\"Henüz değil. Çok şey hâlâ tehlikede.\"" },
        scene: {
          en: ["You stayed.", "The city continued.", "Some things only end when the one holding them chooses to let go.", "You hadn't chosen. Not yet."],
          tr: ["Kaldın.", "Şehir devam etti.", "Bazı şeyler ancak tutan biri bırakmayı seçtiğinde biter.", "Sen henüz seçmemiştin."]
        },
        effect: { military: 15, happiness: -5 },
        flags:  { kael_finale: "unrivaled" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  SERA  ·  YIL 5  ·  GÜMRÜK SAVAŞI
  // ──────────────────────────────────────
  sera_5: {
    id: "sera_5", char: "sera", year: 5,
    category: { en: "— YEAR FIVE —",  tr: "— BEŞİNCİ YIL —" },
    title:    { en: "THE TARIFF WAR", tr: "GÜMRÜK SAVAŞI" },
    opening: {
      en: [
        "Five years on the Guild Council. You've learned much.",
        "This morning a document sat on Varro's desk.",
        "New tariff proposal: forty percent tax on goods entering the south gate.",
        "Who benefits? The old guild names.",
        "Who suffers? Small traders. Newcomers. The people you grew up beside.",
        "\"Varro. This is unfair.\"",
        "\"This is profitable.\" He saw no difference."
      ],
      tr: [
        "Beş yıl Lonca Meclisi'nde. Çok şey öğrendin.",
        "Bu sabah Varro'nun masasında bir belge duruyordu.",
        "Yeni gümrük tarifesi: Güney kapısından giren mallara yüzde kırk vergi.",
        "Kim yararlanır? Köklü lonca isimleri.",
        "Kim zarar görür? Küçük tüccarlar. Yanında büyüdüğün insanlar.",
        "\"Varro. Bu adaletsiz.\"",
        "\"Bu karlı.\" Bir fark görmüyordu."
      ]
    },
    choices: [
      {
        id: "internal_opposition",
        text:    { en: "Build opposition within the Guild", tr: "Lonca içinde muhalefet örgütle" },
        subtext: { en: "\"Change from within is more lasting.\"", tr: "\"İçeriden değişim daha kalıcı.\"" },
        scene: {
          en: ["You spoke to five members privately. Three supported you.", "In the session you stood: \"This proposal is against the Guild's long-term interests.\"", "Varro looked at you. Cold.", "\"Experience matters, Sera.\"", "\"Experience is not dogma.\"", "Voices rose. Something had shifted."],
          tr: ["Beş üyeyle özel konuştun. Üçü destekledi.", "Oturumda ayağa kalktın: \"Bu teklif Lonca'nın uzun vadeli çıkarlarına aykırı.\"", "Varro baktı. Soğuk.", "\"Tecrübe önemlidir, Sera.\"", "\"Tecrübe dogma değil.\"", "Ses yükseldi. Bir şeyler değişmişti."]
        },
        effect: { economy: 6, happiness: 8, technology: 5 },
        flags:  { sera_Y5: "internal" }
      },
      {
        id: "mobilize_traders",
        text:    { en: "Go to the market — organize the small traders", tr: "Pazara çık — küçük tüccarları örgütle" },
        subtext: { en: "\"The people this hurts should have a voice.\"", tr: "\"Bu karardan zarar görenler de söz sahibi olmalı.\"" },
        scene: {
          en: ["You went to the market streets. Spoke with every shopkeeper you knew.", "\"I'll object to this. But my voice alone may not be enough.\"", "Merchants signed a petition. One hundred signatures. Two hundred.", "You placed it on the Guild table.", "Varro's face changed. He hadn't expected this."],
          tr: ["Pazar sokaklarına çıktın. Tanıdığın her esnafla konuştun.", "\"Buna itiraz edeceğim. Ama sesim tek başıma yetmeyebilir.\"", "Esnaf dilekçe imzaladı. Yüz imza. İki yüz.", "Lonca masasına koydun.", "Varro'nun yüzü değişti. Bunu beklemiyordu."]
        },
        effect: { economy: 10, happiness: 15, military: -4 },
        flags:  { sera_Y5: "mobilized", sera_populist: true }
      },
      {
        id: "negotiate",
        text:    { en: "Meet Varro privately — find a compromise", tr: "Varro ile özel görüş — uzlaşma bul" },
        subtext: { en: "\"Winning an argument and solving a problem are different things.\"", tr: "\"Tartışmayı kazanmak ile sorunu çözmek farklı şeyler.\"" },
        scene: {
          en: ["You closed the door. Just the two of you.", "\"I can't support this as written. But I'm not entirely against it.\"", "\"Eighteen percent. Small trader exemption threshold.\"", "\"Deal.\"", "Not a full victory. But a start."],
          tr: ["Kapıyı kapattın. İkili.", "\"Bu haliyle destekleyemem. Ama tamamen karşı da değilim.\"", "\"On sekiz yüzde. Küçük tüccar muafiyet eşiği.\"", "\"Tamam.\"", "Tam zafer değil. Ama başlangıç."]
        },
        effect: { economy: 8, happiness: 4 },
        flags:  { sera_Y5: "negotiated", sera_varro: "deal" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  SERA  ·  YIL 10  ·  KUTSAL VERGİ
  // ──────────────────────────────────────
  sera_10: {
    id: "sera_10", char: "sera", year: 10,
    category: { en: "— YEAR TEN —",      tr: "— ONUNCU YIL —" },
    title:    { en: "THE HOLY DONATION", tr: "KUTSAL VERGİ" },
    opening: {
      en: [
        "Ten years. The Guild has changed — or you have.",
        "This morning: an announcement from the Temple.",
        "A donation campaign for the city's \"spiritual renewal.\"",
        "At the bottom: \"Voluntary contribution expected from trading houses.\"",
        "Voluntary. But from the temple.",
        "This was pressure. Politely packaged."
      ],
      tr: [
        "On yıl. Lonca değişti — ya da sen.",
        "Bu sabah Tapınak'tan bir duyuru geldi.",
        "Şehrin \"manevi yenilenmesi\" için bağış kampanyası.",
        "Alt kısımda: \"Ticaret evlerinden gönüllü katkı beklentisi.\"",
        "Gönüllü. Ama tapınaktan.",
        "Bu baskıydı. Nazikçe paketlenmiş."
      ]
    },
    choices: [
      {
        id: "dialogue",
        text:    { en: "Go to Aldric — ask directly", tr: "Aldric'e git — doğrudan sor" },
        subtext: { en: "\"Pressure works both ways.\"", tr: "\"Baskı iki yönlü çalışır.\"" },
        scene: {
          en: ["You went to the temple.", "\"It says voluntary. But merchants read it as mandatory.\"", "Aldric: \"It's not mandatory.\"", "\"But the message is.\"", "Long silence.", "\"What do you want, Sera?\"", "\"Transparency. Where does this money go, who decides.\""],
          tr: ["Tapınağa gittin.", "\"Gönüllü yazıyor. Ama tüccarlar zorunlu okuyor.\"", "Aldric: \"Zorunlu değil.\"", "\"Ama mesaj öyle.\"", "Uzun sessizlik.", "\"Ne istiyorsun, Sera?\"", "\"Şeffaflık. Bu para nereye gidiyor, kim karar veriyor.\""]
        },
        effect: { technology: 8, happiness: 5 },
        flags:  { sera_Y10: "dialogue", sera_aldric: "contacted" }
      },
      {
        id: "conditional_join",
        text:    { en: "Participate — but demand transparency", tr: "Katıl — ama şeffaflık talep et" },
        subtext: { en: "\"I'll give. But I'll know where it goes.\"", tr: "\"Vereceğim. Ama nereye gittiğini bileceğim.\"" },
        scene: {
          en: ["\"I'm participating. But I want the accounts open.\"", "The temple didn't expect this.", "Aldric considered. \"Reasonable.\"", "The campaign ran. Accounts were published. Other merchants followed — transparency made them comfortable.", "Something small had changed."],
          tr: ["\"Katılıyorum. Ama hesapların açık olmasını istiyorum.\"", "Tapınak bunu beklemiyordu.", "Aldric düşündü. \"Makul.\"", "Kampanya yürüdü. Hesaplar yayınlandı. Diğerleri de katıldı — şeffaflık rahatlatmıştı.", "Küçük bir şey değişmişti."]
        },
        effect: { economy: 10, happiness: 15, technology: 6 },
        flags:  { sera_Y10: "transparent_join", sera_transparency_record: true }
      },
      {
        id: "refuse",
        text:    { en: "Refuse — this is religious pressure", tr: "Reddet — bu dini baskı" },
        subtext: { en: "\"I won't mix merchants' faith with commerce.\"", tr: "\"İnancı ticaretle karıştırmayacağım.\"" },
        scene: {
          en: ["\"This is not voluntary. And I won't mix faith with commerce.\"", "You left the temple.", "Some called it principled.", "Some called it reckless.", "You didn't care what they called it."],
          tr: ["\"Bu gönüllü değil. Ve inancı ticaretle karıştırmayacağım.\"", "Tapınaktan çıktın.", "Bazıları ilkeli dedi.", "Bazıları deli.", "Onların ne dediği umurunda değildi."]
        },
        effect: { economy: 6, happiness: -8, military: 4 },
        flags:  { sera_Y10: "refused", sera_aldric: "adversary" }
      }
    ]
  },

  // ──────────────────────────────────────
  //  SERA  ·  YIL 15  ·  KARA GEMİ
  // ──────────────────────────────────────
  sera_15: {
    id: "sera_15", char: "sera", year: 15,
    category: { en: "— YEAR FIFTEEN —", tr: "— ON BEŞİNCİ YIL —" },
    title:    { en: "THE BLACK SHIP",   tr: "KARA GEMİ" },
    opening: {
      en: [
        "The harbor watchman came this morning. His voice was trembling.",
        "\"Ma'am. A ship arrived at midnight. No customs record. No manifest.\"",
        "\"Where is it from?\"",
        "\"We don't know. But it's flying a yellow flag — quarantine. And there's no one sick on board.\"",
        "Yellow flag. Uncustomized ship. In Aethon's harbor.",
        "Something was happening here."
      ],
      tr: [
        "Liman bekçisi bu sabah geldi. Sesi titriyordu.",
        "\"Hanım. Gece yarısı gelen bir gemi var. Gümrük defteri yok. Manifesto yok.\"",
        "\"Nereden geliyor?\"",
        "\"Bilmiyoruz. Ama sarı bayrak çekiyor — karantina. Ve hasta da yok gemide.\"",
        "Sarı bayrak. Gümrüksüz gemi. Aethon limanında.",
        "Bir şeyler oluyordu."
      ]
    },
    choices: [
      {
        id: "board",
        text:    { en: "Board the ship yourself — tonight", tr: "Gemiyi kendin incele — bu gece" },
        subtext: { en: "\"Some answers only come to those who seek them directly.\"", tr: "\"Bazı cevaplar sadece doğrudan arayana gelir.\"" },
        scene: {
          en: ["Night. Two trusted men. The harbor.", "You boarded.", "The captain wasn't sleeping.", "\"Who sent you?\"", "Long silence.", "\"The East.\"", "\"What did you bring?\"", "\"Letters. Not money. Letters for someone in this city.\"", "\"Who?\"", "\"I won't say. But I can show you.\""],
          tr: ["Gece. İki güvenilir adam. Liman.", "Gemiye çıktın.", "Kaptan uyumuyordu.", "\"Kim gönderdi sizi?\"", "Uzun sessizlik.", "\"Doğu.\"", "\"Ne getirdiniz?\"", "\"Mektuplar. Para değil. Şehirdeki birine mektuplar.\"", "\"Kime?\"", "\"Söylemem. Ama gösterebilirim.\""]
        },
        effect: { technology: 12, military: 4 },
        flags:  { sera_Y15: "boarded", sera_east_letters: true }
      },
      {
        id: "official_stop",
        text:    { en: "Stop it officially — demand documents", tr: "Resmi durdur — belgelerini iste" },
        subtext: { en: "\"Rules exist for exactly this reason.\"", tr: "\"Kurallar tam bu yüzden var.\"" },
        scene: {
          en: ["\"Stop the ship. We need customs documents.\"", "The captain objected: \"Diplomatic vessel. You can't touch us.\"", "\"There's no diplomatic immunity in Aethon's harbor. Documents?\"", "There were none.", "The ship was detained.", "And now it had to answer."],
          tr: ["\"Gemiyi durdur. Gümrük belgesi istiyoruz.\"", "Kaptan itiraz etti: \"Diplomatik gemi. Dokunamazsınız.\"", "\"Aethon limanında diplomatik muafiyet yok. Belgeleriniz?\"", "Belge yoktu.", "Gemi tutuklandı.", "Ve şimdi cevap vermek zorundaydı."]
        },
        effect: { military: 6, economy: 3 },
        flags:  { sera_Y15: "official", sera_ship_detained: true }
      },
      {
        id: "follow",
        text:    { en: "Let it go — but follow it", tr: "Bırak gitsin — ama takip et" },
        subtext: { en: "\"Not every ship is your problem. But every ship is information.\"", tr: "\"Her gemi senin sorunun değil. Ama her gemi bilgidir.\"" },
        scene: {
          en: ["You let it go. But you watched.", "Two days later the ship docked at a small cove outside the city.", "A meeting.", "With a jeweler. A guild member.", "This was very interesting."],
          tr: ["Bıraktın. Ama izledin.", "İki gün sonra gemi şehir dışında küçük bir koya yanaştı.", "Buluşma.", "Bir kuyumcuyla. Lonca üyesi.", "Bu çok ilginçti."]
        },
        effect: { technology: 8, military: 3 },
        flags:  { sera_Y15: "followed", sera_guild_mole: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  SERA  ·  YIL 20  ·  SERA'NIN TERCİHİ
  // ──────────────────────────────────────
  sera_20: {
    id: "sera_20", char: "sera", year: 20,
    category: { en: "— YEAR TWENTY —", tr: "— YİRMİNCİ YIL —" },
    title:    { en: "SERA'S CHOICE",   tr: "SERA'NIN TERCİHİ" },
    opening: {
      en: [
        "Twenty years.",
        "An unexpected visitor today.",
        "A young woman, twenty-three, with a folder in her hands.",
        "\"My name is Naia. I'm an accounts specialist. And I found irregularities in the Guild.\"",
        "\"Who do you work for?\"",
        "\"Until today — Varro. But now I came to you.\"",
        "She extended the folder."
      ],
      tr: [
        "Yirmi yıl.",
        "Bugün beklenmedik bir ziyaretçi.",
        "Genç bir kadın, yirmi üçünde, elinde bir dosya.",
        "\"Adım Naia. Hesap uzmanıyım. Ve Lonca'da usulsüzlük buldum.\"",
        "\"Kim için çalışıyorsunuz?\"",
        "\"Bu güne kadar — Varro için. Ama şimdi size geldim.\"",
        "Dosyayı uzattı."
      ]
    },
    choices: [
      {
        id: "take_file",
        text:    { en: "Take the file — read it carefully", tr: "Dosyayı al — dikkatle oku" },
        subtext: { en: "\"Information is always valuable. The question is what you do with it.\"", tr: "\"Bilgi her zaman değerlidir. Soru ne yapacağındır.\"" },
        scene: {
          en: ["Two hours. The file was dense.", "Varro's secret accounts. Five years. Money leaving the city.", "East? North? Unclear — but leaving.", "And a second name: someone close to you.", "You closed the file.", "\"Naia. You'll stay here tonight.\""],
          tr: ["İki saat. Dosya yoğundu.", "Varro'nun gizli hesapları. Beş yıl. Para şehir dışına çıkıyor.", "Doğu mu? Kuzey mi? Belirsiz — ama çıkıyor.", "Ve ikinci bir isim: sana yakın biri.", "Dosyayı kapattın.", "\"Naia. Bu gece burada kalacaksın.\""]
        },
        effect: { technology: 10, economy: 5 },
        flags:  { sera_Y20: "took_file", sera_naia: "trusted" }
      },
      {
        id: "protect_naia",
        text:    { en: "Protect Naia first — file second", tr: "Önce Naia'yı koru — sonra dosya" },
        subtext: { en: "\"The person who brought it matters more than what it contains.\"", tr: "\"Getiren insan içindekinden daha önemli.\"" },
        scene: {
          en: ["\"Come inside. You'll be safe here.\"", "Naia came. New home, new office.", "She had taken a risk bringing that folder.", "\"Now. Tell me everything, from the beginning.\""],
          tr: ["\"Gir içeri. Güvende olacaksın.\"", "Naia geldi. Yeni ev, yeni ofis.", "Bu dosyayı getirirken risk almıştı.", "\"Şimdi. Her şeyi anlat, baştan.\""]
        },
        effect: { happiness: 8, technology: 8, economy: 5 },
        flags:  { sera_Y20: "protected_naia", sera_naia: "loyal" }
      },
      {
        id: "refuse_file",
        text:    { en: "Refuse — this could be a trap", tr: "Reddet — bu tuzak olabilir" },
        subtext: { en: "\"Varro could have sent her. The file could be bait.\"", tr: "\"Varro göndermiş olabilir. Dosya yem olabilir.\"" },
        scene: {
          en: ["\"I can't take this file.\"", "Naia froze. \"Why?\"", "\"Because you don't know me well enough yet. And I don't know you.\"", "She left.", "Three days later: her home had been searched.", "This wasn't good."],
          tr: ["\"Bu dosyayı alamam.\"", "Naia dondu. \"Neden?\"", "\"Çünkü sizi henüz yeterince bilmiyorum. Ve siz beni.\"", "Gitti.", "Üç gün sonra: evi basılmıştı.", "Bu iyi değildi."]
        },
        effect: { military: 5, happiness: -10 },
        flags:  { sera_Y20: "refused", sera_naia_danger: true }
      }
    ]
  },

  // ──────────────────────────────────────
  //  SERA  ·  YIL 25  ·  SON ANLAŞMA
  // ──────────────────────────────────────
  sera_25: {
    id: "sera_25", char: "sera", year: 25,
    category: { en: "— YEAR TWENTY-FIVE —", tr: "— YİRMİ BEŞİNCİ YIL —" },
    title:    { en: "THE LAST DEAL",         tr: "SON ANLAŞMA" },
    opening: {
      en: [
        "Twenty-five years.",
        "Today the Guild holds its first general assembly.",
        "Every merchant — small or large — has a vote.",
        "This is the result of your reforms. Or not — depending on what you built.",
        "Naia is taking notes in the corner.",
        "The moderator: \"First speaker?\""
      ],
      tr: [
        "Yirmi beş yıl.",
        "Bugün Lonca'da ilk genel kurul.",
        "Her tüccar — küçük büyük — oy hakkına sahip.",
        "Bu senin reformlarının sonucu. Ya da değil — neyi inşa ettiğine bağlı.",
        "Naia köşede notlar alıyor.",
        "Moderatör: \"İlk konuşmacı?\""
      ]
    },
    choices: [
      {
        id: "speak_first",
        text:    { en: "Raise your hand — you lead this", tr: "Elini kaldır — sen yönet" },
        subtext: { en: "\"You started it. You should finish it.\"", tr: "\"Sen başlattın. Sen bitirmelisin.\"" },
        scene: {
          en: ["You spoke. The room listened.", "Twenty-five years compressed into ten minutes.", "When you finished, a long silence.", "Then applause. Not for you — for what you had built."],
          tr: ["Konuştun. Oda dinledi.", "Yirmi beş yıl on dakikaya sıkıştırıldı.", "Bitirince uzun bir sessizlik.", "Sonra alkış. Sana değil — inşa ettiğine."]
        },
        effect: { economy: 20, happiness: 15, technology: 10 },
        flags:  { sera_finale: "golden" }
      },
      {
        id: "let_others",
        text:    { en: "Put your hand down — let others start", tr: "Elini indir — başkalarının başlamasına izin ver" },
        subtext: { en: "\"The point was never for your voice to be loudest.\"", tr: "\"Amaç hiçbir zaman senin sesin en yüksek olması değildi.\"" },
        scene: {
          en: ["You lowered your hand.", "Silence.", "Then a young voice: \"I'll start.\"", "You sat. You listened.", "This was something new.", "Good new."],
          tr: ["Elini indirdin.", "Sessizlik.", "Sonra genç bir ses: \"Ben başlayayım.\"", "Oturdum. Dinledim.", "Bu yeni bir şeydi.", "İyi yeni bir şey."]
        },
        effect: { economy: 15, happiness: 25, technology: 12 },
        flags:  { sera_finale: "democratic" }
      },
      {
        id: "walk_out",
        text:    { en: "Step outside — let them run it themselves", tr: "Çık dışarıya — onlar yönetsin" },
        subtext: { en: "\"If it truly belongs to them, they don't need you.\"", tr: "\"Gerçekten onlarınsa — sana ihtiyaç duymuyorlar.\"" },
        scene: {
          en: ["You slipped out quietly.", "The assembly ran without you.", "An hour later Naia found you in the corridor.", "\"Why did you leave?\"", "\"To see if they could.\"", "\"Could they?\"", "You smiled. \"Go look.\""],
          tr: ["Sessizce çıktın.", "Kurul sensiz devam etti.", "Bir saat sonra Naia koridorda seni buldu.", "\"Neden çıktınız?\"", "\"Yapıp yapamayacaklarını görmek için.\"", "\"Yapabildiler mi?\"", "Gülümsedim. \"Git bak.\""]
        },
        effect: { economy: 18, happiness: 20, technology: 15 },
        flags:  { sera_finale: "architect" }
      }
    ]
  }

};

// ─── SCENARIO LOOKUP ───
function getScenarioForCurrentState() {
  if (!activeCharacter) return null;
  const y = getScenarioYear();
  if (!y) return null;
  const key = `${activeCharacter.id}_${y}`;
  return SCENARIOS[key] || null;
}
