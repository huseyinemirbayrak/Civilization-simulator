const CONSEQUENCE_EVENTS_TR = [
  {
    id: "con_assassin_ignored",
    text: "Küçümsediğin suikast planı gerçeğe dönüştü. Bir hançer hedefini buldu — seni değil, en yakın danışmanını. Saray kaos içinde.",
    choices: [
      { text: "Sarayı tasfiye et", effect: { military: +3, happiness: -11, economy: -5 }, flavor: "Hançerle birlikte güven de öldü." },
      { text: "Alenen yas tut, halkı topla", effect: { happiness: -5, military: +4 }, flavor: "Yas kararlılığa dönüşüyor." },
      { text: "Sessizce soruştur", effect: { technology: +3, military: -5, happiness: -8 }, flavor: "Gerçek beklenenden karanlık." }
    ],
    gameOverChance: 0,
  },
  {
    id: "con_assassin_ignored_fatal",
    text: "Küçümsediğin suikast girişimi söylenti değildi. Gecenin karanlığında odana girildi. Hükümdarlığın savaşta değil — sessizlikte sona erdi.",
    choices: [],
    isGameOver: true,
    gameOverResult: {
      type: "lose",
      title: "Suikaste Kurban Gitti",
      desc: "Uyarıyı görmezden geldin. Hançer görmezden gelmedi."
    }
  },
  {
    id: "con_plague_spread",
    text: "Görmezden gelmeyi seçtiğin hastalık salgına dönüştü. Üç mahalle karantinaya alındı. Sokaklar cenazeyle doldu.",
    choices: [
      { text: "Acil müdahale — hiçbir şeyi esirgemeden", effect: { economy: -14, population: -5, happiness: -5 }, flavor: "Geç eylem yoktan iyidir." },
      { text: "Şehri mühürle", effect: { population: -8, happiness: -11, economy: -8 }, flavor: "İlaç neredeyse hastalık kadar kötü." },
      { text: "İlahi müdahale için dua et", effect: { population: -14, happiness: -14, economy: -5 }, flavor: "Dualar yanıtsız kalıyor." }
    ]
  },
  {
    id: "con_border_collapse",
    text: "Korumasız bıraktığın sınır yarıldı. Akıncılar içeri doluşuyor, köyleri yakıp tahıl çalıyor.",
    choices: [
      { text: "Her şeyi seferber et", effect: { military: +4, economy: -14, happiness: -8 }, flavor: "Karşı saldırı çok pahalıya mal oluyor." },
      { text: "Ateşkes müzakere et", effect: { economy: -8, military: -8, happiness: -5 }, flavor: "Kanamayı durdurmak için ödüyorsun." },
      { text: "Sınır köylerini terk et", effect: { population: -8, happiness: -14 }, flavor: "Başkenti kurtardın. Köyler yanıyor." }
    ]
  },
  {
    id: "con_corruption_crisis",
    text: "Görmezden geldiğin yolsuzluk hazineyi içten çürüttü. Denetçiler geçen yılın vergilerinin üçte birinin hiç ulaşmadığını ortaya koydu.",
    choices: [
      { text: "Aleni yargılama", effect: { economy: +4, happiness: -8, military: +3 }, flavor: "Kafalar gidiyor. Defterler dengeleniyor." },
      { text: "Sessiz reform", effect: { economy: +3, technology: +3, happiness: -4 }, flavor: "Yavaş ama istikrarlı." },
      { text: "Yönetimin bedeli olarak kabul et", effect: { economy: -11, happiness: -5 }, flavor: "Artık köklü bir emsal." }
    ]
  },
  {
    id: "con_famine",
    text: "Uyarıldığın hasat başarısızlığı geldi çattı. Tahıl ambarları boş. İnsanlar sokaklarda aç.",
    choices: [
      { text: "Acil gıda ithalatı", effect: { economy: -14, happiness: +3, population: -3 }, flavor: "Ödünç tahıl, ödünç zaman." },
      { text: "Sıkı karne uygula", effect: { happiness: -11, population: -5, economy: -5 }, flavor: "Düzen sağlandı, zar zor." },
      { text: "Hiçbir şey yapma ve umut et", effect: { population: -14, happiness: -14, economy: -8 }, flavor: "Umut bir politika değildir." }
    ]
  },
  {
    id: "con_debt_called",
    text: "Borç aldığın bankacılık evi borcunu talep etti — hemen, tam tutarıyla. Hazinenin karşılayamaz.",
    choices: [
      { text: "Asil varlıklarına el koy", effect: { economy: +5, happiness: -11, military: -5 }, flavor: "Hayatta kaldın. Müttefiklerin affetmiyor." },
      { text: "Temerrüde düş ve yeniden yapılandır", effect: { economy: -14, technology: -5, happiness: -8 }, flavor: "İtibar mahvoldu. Yeniden inşa yıllar alıyor." },
      { text: "Rakip bir ulustan borç al", effect: { economy: +3, military: -8, happiness: -5 }, flavor: "Yağmurdan kaçarken doluya tutuldun." }
    ]
  },

  // ─── SUİKASTÇI YAKALANDI (uyarı — fatalChance ıskaladığında ateşlenir) ───
  {
    id: "con_assassin_caught",
    category: "entrika",
    text: "Muhafızların gece yarısı saraya girmeye çalışan maskeli birini tutukladı. Sorgu altında itiraf etti: seni öldürmek için gönderilmiş.",
    choices: [
      { text: "Suikastçıyı alenen idam et", effect: { military: +5, happiness: +4, economy: -3 }, flavor: "Gönderene net bir mesaj." },
      { text: "Daha fazla sorgula — destekçiyi bul", effect: { technology: +6, military: +3 }, flavor: "Bıçak değil, bıçağı ısmarlayan önemli." },
      { text: "Uyarıyla serbest bırak", effect: { happiness: -5, military: -3 }, flavor: "Merhamete yapılan bir kumar. Ya da aptallık." }
    ]
  },

  // ─── DARBE GİRİŞİMİ (anlık ölüm) ───
  {
    id: "con_coup_fatal",
    text: "Subaylar şafakta harekete geçti. Pencereye ulaşmadan yatak odanın kapısı kırıldı. Darbe söylentiden ibaret değilmiş.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "coup" }
  },

  // ─── KONSEYİN İNFAZI ───
  {
    id: "con_executed",
    text: "Konseyin oyu oybirliğiyle çıktı. Suçlamalar meydanda yüksek sesle okundu. Sana bir saat verildi. Hükümdarlığın savaşla değil — evrakla bitiyor.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "executed" }
  },

  // ─── VEBA ÖLÜMÜ ───
  {
    id: "con_plague_fatal",
    text: "Görmezden geldiğin hastalık saraya ulaştı. Şifacılar geceyi uykusuz geçirdi. Yetmedi. İnşa ettiğin medeniyet senden uzun yaşayacak — ama ancak.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "plague_death" }
  },

  // ─── ASKERİ YIKIM ───
  {
    id: "con_annihilated",
    text: "Sınırını geçen ordu her tahmininin üç katıydı. Savaş olmadı — sadece bir geçit töreni. Kapılar içeriden açıldı.",
    choices: [],
    isGameOver: true,
    gameOverResult: { type: "lose", endingKey: "annihilated" }
  },

];

const DISASTER_EVENTS_TR = [
  {
    id: "dis001", category: "afet",
    text: "Yıkıcı bir yangın ticaret çarşısını yakıp kavurdu. Şafaktan önce mahallenin yarısı kül oldu.",
    choices: [
      { text: "Hemen yeniden inşa et", effect: { economy: -11, happiness: -5 }, flavor: "Küllerin içinden taş yükseliyor, yavaşça." },
      { text: "Çarşıyı taşı", effect: { economy: -8, population: -5, happiness: -8 }, flavor: "Yerinden edilme kini besler." },
      { text: "Hayatta kalanları kendi başlarına bırak", effect: { economy: -14, happiness: -11, population: -3 }, flavor: "Terk ediliş unutulmaz." },
      { text: "Acil durum ilan et — tüm harcamaları dondur", effect: { economy: -5, happiness: -8, technology: -5 }, flavor: "Kemer sıkma zaman kazandırır. Başka bir şey değil." },
    ]
  },
  {
    id: "dis002", category: "afet",
    text: "Yıkıcı bir fırtına limanını ve üç deniz aracını bir gecede mahvetti.",
    choices: [
      { text: "Acil yeniden inşaat", effect: { economy: -14, military: -5 }, flavor: "Gemiler yeniden yüzecek. Eninde sonunda." },
      { text: "Limanı terk et", effect: { economy: -8, military: -11, happiness: -5 }, flavor: "Teslimiyete benzeyen stratejik geri çekilme." },
      { text: "Kalanları kurtar", effect: { economy: -8, technology: -5, military: -5 }, flavor: "Kırıntı hâlâ kırıntıdır." },
      { text: "Yabancı yardımla yeniden inşa et", effect: { economy: -5, military: -5, happiness: -8 }, flavor: "Yardım ip bağlı gelir." },
    ]
  },
  {
    id: "dis003", category: "afet",
    text: "Gizemli bir hastalık ordunu vurdu. Askerlerin yarısı yatağa düştü.",
    choices: [
      { text: "Kışlaları karantinaya al", effect: { military: -11, happiness: -5 }, flavor: "Kontrol altında. Zar zor." },
      { text: "Devam et — eğitime ara verme", effect: { military: -14, population: -5 }, flavor: "Hastalık şehre yayılıyor." },
      { text: "Alayı dağıt ve yeniden kur", effect: { military: -8, economy: -8 }, flavor: "Sıfırdan başla." },
      { text: "Yabancı hekimler getirt", effect: { military: -5, economy: -8, technology: +3 }, flavor: "Bilgi ithal edilir. Gurur edilmez." },
    ]
  },
  {
    id: "dis004", category: "afet",
    text: "Arka arkaya hasat başarısızlıkları tahıl ambarlarını tehlikeli seviyelere düşürdü.",
    choices: [
      { text: "Her fiyata ithalat yap", effect: { economy: -14, happiness: -3 }, flavor: "Pahalı merhamet." },
      { text: "Her şeyi karneye bağla", effect: { happiness: -11, population: -5 }, flavor: "Açlık başta sessizdir." },
      { text: "Çiftçileri gıda üretimine zorunlu çalıştır", effect: { military: -5, economy: -5, happiness: -8 }, flavor: "Politika olarak çaresizlik." },
      { text: "Kraliyet ambarlarını aç", effect: { economy: -8, happiness: -5, population: -3 }, flavor: "Rezervler sonsuza kadar dayanmak için değildi." },
    ]
  },
  {
    id: "dis005", category: "afet",
    text: "Bir deprem ana su kemerini çökertti. Şehrin temiz su erişimi yarıya düştü.",
    choices: [
      { text: "Acil tamir", effect: { economy: -11, technology: -3 }, flavor: "Su yeniden akıyor, büyük bedelle." },
      { text: "Yedek olarak kuyu kaz", effect: { economy: -5, population: -5, happiness: -5 }, flavor: "Modern sorunlara ortaçağ çözümleri." },
      { text: "Suyu sıkı karneye bağla", effect: { happiness: -14, population: -5 }, flavor: "Susuzluk komşuları düşman yapar." },
      { text: "Nehirden ikmal hattı kur", effect: { economy: -5, technology: -5, happiness: -8 }, flavor: "Yavaş, kirli, ama işe yarıyor." },
    ]
  },
  {
    id: "dis006", category: "afet",
    text: "Eşkıyalar ana ticaret yolunu ele geçirdi. Ticaret durdu.",
    choices: [
      { text: "Askeri temizleme harekâtı", effect: { military: -5, economy: -8 }, flavor: "Yol temizlendi. Bedeli yüksekti." },
      { text: "Güvenli geçiş için fidye öde", effect: { economy: -11, military: -5 }, flavor: "Pişman olacağın bir emsal." },
      { text: "Ticareti yönlendir — mevsimi kaybet", effect: { economy: -14, happiness: -5 }, flavor: "Kaybedilen gelir, çözümsüz sorun." },
      { text: "Eşkıyalara af ve iş teklif et", effect: { military: -3, happiness: -5, economy: -5 }, flavor: "Çaresiz zamanlarda çaresiz önlemler." },
    ]
  },
  {
    id: "dis007", category: "afet",
    text: "İki hizip arasında dini ayaklanma patlak verdi. Gece olmadan üç tapınak yıkıldı.",
    choices: [
      { text: "Askeri baskı", effect: { military: -5, happiness: -11 }, flavor: "Zorla barış." },
      { text: "Acil arabuluculuk", effect: { economy: -5, happiness: -8, technology: -3 }, flavor: "Kelimeler kanamayı yavaşlatıyor." },
      { text: "Kendi kendine sönmesini bekle", effect: { happiness: -14, population: -5, economy: -5 }, flavor: "Beklenenden uzun sürüyor." },
      { text: "Her iki tarafın kışkırtıcılarını sürgüne gönder", effect: { happiness: -8, military: -3, economy: -3 }, flavor: "Enfeksiyonu durdurmak için ampütasyon." },
    ]
  },
  {
    id: "dis008", category: "afet",
    text: "Hazinenin içindeki bir casus ağı aylardır devlet mali sırlarını sızdırıyor. Hasar çoktan verildi.",
    choices: [
      { text: "Kovuştur ve yayınla", effect: { economy: -8, happiness: -5, military: -3 }, flavor: "Şeffaflık iki kez acıtıyor." },
      { text: "Sızıntıyı sessizce kapat", effect: { economy: -11, technology: -5 }, flavor: "Gömülü sırlar gitmez." },
      { text: "Tüm hazineyi yeniden yapılandır", effect: { economy: -14, technology: +3 }, flavor: "Ağrılı ameliyat, gerekli sonuç." },
      { text: "Tüm hazine personelini tasfiye et", effect: { economy: -8, happiness: -8, technology: -5 }, flavor: "İlaç neredeyse hastalık kadar kötü." },
    ]
  },
  {
    id: "dis009", category: "afet",
    text: "Ani seller ana ikmal yolundaki üç köprüyü yıktı. Kuzey toprakların mahsur kaldı.",
    choices: [
      { text: "Acil köprü inşaatı", effect: { economy: -11, technology: -3 }, flavor: "Taş ve kereste zamana karşı." },
      { text: "Deniz yoluyla ikmal", effect: { military: -5, economy: -8 }, flavor: "Daha yavaş, daha pahalı ama işe yarıyor." },
      { text: "Kuzey kendi başının çaresine baksın", effect: { population: -8, happiness: -11 }, flavor: "Bunu unutmayacaklar." },
      { text: "Acil ikmal — aşırı maliyetle", effect: { economy: -14, happiness: -3 }, flavor: "Sadakat pahalıya satın alındı." },
    ]
  },
  {
    id: "dis010", category: "afet",
    text: "Yabancı bir diplomat başkentte ölü bulundu. Kimse doğal ölüme inanmıyor.",
    choices: [
      { text: "Tam soruşturma başlat", effect: { military: -5, economy: -5, happiness: -5 }, flavor: "Gerçek nadiren temizdir." },
      { text: "Her türlü ilişkiyi reddet, heyeti sınır dışı et", effect: { military: -8, economy: -8 }, flavor: "İlişkiler çöküyor." },
      { text: "Savaşı önlemek için tazminat teklif et", effect: { economy: -14, happiness: -5 }, flavor: "Pahalı masumiyet." },
      { text: "Üçüncü bir tarafı alenen suçla", effect: { happiness: -5, military: -5, economy: -5 }, flavor: "Gerçeğe dönüşebilecek bir yalan." },
    ]
  },
  {
    id: "dis011", category: "afet",
    text: "Şiddetli bir kuraklık tarım arazilerini besleyen üç nehri kuruttu.",
    choices: [
      { text: "Acil sulama yatırımı yap", effect: { economy: -14, technology: -3 }, flavor: "Mühendislik doğaya karşı. Zar zor." },
      { text: "Tarım arazilerini geçici olarak terk et", effect: { population: -5, economy: -8, happiness: -8 }, flavor: "Başka mevsime savaşmak için geri çekil." },
      { text: "Tahıl ithal et ve dua et", effect: { economy: -11, happiness: -5 }, flavor: "Bağımlılık kendi başına bir kırılganlık." },
      { text: "Sıkı su karnesi uygula", effect: { happiness: -11, military: -3, economy: -5 }, flavor: "Baskı altında düzen." },
    ]
  },
  {
    id: "dis012", category: "afet",
    text: "Deniz filonunda isyan çıktı. Üç amiral devrildi.",
    choices: [
      { text: "İsyanı zor kullanarak bastır", effect: { military: -11, happiness: -5 }, flavor: "Sadakat korkuyla yeniden tesis edildi." },
      { text: "İsyancılarla müzakere et", effect: { military: -8, economy: -8 }, flavor: "İsyanla uzlaşmak." },
      { text: "Filoyu dağıt — sonra yeniden kur", effect: { military: -14, economy: -5 }, flavor: "Güvenilemeyen bir donanma donanma değildir." },
      { text: "Elebaşları kaçırsın — gerisini kurtar", effect: { military: -5, happiness: -8, economy: -5 }, flavor: "Gururdan önce pragmatizm." },
    ]
  },
  {
    id: "dis013", category: "afet",
    text: "Sahte altın piyasalara doldu — biri büyük ölçekte parayı ayarsız basıyor.",
    choices: [
      { text: "Acil para geri çağırma", effect: { economy: -14, happiness: -8 }, flavor: "Piyasalar durma noktasına geliyor." },
      { text: "Kaynak bulunana kadar ticareti dondur", effect: { economy: -11, technology: -3, happiness: -5 }, flavor: "Keskin bir soruna kaba çözüm." },
      { text: "Geçici olarak takasa geç", effect: { economy: -8, happiness: -8, technology: -5 }, flavor: "Medeniyetler daha kötüsünü yaşadı." },
      { text: "Kayıpları sessizce absorbe et", effect: { economy: -8, military: -5, happiness: -5 }, flavor: "Ödeme gücü pahasına istikrar." },
    ]
  },
  {
    id: "dis014", category: "afet",
    text: "Güçlü bir soylu bağımsızlığını ilan etti ve doğu sınırında asker topluyor.",
    choices: [
      { text: "İsyanı ezmek için yürü", effect: { military: -8, economy: -8, happiness: -5 }, flavor: "Kılıçla dayatılan birlik." },
      { text: "Müzakere et — tavizler ver", effect: { economy: -8, military: -5, happiness: -5 }, flavor: "Satın alınan barış kırılgandır." },
      { text: "Abluka uygula — aç bırak", effect: { military: -5, economy: -11, happiness: -5 }, flavor: "Sabır kuşatması." },
      { text: "Soylunun sessiz suikastı", effect: { military: -3, happiness: -8, technology: -3 }, flavor: "Cerrahın çözümü." },
    ]
  },
  {
    id: "dis015", category: "afet",
    text: "En deneyimli generalin rakip bir medeniyete geçti — askeri sırları da götürdü.",
    choices: [
      { text: "Alenen kına ve ara", effect: { military: -8, happiness: -5, economy: -5 }, flavor: "Kaynak tüketen bir adam avı." },
      { text: "Sessizce yerine geç ve devam et", effect: { military: -11, technology: -5 }, flavor: "Hasar verildi. Uyum sağla." },
      { text: "Dönüşü için af teklif et", effect: { military: -5, happiness: -8, economy: -5 }, flavor: "Gurur yutuldu. Belki dönerler." },
      { text: "Yeni subay eğitimini hızlandır", effect: { military: -8, economy: -8, technology: +3 }, flavor: "Kriz fırsat olarak." },
    ]
  },
];

const RISKY_EVENTS_TR = [
  {
    id: "risk001", category: "entrika",
    text: "Hayatına yönelik bir suikast planının fısıltıları kulağına ulaşıyor. Kaynak doğrulanmamış.",
    choices: [
      { text: "Hemen soruştur", effect: { military: +3, economy: -5 }, flavor: "Ölmekten iyisi var." },
      { text: "Saray muhafızını sessizce artır", effect: { military: +2, happiness: -3 }, flavor: "Paniksiz tetikte olmak." },
      {
        text: "Söylenti olarak geç",
        effect: {},
        flavor: "Büyük ihtimalle bir şey değil.",
        consequence: { eventId: "con_assassin_ignored", turnsLater: 3, fatalChance: 0.4, fatalEventId: "con_assassin_ignored_fatal", warningEventId: "con_assassin_caught" }
      }
    ]
  },
  {
    id: "risk002", category: "sosyal",
    text: "Hekimlerin doğu gecekondularında yayılan bir hastalık konusunda uyarıyor. Şimdilik kontrol altında.",
    choices: [
      { text: "Hekimleri hemen seferber et", effect: { economy: -8, population: +3 }, flavor: "Erken yakalandı." },
      { text: "Mahalleyi karantinaya al", effect: { happiness: -8, population: +2 }, flavor: "Sert ama etkili." },
      {
        text: "Büyük ihtimalle bir şey değil — izle",
        effect: { economy: +3 },
        flavor: "Yayılmaz herhalde.",
        consequence: { eventId: "con_plague_spread", turnsLater: 4, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk003", category: "askeri",
    text: "Sınır komutanın acil takviye talep ediyor. İstihbarat yakın bir baskın olduğunu gösteriyor.",
    choices: [
      { text: "Hemen takviye gönder", effect: { military: -3, economy: -5 }, flavor: "Güç gösterisi baskını önlüyor." },
      { text: "Daha küçük devriye gönder", effect: { military: -2, economy: -3 }, flavor: "Minimal ama bir şey." },
      {
        text: "Sınır tutar — yoksay",
        effect: { economy: +3, military: +2 },
        flavor: "Her zaman abartıyorlar.",
        consequence: { eventId: "con_border_collapse", turnsLater: 3, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk004", category: "ekonomi",
    text: "Bir denetçi üç hükümet bakanlığında şüpheli muhasebe işaretliyor. Sayılar tutmuyor.",
    choices: [
      { text: "Hemen tam denetim", effect: { economy: +4, happiness: -5 }, flavor: "Acı ama gerekli." },
      { text: "Sessiz iç inceleme", effect: { economy: +2, technology: +2 }, flavor: "Dikkatli ve kontrollü." },
      {
        text: "Raporu bastır",
        effect: { economy: +5, happiness: +3 },
        flavor: "Bilmeseler zarar vermez.",
        consequence: { eventId: "con_corruption_crisis", turnsLater: 5, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk005", category: "ekonomi",
    text: "Hasat tahminlerin karamsar. Danışmanlar şimdi tahıl rezervi oluşturmayı öneriyor.",
    choices: [
      { text: "Hemen rezerv oluştur", effect: { economy: -8, happiness: +2 }, flavor: "En kötüye hazır." },
      { text: "Kısmi stok", effect: { economy: -5 }, flavor: "Yoktan iyi." },
      {
        text: "Hasat iyi olacak",
        effect: { economy: +3, happiness: +2 },
        flavor: "İyimserlik temkinlilikten önce.",
        consequence: { eventId: "con_famine", turnsLater: 4, fatalChance: 0 }
      }
    ]
  },
  {
    id: "risk006", category: "ekonomi",
    text: "Bir bankacılık evi devasa kredi teklif ediyor — şartlar cazip görünüyor ama küçük yazılar yoğun.",
    choices: [
      { text: "Avukatlara dikkatlice incelet", effect: { technology: +2, economy: +3 }, flavor: "Sabır karşılığını veriyor." },
      { text: "Daha küçük, güvenli kredi al", effect: { economy: +5 }, flavor: "Muhafazakâr ama net." },
      {
        text: "Hemen imzala — kaçırılmaz fırsat",
        effect: { economy: +11 },
        flavor: "Cesur olan kazanır.",
        consequence: { eventId: "con_debt_called", turnsLater: 6, fatalChance: 0 }
      }
    ]
  },
];
