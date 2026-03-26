// ─────────────────────────────────────────
//  ENDING SCENES
//  Each ending has: scene (typewriter prose),
//  tone (CSS colour tint), badge, title
// ─────────────────────────────────────────

const ENDING_SCENES = {

  // ══════════════════════════════
  //  DEFEAT ENDINGS
  // ══════════════════════════════

  // Happiness → 0  →  Rebellion
  happiness_lose: {
    tone: "tone-fire",
    badge: "DEFEAT",
    type: "lose",
    en: {
      title: "The Great Rebellion",
      scene: [
        "It begins before dawn.",
        "A single torch in the market square. Then another. Then a hundred.",
        "Your guards scatter — some join the crowd.",
        "By morning, the palace gates are ash. The throne room, empty.",
        "They did not hate you for being cruel. They hated you for making them feel nothing mattered.",
        "History will record a date. It will not record your name."
      ]
    },
    tr: {
      title: "Büyük İsyan",
      scene: [
        "Şafaktan önce başlıyor.",
        "Pazar meydanında tek bir meşale. Sonra bir tane daha. Sonra yüzlercesi.",
        "Muhafızların dağılıyor — bir kısmı kalabalığa katılıyor.",
        "Sabah olduğunda saray kapıları kül olmuş. Taht odası boş.",
        "Seni zalim olduğun için değil, her şeyin anlamsız olduğunu hissettirdiğin için nefret ettiler.",
        "Tarih bir tarihi kaydedecek. Adını kaydetmeyecek."
      ]
    }
  },

  // Economy → 0  →  Ruin
  economy_lose: {
    tone: "tone-silence",
    badge: "DEFEAT",
    type: "lose",
    en: {
      title: "Economic Ruin",
      scene: [
        "The treasury master comes in the morning, as always.",
        "He places a single ledger on your desk. Opens it to the last page.",
        "The column of numbers ends. No ink follows.",
        "By afternoon, the creditors are at the gates. By evening, the granaries are padlocked by foreign hands.",
        "A civilization does not collapse loudly. It goes quiet — one unpaid debt at a time.",
        "Outside, a merchant packs his cart. He will find another city."
      ]
    },
    tr: {
      title: "Ekonomik Çöküş",
      scene: [
        "Hazine başkanı her zamanki gibi sabah geliyor.",
        "Masana tek bir defter bırakıyor. Son sayfaya açıyor.",
        "Rakam sütunu bitiyor. Ardından mürekkep yok.",
        "Öğleden sonra alacaklılar kapıda. Akşam olduğunda tahıl ambarları yabancı ellerce kilitleniyor.",
        "Bir medeniyet yüksek sesle çökmez. Ödenmemiş her borçla birlikte sessizleşir.",
        "Dışarıda bir tüccar arabasını topluyor. Başka bir şehir bulacak."
      ]
    }
  },

  // Military → 0  →  Conquered
  military_lose: {
    tone: "tone-war",
    badge: "DEFEAT",
    type: "lose",
    en: {
      title: "Conquered",
      scene: [
        "The walls fall at noon.",
        "Not with a great battle — there is no army left to fight one.",
        "The enemy general rides through the main gate slowly, almost bored.",
        "Your advisors kneel. You stand a moment longer than you should.",
        "He does not execute you. That would make you memorable.",
        "Instead, he gives you a small room in the east wing and a window with no view.",
        "Outside, your city learns a new name."
      ]
    },
    tr: {
      title: "Fethedildi",
      scene: [
        "Surlar öğleyin düşüyor.",
        "Büyük bir savaşla değil — savaşacak ordu kalmadı.",
        "Düşman general ana kapıdan yavaşça, neredeyse sıkılarak giriyor.",
        "Danışmanların diz çöküyor. Sen gereğinden bir an daha ayakta duruyorsun.",
        "Seni idam etmiyor. Bu seni akılda kalıcı yapardı.",
        "Bunun yerine doğu kanadında küçük bir oda ve manzarasız bir pencere veriyor.",
        "Dışarıda şehrin yeni bir isim öğreniyor."
      ]
    }
  },

  // Population → 0  →  Collapse
  population_lose: {
    tone: "tone-plague",
    badge: "COLLAPSE",
    type: "lose",
    en: {
      title: "The Last Silence",
      scene: [
        "There is no uprising. No invasion. No dramatic moment.",
        "The streets simply... empty.",
        "First the poorest districts. Then the craftsmen's quarter. Then the merchants.",
        "One morning you walk to the balcony and hear no voices below.",
        "A dog crosses the square. A bird lands on the fountain edge.",
        "Somewhere in the archives, your decrees are still perfectly filed.",
        "No one is left to read them."
      ]
    },
    tr: {
      title: "Son Sessizlik",
      scene: [
        "İsyan yok. İstila yok. Dramatik bir an yok.",
        "Sokaklar sadece... boşalıyor.",
        "Önce en yoksul mahalleler. Sonra zanaatkârlar çarşısı. Sonra tüccarlar.",
        "Bir sabah balkona çıkıyorsun ve aşağıdan ses duyamıyorsun.",
        "Bir köpek meydanı geçiyor. Bir kuş çeşmenin kenarına konuyor.",
        "Arşivlerin bir yerinde kararnamelerin hâlâ mükemmel biçimde dosyalanmış.",
        "Okuyan kalmadı."
      ]
    }
  },

  // Assassinated (special)
  assassinated: {
    tone: "tone-war",
    badge: "DEFEATED",
    type: "lose",
    en: {
      title: "Assassinated",
      scene: [
        "The candle in your chamber gutters.",
        "You had dismissed the warning. Everyone dismisses warnings.",
        "The figure at your door is not a guard.",
        "There is a single moment of clarity — the one you should have had weeks ago.",
        "By morning, the court assembles without you.",
        "The throne is cold. It is always cold by morning."
      ]
    },
    tr: {
      title: "Suikaste Kurban Gitti",
      scene: [
        "Odandaki mum titriyor.",
        "Uyarıyı görmezden gelmiştin. Herkes uyarıları görmezden gelir.",
        "Kapındaki figür muhafız değil.",
        "Tek bir netlik anı geliyor — haftalar önce olması gereken an.",
        "Sabah olduğunda saray siz olmadan toplanıyor.",
        "Taht soğuk. Sabahları her zaman soğuktur."
      ]
    }
  },

  // ══════════════════════════════
  //  VICTORY ENDINGS
  // ══════════════════════════════

  // Technology → 120
  technology_win: {
    tone: "tone-stars",
    badge: "VICTORY",
    type: "win",
    en: {
      title: "The Age of Stars",
      scene: [
        "On the night your engineers light the sky, the whole city comes outside.",
        "Children point upward. Elders weep quietly and cannot explain why.",
        "The rocket carries no weapons. No treasure. Only instruments.",
        "And a small copper plate, engraved with the name of every civilization that tried before you.",
        "Your name is the last on the list.",
        "The stars were always there. You simply built the ladder."
      ]
    },
    tr: {
      title: "Yıldızlar Çağı",
      scene: [
        "Mühendislerinin gökyüzünü aydınlattığı gece tüm şehir dışarı çıkıyor.",
        "Çocuklar yukarıyı gösteriyor. Yaşlılar sessizce ağlıyor, nedenini açıklayamıyor.",
        "Roket silah taşımıyor. Hazine değil. Sadece aletler.",
        "Ve senden önce deneyen her medeniyetin adının kazındığı küçük bir bakır levha.",
        "Senin adın listede sonuncu.",
        "Yıldızlar hep oradaydı. Sen sadece merdiveni inşa ettin."
      ]
    }
  },

  // Economy → 120
  economy_win: {
    tone: "tone-gold",
    badge: "VICTORY",
    type: "win",
    en: {
      title: "The Golden Dominion",
      scene: [
        "There is a moment, sometime in the third decade of your reign, when the last rival market folds.",
        "No war was needed. No threat, even.",
        "Your currency is used in cities you have never visited.",
        "Your grain feeds children born under other flags.",
        "Power, you learned, is not the sword at the throat.",
        "It is the hand that holds the bread.",
        "You hold the bread."
      ]
    },
    tr: {
      title: "Altın Egemenlik",
      scene: [
        "Hükümdarlığının üçüncü on yılında bir noktada son rakip piyasa kapanıyor.",
        "Savaşa gerek olmadı. Tehdit bile gerekmedi.",
        "Para birimin hiç ziyaret etmediğin şehirlerde kullanılıyor.",
        "Tahılın başka bayraklar altında doğmuş çocukları besliyor.",
        "Gücün kılıç değil olduğunu öğrendin.",
        "Ekmek tutan el.",
        "Ekmeği tutan sensin."
      ]
    }
  },

  // Happiness → 120
  happiness_win: {
    tone: "tone-peace",
    badge: "VICTORY",
    type: "win",
    en: {
      title: "The Utopian Age",
      scene: [
        "A historian from a distant land visits your court to study the anomaly.",
        "She interviews commoners, craftsmen, soldiers, priests.",
        "She writes in her journal: 'They disagree constantly. They argue in the streets, in the taverns, in the council halls.'",
        "'And yet — they laugh. They build. They stay.'",
        "You never promised them perfection.",
        "You only made them believe that tomorrow was worth building.",
        "It was enough."
      ]
    },
    tr: {
      title: "Ütopya Çağı",
      scene: [
        "Uzak bir diyardan bir tarihçi bu anomaliyi incelemek için sarayına geliyor.",
        "Sıradan insanlarla, zanaatkârlarla, askerlerle, rahiplerle görüşüyor.",
        "Günlüğüne yazıyor: 'Sürekli tartışıyorlar. Sokaklarda, meyhanelerde, meclis salonlarında kavga ediyorlar.'",
        "'Ve yine de — gülüyorlar. İnşa ediyorlar. Kalıyorlar.'",
        "Onlara mükemmelliği hiç vaat etmedin.",
        "Sadece yarının inşa etmeye değer olduğuna inandırdın.",
        "Bu yeterliydi."
      ]
    }
  },

  // Military → 120
  military_win: {
    tone: "tone-glory",
    badge: "VICTORY",
    type: "win",
    en: {
      title: "The Unrivaled Empire",
      scene: [
        "The last rival general sends his sword. No battle required.",
        "Just the sight of your banners on the horizon was enough.",
        "Your advisors argue about what to conquer next.",
        "You sit with the sword in your hands for a long moment.",
        "You realize: the hardest enemy was never outside the walls.",
        "It was the temptation to keep going.",
        "You sheathe it. You go home.",
        "An empire that knows when to stop is an empire that lasts."
      ]
    },
    tr: {
      title: "Rakipsiz İmparatorluk",
      scene: [
        "Son rakip general kılıcını gönderiyor. Savaş gerekmedi.",
        "Ufukta bayraklarını görmek yeterliydi.",
        "Danışmanların bundan sonra neyin fethedileceğini tartışıyor.",
        "Kılıcı elinde tutarak uzun bir süre oturuyorsun.",
        "Fark ediyorsun: En zor düşman asla surların dışında değildi.",
        "Devam etme isteğiydi.",
        "Kılıfına sokuyorsun. Eve gidiyorsun.",
        "Ne zaman duracağını bilen bir imparatorluk, kalıcı olan imparatorluktur."
      ]
    }
  },

  // ─── SPECIAL ENDINGS ───────────────────────────────────

  // Military coup
  coup: {
    tone: "tone-war",
    badge: "OVERTHROWN",
    type: "lose",
    en: {
      title: "The Coup",
      scene: [
        "You hear boots on the marble before you see faces.",
        "The general who swore loyalty to you three years ago stands in the doorway.",
        "He does not meet your eyes.",
        "\"The council has voted,\" he says. \"It was unanimous.\"",
        "You are given a cloak. A horse. A direction.",
        "No execution — that would make you a martyr.",
        "Exile is quieter. Exile is forgotten.",
        "By nightfall, someone else sits on the throne. They reuse the same candles."
      ]
    },
    tr: {
      title: "Darbe",
      scene: [
        "Yüzleri görmeden önce mermerdeki adım seslerini duyuyorsun.",
        "Üç yıl önce sana sadakatini yemin eden general kapı boşluğunda duruyor.",
        "Gözlerine bakmıyor.",
        "\"Konsey oyladı\" diyor. \"Oybirliğiydi.\"",
        "Sana bir pelerin veriliyor. Bir at. Bir yön.",
        "İdam yok — bu seni şehit yapardı.",
        "Sürgün daha sessiz. Sürgün unutuluyor.",
        "Akşam olduğunda biri tahtına oturuyor. Aynı mumları kullanıyor."
      ]
    }
  },

  // Executed by council
  executed: {
    tone: "tone-silence",
    badge: "EXECUTED",
    type: "lose",
    en: {
      title: "By Order of the Council",
      scene: [
        "The charges are long. You stopped listening after the third one.",
        "The square is full — not with mourners, but with the curious.",
        "A reign ends the way most reigns end: not in glory, not in fire.",
        "In paperwork. In procedure. In a unanimous vote.",
        "The executioner is polite. Almost apologetic.",
        "Your last thought is not of legacy.",
        "It is of the window in your childhood home, and the light through it in the morning."
      ]
    },
    tr: {
      title: "Konseyin Kararıyla",
      scene: [
        "Suçlamalar uzun. Üçüncüsünden sonra dinlemeyi bıraktın.",
        "Meydan dolu — yas tutanlarla değil, merak edenlerle.",
        "Bir saltanat çoğu saltanatın bittiği gibi bitiyor: görkemle değil, ateşle değil.",
        "Evrakla. Usulle. Oybirliğiyle.",
        "Cellat kibar. Neredeyse özür diler gibi.",
        "Son düşüncen miras değil.",
        "Çocukluğunun evindeki pencere ve sabah o pencereden süzülen ışık."
      ]
    }
  },

  // Plague death
  plague_death: {
    tone: "tone-silence",
    badge: "FALLEN",
    type: "lose",
    en: {
      title: "Taken by the Plague",
      scene: [
        "You dismissed the physicians' warnings twice.",
        "The third time, they did not bother warning you.",
        "The fever came slowly. Then all at once.",
        "Your ministers governed in your name for six days before the announcement.",
        "The city did not riot. It grieved — briefly, quietly.",
        "Then it moved on.",
        "Cities always move on. That is what makes them cities."
      ]
    },
    tr: {
      title: "Veba Aldı",
      scene: [
        "Hekimlerin uyarılarını iki kez görmezden geldin.",
        "Üçüncüsünde seni uyarmaya bile zahmet etmediler.",
        "Ateş yavaş geldi. Sonra birden.",
        "Bakanların duyurudan önce altı gün adına yönetti.",
        "Şehir isyan etmedi. Yas tuttu — kısaca, sessizce.",
        "Sonra devam etti.",
        "Şehirler hep devam eder. Onları şehir yapan bu."
      ]
    }
  },

  // Military annihilation
  annihilated: {
    tone: "tone-war",
    badge: "CONQUERED",
    type: "lose",
    en: {
      title: "The Gates Opened from Within",
      scene: [
        "The army that crossed your border carried no siege equipment.",
        "They did not need it.",
        "Someone had already sent them the keys.",
        "You never learned who.",
        "In the histories of the empire that absorbed you, your civilization earns half a paragraph.",
        "A footnote about resistance. A footnote about the weather.",
        "Somewhere, a child is taught that you existed.",
        "They do not remember your name. Only the lesson you became."
      ]
    },
    tr: {
      title: "Kapılar İçeriden Açıldı",
      scene: [
        "Sınırını geçen ordu kuşatma ekipmanı taşımıyordu.",
        "İhtiyaçları yoktu.",
        "Birisi anahtarları çoktan göndermişti.",
        "Kimin olduğunu hiç öğrenemedin.",
        "Seni yutan imparatorluğun tarihlerinde medeniyetin yarım paragraf kazanıyor.",
        "Direniş hakkında bir dipnot. Hava durumu hakkında bir dipnot.",
        "Bir yerde bir çocuğa var olduğun öğretiliyor.",
        "Adını hatırlamıyorlar. Sadece olduğun dersi."
      ]
    }
  },

};
