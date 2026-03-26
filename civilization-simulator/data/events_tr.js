const EVENTS_TR = [
  // ─── KEŞIF ───
  {
    id: "e001", category: "keşif",
    text: "Öncüler, doğu dağlarının ötesinde geniş ve verimli bir vadi keşfetti.",
    choices: [
      { text: "Bir yerleşim kur", effect: { population: 4, economy: -4, happiness: 3, military: -3 }, flavor: "Halkın yeni topraklarda serpiliyor." },
      { text: "Önce tüccarları gönder", effect: { economy: 4, technology: 3, military: -3 }, flavor: "Ticaret yolları zenginlik getirir." },
      { text: "Şimdilik bırak", effect: { happiness: 3 }, flavor: "Bazı şeyler dokunulmadan daha güzel." }
    ]
  },
  {
    id: "e002", category: "keşif",
    text: "Sınırlarının ucunda kadim bir harabe bulundu.",
    choices: [
      { text: "Kazı için fon ayır", effect: { technology: 5, economy: -11, happiness: 3 }, flavor: "Kayıp bir çağın eserleri unutulmuş bilgileri açığa çıkarıyor." },
      { text: "Hızlıca yağmala", effect: { economy: 4, happiness: -8 }, flavor: "Altın altındır, kökeni ne olursa olsun." },
      { text: "Mühürle", effect: { military: 3 }, flavor: "Bazı kapılar kapalı kalmalı." }
    ]
  },
  {
    id: "e003", category: "keşif",
    text: "Denizcilerin egzotik baharatlarla dolu haritasız bir adaya ulaştı.",
    choices: [
      { text: "Koloni kur", effect: { economy: 5, population: 3, military: -8 }, flavor: "Uzak koloni filizlenmeye başlıyor." },
      { text: "Keşif haklarını sat", effect: { economy: 5, technology: -3, military: -3 }, flavor: "Yabancı tüccarlarla kârlı bir anlaşma yapıldı." },
      { text: "Gizli tut", effect: { economy: 4, happiness: -4, technology: -3 }, flavor: "Özel tekelin düzenli kârı akıyor." }
    ]
  },
  {
    id: "e004", category: "keşif",
    text: "Uzak ticaret yollarının haritasıyla göçebe gezginler kapına geldi.",
    choices: [
      { text: "Rehber olarak kirala", effect: { economy: 4, technology: 3 }, flavor: "Yeni yollar yeni pazarlar açıyor." },
      { text: "Orduya katıl", effect: { military: 4, happiness: -8 }, flavor: "Hayatta kalma becerileri onları formidabl askerler yapıyor." },
      { text: "Geri gönder", effect: { happiness: 3 }, flavor: "Halkın tanıdık yüzleri tercih ediyor." }
    ]
  },
  {
    id: "e005", category: "keşif",
    text: "Şehrinin altında devasa ve keşfedilmemiş bir mağara sistemi bulundu.",
    choices: [
      { text: "Kaynak için kaz", effect: { economy: 4, population: -8 }, flavor: "Zenginlik bulundu ama tüneller can alıyor." },
      { text: "Yeraltı mahallesi inşa et", effect: { population: 4, economy: 3, technology: 3 }, flavor: "Şehir içinde şehir." },
      { text: "Girişi kapat", effect: { happiness: 3 }, flavor: "Bilinmeyen bilinmez kalabilir." }
    ]
  },

  // ─── ASKERİ ───
  {
    id: "m001", category: "askeri",
    text: "Komşu bir kabile, artan saldırganlıkla sınırlarını tehdit ediyor.",
    choices: [
      { text: "Orduyu hazırla", effect: { military: 4, economy: -11 }, flavor: "Askerler hazır bekliyor." },
      { text: "Barış müzakere et", effect: { happiness: 3, military: -11 }, flavor: "Diplomasi kazandı — şimdilik." },
      { text: "Vergi öner", effect: { economy: -14, happiness: -11 }, flavor: "Satın alınan barış kırılgandır." }
    ]
  },
  {
    id: "m002", category: "askeri",
    text: "Paralı asker grubu yüksek ücretle hizmet teklif ediyor.",
    choices: [
      { text: "Kirala", effect: { military: 5, economy: -14 }, flavor: "Profesyonel askerler savunmanı güçlendiriyor." },
      { text: "Daha düşük ücret müzakere et", effect: { military: 4, economy: -11, technology: 3 }, flavor: "İki taraf için de adil bir anlaşma." },
      { text: "Reddet", effect: { economy: 3, happiness: -8 }, flavor: "Kendi kendine yetmenin de bedeli var." }
    ]
  },
  {
    id: "m003", category: "askeri",
    text: "Generalin rakip bir şehir devletine önleyici saldırı öneriyor.",
    choices: [
      { text: "Seferi onayla", effect: { military: 4, economy: 4, happiness: -14 }, flavor: "Zafer hızlı ama halk tedirgin." },
      { text: "Reddet — barışı koru", effect: { happiness: 4, military: -8 }, flavor: "Halkın rahat bir nefes alıyor." },
      { text: "Önce diplomatik çözüm iste", effect: { technology: 3, economy: 3, happiness: 3 }, flavor: "Beklenmedik bir ittifak oluşuyor." }
    ]
  },
  {
    id: "m004", category: "askeri",
    text: "Korsanlar kıyı ticaret yollarına baskın yapıyor.",
    choices: [
      { text: "Donanma kur", effect: { military: 5, economy: -14, technology: 3 }, flavor: "Yeni donanman denizlere hükmediyor." },
      { text: "Korsan avcıları kirala", effect: { military: 3, economy: -14 }, flavor: "Hırsızı hırsız yakalar." },
      { text: "Ticareti karayla yönlendir", effect: { economy: -11, happiness: -8 }, flavor: "Uzun yollar, küçük kârlar." }
    ]
  },
  {
    id: "m005", category: "askeri",
    text: "Firar krizi orduyu içten zayıflatıyor.",
    choices: [
      { text: "Asker maaşını artır", effect: { military: 4, economy: -14 }, flavor: "Sadakatin bir bedeli var." },
      { text: "Firarcıları alenen yargıla", effect: { military: 3, happiness: -14 }, flavor: "Korku disiplini geri getiriyor." },
      { text: "Nedeni araştır", effect: { technology: 3, happiness: 3, military: -8 }, flavor: "Asıl sorun kendini gösteriyor." }
    ]
  },
  {
    id: "m006", category: "askeri",
    text: "Saray duvarları içinde yabancı bir casus yakalandı.",
    choices: [
      { text: "Sorgula ve idam et", effect: { military: 3, happiness: -11 }, flavor: "Düşmanlara bir mesaj gönderildi." },
      { text: "Çift ajan yap", effect: { technology: 4, military: 3, happiness: -5 }, flavor: "Bilgi artık iki yönde akıyor." },
      { text: "Nezaket jestiyle serbest bırak", effect: { happiness: 4, military: -6 }, flavor: "Merhamet bazen güçten daha güçlüdür." }
    ]
  },
  {
    id: "m007", category: "askeri",
    text: "Sınır kaleni yıllarca ihmal sonucunda çöküyor.",
    choices: [
      { text: "Hemen yeniden inşa et", effect: { military: 4, economy: -14 }, flavor: "Taş ve harç yeniden yükseliyor." },
      { text: "Modern tahkimat inşa et", effect: { military: 5, economy: -14, technology: 3 }, flavor: "Çağlar ötesi bir kale." },
      { text: "İç kısımlara çekil", effect: { military: -11, economy: -8, happiness: -11 }, flavor: "Stratejik geri çekilme yine de geri çekilmedir." }
    ]
  },

  // ─── EKONOMİ ───
  {
    id: "eco001", category: "ekonomi",
    text: "Tüccarlar şehir merkezine büyük bir çarşı inşa etmeyi öneriyor.",
    choices: [
      { text: "Tamamen finanse et", effect: { economy: 4, happiness: 3, population: 3, military: -4 }, flavor: "Yeni çarşıda ticaret filizleniyor." },
      { text: "Kamu-özel ortaklığı", effect: { economy: 4, happiness: 3, technology: -3 }, flavor: "Ortak yatırım, ortak kazanç." },
      { text: "Teklifi reddet", effect: { happiness: -8, economy: 3 }, flavor: "Tüccarlar söylenir ama geçer." }
    ]
  },
  {
    id: "eco002", category: "ekonomi",
    text: "Uzun süreli kuraklık hasatı tehdit ediyor.",
    choices: [
      { text: "Tahıl depolarını aç", effect: { economy: -14, happiness: 4, population: 3 }, flavor: "Halk doyuruldu. Kasalar inceldi." },
      { text: "Yiyeceği sıkı sınırla", effect: { economy: -8, happiness: -14, population: -8 }, flavor: "Açlık kini besler." },
      { text: "Sulama sistemine yatırım yap", effect: { economy: -14, technology: 4, happiness: 3 }, flavor: "Eski sorunun uzun vadeli çözümü." }
    ]
  },
  {
    id: "eco003", category: "ekonomi",
    text: "Yabancı bir tüccar loncası cazip ama münhasır bir ticaret teklifi yapıyor.",
    choices: [
      { text: "Münhasırlığı kabul et", effect: { economy: 5, happiness: -11, technology: 3 }, flavor: "Servet akıyor. Yerel tüccarlar çılgına dönüyor." },
      { text: "Açık koşullar müzakere et", effect: { economy: 6, technology: -5, military: -3 }, flavor: "Adil anlaşma herkese fayda sağlıyor." },
      { text: "Tamamen reddet", effect: { happiness: 3, economy: -8 }, flavor: "Bağımsızlığın bir bedeli var." }
    ]
  },
  {
    id: "eco004", category: "ekonomi",
    text: "Sınır yakınındaki bir nehirde altın bulundu.",
    choices: [
      { text: "Devlet kontrolünde madencilik", effect: { economy: 5, happiness: -8, military: 3 }, flavor: "Hazine büyüyor. İşçiler muhafız gözetiminde çalışıyor." },
      { text: "Madencilik haklarını sat", effect: { economy: 4, happiness: 3 }, flavor: "Kiradan kolay para." },
      { text: "Hakları vatandaşlara dağıt", effect: { happiness: 4, economy: -3, population: 3, technology: -3 }, flavor: "Her ailenin ülkede payı var." }
    ]
  },
  {
    id: "eco005", category: "ekonomi",
    text: "Enflasyon yükseliyor ve para birimi değer kaybediyor.",
    choices: [
      { text: "Daha fazla sikke bas", effect: { economy: -14, happiness: -11 }, flavor: "Daha fazla para, daha az değer." },
      { text: "Ekonomik reformlar başlat", effect: { economy: 3, technology: 3, happiness: -8 }, flavor: "Şimdi acı, sonra kazanç." },
      { text: "Ticari emtiaya bağla", effect: { economy: 3, happiness: 3, technology: 3 }, flavor: "İstikrar yavaş yavaş geri dönüyor." }
    ]
  },
  {
    id: "eco006", category: "ekonomi",
    text: "Bir bankacılık evi yüksek faizle genişlemeni finanse etmeyi teklif ediyor.",
    choices: [
      { text: "Krediyi al", effect: { economy: 5, population: 3, happiness: -11 }, flavor: "Borç büyümeyi körüklüyor." },
      { text: "Sadece kısmi kredi", effect: { economy: 4, happiness: -8 }, flavor: "Yönetilebilir risk." },
      { text: "Kendi kendini finanse et", effect: { economy: 3, happiness: 3, military: -5 }, flavor: "Yavaş ama güvenli." }
    ]
  },
  {
    id: "eco007", category: "ekonomi",
    text: "En büyük ticaret ortağın mallarına yeni tarifeler uyguluyor.",
    choices: [
      { text: "Karşı tarifelerle misilleme", effect: { economy: -14, military: 3, happiness: -8 }, flavor: "Ticaret savaşı başlıyor." },
      { text: "Yeni antlaşma müzakere et", effect: { economy: -8, technology: 3, happiness: 3 }, flavor: "Soğukkanlı kafalar kazanıyor." },
      { text: "Yeni ticaret ortakları bul", effect: { economy: 3, technology: 3, population: 3 }, flavor: "Çeşitlendirme değerini kanıtlıyor." }
    ]
  },

  // ─── TEKNOLOJİ ───
  {
    id: "t001", category: "teknoloji",
    text: "Bilginlerin yeni bir ekim rotasyonu yöntemi geliştirdi.",
    choices: [
      { text: "Ülke genelinde uygula", effect: { population: 4, economy: 3, happiness: -4, military: -3 }, flavor: "Gıda güvenliği dramatik biçimde artıyor." },
      { text: "Önce bir eyalette test et", effect: { technology: 3, population: 3, economy: -4 }, flavor: "Tedbirli ilerleme." },
      { text: "Tekniği yurt dışına sat", effect: { economy: 5, military: -5, population: -3 }, flavor: "Bilgi para oldu." }
    ]
  },
  {
    id: "t002", category: "teknoloji",
    text: "Bir mucit el emeğinin yerini alabilecek buhar makinesi sunuyor.",
    choices: [
      { text: "Geliştirmeye yatırım yap", effect: { technology: 5, economy: 4, happiness: -14, population: -11 }, flavor: "İlerleme işçilerin yerini alıyor." },
      { text: "Kademeli olarak benimse", effect: { technology: 4, economy: 3, happiness: -8 }, flavor: "Geçiş yönetildi, pürüzsüz değil." },
      { text: "Reddet — işçileri koru", effect: { happiness: 4, technology: -8 }, flavor: "Loncalar alkışlıyor. İlerleme bekliyor." }
    ]
  },
  {
    id: "t003", category: "teknoloji",
    text: "Yabancı bir üniversite bilginlerini değişim programına davet ediyor.",
    choices: [
      { text: "En iyi beyinlerini gönder", effect: { technology: 5, economy: -11 }, flavor: "Dönüşümle geri geliyorlar." },
      { text: "Onları burada ağırla", effect: { technology: 4, happiness: -5, economy: 3 }, flavor: "Şehrin kozmopolit bir enerji kazanıyor." },
      { text: "Bilgiyi korumak için reddet", effect: { technology: 3, happiness: -8 }, flavor: "İzolasyon durgunluk doğurur." }
    ]
  },
  {
    id: "t004", category: "teknoloji",
    text: "Mühendislerin temiz su sağlamak için su kemeri sistemi öneriyor.",
    choices: [
      { text: "İnşa et", effect: { technology: 4, population: 4, economy: -14, happiness: 3 }, flavor: "Temiz su halk sağlığını dönüştürüyor." },
      { text: "Önce kısmi sistem", effect: { technology: 3, population: 3, economy: -11 }, flavor: "Doğru yönde bir adım." },
      { text: "Kuyuları kullanmaya devam et", effect: { economy: 3, happiness: -8 }, flavor: "Gelenek tutuyor — şimdilik." }
    ]
  },
  {
    id: "t005", category: "teknoloji",
    text: "Yeni bir matbaa bilginin her zamankinden hızlı yayılmasını sağlıyor.",
    choices: [
      { text: "Özgür basını teşvik et", effect: { technology: 4, happiness: 4, military: -11 }, flavor: "Fikirler serbestçe yayılıyor. Kontrol gevşiyor." },
      { text: "Devlet kontrolünde basım", effect: { technology: 3, military: 3, happiness: -11 }, flavor: "Bilgi güçtür." },
      { text: "Tüccarlara lisans ver", effect: { economy: 4, technology: 3 }, flavor: "Ticaret ve bilgi iç içe geçiyor." }
    ]
  },
  {
    id: "t006", category: "teknoloji",
    text: "Astronomlar gözlemevi kulesi için fon istiyor.",
    choices: [
      { text: "Tamamen finanse et", effect: { technology: 4, happiness: 3, economy: -14 }, flavor: "Yıldızlar sırlarını açıklıyor." },
      { text: "Kısmi fonlama", effect: { technology: 3, economy: -8 }, flavor: "Bilim ilerliyor, yavaşça." },
      { text: "Fonları başka yere yönlendir", effect: { economy: 3, technology: -8 }, flavor: "Yıldızlar bekleyebilir." }
    ]
  },
  {
    id: "t007", category: "teknoloji",
    text: "Bir matematikçi muhasebeyi devrimleştirebilecek yeni bir sayı sistemi geliştirdi.",
    choices: [
      { text: "Resmi olarak benimse", effect: { technology: 4, economy: 4, happiness: -4, military: -3 }, flavor: "Defterler hiç bu kadar doğru olmamıştı." },
      { text: "Sadece okullarda öğret", effect: { technology: 3, happiness: 3, economy: -4 }, flavor: "Bir sonraki nesil faydalanacak." },
      { text: "Yoksay", effect: { technology: -8 }, flavor: "Şüpheciler her zaman pişman olur." }
    ]
  },

  // ─── SOSYAL ───
  {
    id: "s001", category: "sosyal",
    text: "Karizmatik bir rahip radikal vaazlarıyla büyük kalabalıklar çekiyor.",
    choices: [
      { text: "Hareketi destekle", effect: { happiness: 5, military: -11, economy: -8 }, flavor: "İman birleştirir — ve bazen kör eder." },
      { text: "İzle ama izin ver", effect: { happiness: 5, economy: -4, military: -3 }, flavor: "Özgürlük ve ihtiyat arasında denge." },
      { text: "Vaazları bastır", effect: { military: 3, happiness: -14 }, flavor: "Kalabalıklar dağılıyor. Kin biriyor." }
    ]
  },
  {
    id: "s002", category: "sosyal",
    text: "Doğu mahallelerinde yıkıcı bir veba baş gösterdi.",
    choices: [
      { text: "Bölgeyi karantinaya al", effect: { population: -11, happiness: -14, economy: -11 }, flavor: "Hastalık kontrol altına alındı. Zar zor." },
      { text: "Hekim ve ilaçlara yatırım yap", effect: { population: -8, economy: -14, technology: 3 }, flavor: "Tıp bilgisi trajedi içinde büyüyor." },
      { text: "Hiçbir şey yapma", effect: { population: -14, economy: -14, happiness: -14 }, flavor: "Ölü sayısı felaket boyutuna ulaşıyor." }
    ]
  },
  {
    id: "s003", category: "sosyal",
    text: "İşçi sınıfı örgütlenip daha kısa çalışma günü talep ediyor.",
    choices: [
      { text: "Taleplerini kabul et", effect: { happiness: 5, economy: -14 }, flavor: "İşçiler kutluyor. Verimlilik değişiyor." },
      { text: "Uzlaş — kilit sektörlerde kısalt", effect: { happiness: 3, economy: -8, technology: 3 }, flavor: "Makul bir orta yol." },
      { text: "Organizatörleri bastır", effect: { military: 3, happiness: -14, economy: 3 }, flavor: "Hareket ezildi — şimdilik." }
    ]
  },
  {
    id: "s004", category: "sosyal",
    text: "Ünlü bir filozof yönetimini sorgulayan bir eser yazıyor.",
    choices: [
      { text: "Eleştiriyi benimse", effect: { happiness: 4, technology: 3, military: -8 }, flavor: "Açık tartışma yönetişimi güçlendiriyor." },
      { text: "Saraya davet et", effect: { technology: 4, economy: -5, happiness: -3 }, flavor: "Çadırın içinde tutmak daha iyidir." },
      { text: "Sürgüne gönder", effect: { military: 3, happiness: -14, technology: -11 }, flavor: "Fikirler insanlar kadar kolay sürgüne gönderilemez." }
    ]
  },
  {
    id: "s005", category: "sosyal",
    text: "Çökmüş bir komşu devletten mülteciler sınırına akın ediyor.",
    choices: [
      { text: "Açık kolla karşıla", effect: { population: 5, economy: -14, happiness: -11 }, flavor: "Şehirlerin zorlanıyor ama büyüyor." },
      { text: "Kontrollü kabul", effect: { population: 3, economy: -8, happiness: 3 }, flavor: "Yönetilen bir yaklaşım." },
      { text: "Sınırları kapat", effect: { military: 3, happiness: -14, economy: 3 }, flavor: "Halkın kendini güvende hissediyor. Mülteciler hissetmiyor." }
    ]
  },
  {
    id: "s006", category: "sosyal",
    text: "Medeniyetin kuruluşunu kutlamak için büyük bir festival öneriliyor.",
    choices: [
      { text: "Masrafa bakma", effect: { happiness: 5, economy: -14 }, flavor: "Halk bunu nesiller boyu konuşacak." },
      { text: "Mütevazı kutlama", effect: { happiness: 3, economy: -8 }, flavor: "Sade sevinç hâlâ sevinçtir." },
      { text: "İptal et — işe odaklan", effect: { economy: 3, happiness: -14 }, flavor: "Sadece çalışmak..." }
    ]
  },
  {
    id: "s007", category: "sosyal",
    text: "Nüfus sayımı doğum oranlarında keskin bir düşüş ortaya koyuyor.",
    choices: [
      { text: "Kalabalık aileleri teşvik et", effect: { population: 4, economy: -14, happiness: 3 }, flavor: "Beşikler yeniden doluyor." },
      { text: "Göçe yatırım yap", effect: { population: 4, economy: -11, happiness: -8 }, flavor: "Eski şehirlere yeni kan." },
      { text: "Kişi başı verimliliğe odaklan", effect: { technology: 4, economy: 3 }, flavor: "Nitelik, niceliğin önünde." }
    ]
  },
  {
    id: "s008", category: "sosyal",
    text: "Ünlü bir mimar başkentini yeniden tasarlamak istiyor.",
    choices: [
      { text: "Büyük tasarımı kabul et", effect: { happiness: 4, economy: -14, technology: 3 }, flavor: "Güzellik içinde yeniden doğan bir şehir." },
      { text: "Sadece hedefli iyileştirmeler", effect: { happiness: 3, economy: -11 }, flavor: "Pratik güzellik." },
      { text: "Reddet — şehir yeterli", effect: { economy: 3, happiness: -8 }, flavor: "Ertelenmiş güzellik." }
    ]
  },
  {
    id: "s009", category: "sosyal",
    text: "Gladyatör oyunları halka eğlence olarak öneriliyor.",
    choices: [
      { text: "Arena inşa et", effect: { happiness: 5, economy: -14, military: 3 }, flavor: "Kalabalık coşuyor. Kan ve ekmek." },
      { text: "Sadece özel oyunlara izin ver", effect: { happiness: 3, economy: 3, technology: -3 }, flavor: "Eğlence devlet kontrolü olmadan gelişiyor." },
      { text: "Bu şiddeti yasakla", effect: { happiness: -11, technology: 3 }, flavor: "Daha aydınlanmış bir tutum, tutarsız biçimde benimseniyor." }
    ]
  },

  // ─── DİPLOMASİ ───
  {
    id: "d001", category: "diplomasi",
    text: "Güçlü bir imparatorluk saldırmazlık paktı teklif ediyor.",
    choices: [
      { text: "Paktı imzala", effect: { military: 3, economy: 3, happiness: 3 }, flavor: "Barış güvence altına alındı — en azından kağıt üzerinde." },
      { text: "Karşılıklı savunma müzakere et", effect: { military: 4, economy: -8 }, flavor: "Daha güçlü bir ittifak kuruldu." },
      { text: "Reddet — bağımsızlığı koru", effect: { military: -8, happiness: 3 }, flavor: "Her şeyden önce egemenlik." }
    ]
  },
  {
    id: "d002", category: "diplomasi",
    text: "Rakip bir medeniyet bağları güçlendirmek için kraliyet evliliği öneriyor.",
    choices: [
      { text: "Birleşimi kabul et", effect: { economy: 4, happiness: -4, military: 3 }, flavor: "İki hanedan bir oluyor." },
      { text: "Kabul et ama siyasi bağları sınırla", effect: { economy: 3, happiness: 3 }, flavor: "Diplomatik jest, başka bir şey değil." },
      { text: "Nezaketle reddet", effect: { happiness: -8, economy: -8 }, flavor: "İlişkiler soğuyor." }
    ]
  },
  {
    id: "d003", category: "diplomasi",
    text: "Uzak bir kıtadan egzotik hediyelerle büyükelçi geliyor.",
    choices: [
      { text: "Resmi ilişkiler kur", effect: { economy: 4, technology: 4, military: -5 }, flavor: "Yeni olasılıklarla dolu bir dünya açılıyor." },
      { text: "Hediyeleri kabul et, taahhütleri ertele", effect: { economy: 3, technology: 3, happiness: -3 }, flavor: "Temkinli diplomasi." },
      { text: "Geri gönder", effect: { happiness: -11 }, flavor: "Heba edilmiş bir fırsat." }
    ]
  },
  {
    id: "d004", category: "diplomasi",
    text: "İki müttefik devlet, sınır anlaşmazlığında arabuluculuk yapmanı istiyor.",
    choices: [
      { text: "Adil arabuluculuk yap", effect: { happiness: 3, economy: 3, technology: 3 }, flavor: "Bilgeliğin saygı kazanıyor." },
      { text: "Güçlü müttefiki kayır", effect: { military: 3, happiness: -11 }, flavor: "Realpolitik en saf haliyle." },
      { text: "Uzak dur", effect: { economy: 3, happiness: -8 }, flavor: "Tarafsızlığın da bedeli var." }
    ]
  },
  {
    id: "d005", category: "diplomasi",
    text: "Tabi devlet daha fazla özerklik talep ediyor.",
    choices: [
      { text: "Sınırlı özerklik ver", effect: { happiness: 3, economy: -8, military: -8 }, flavor: "Gevşetilmiş dizginler, hafifletilmiş yük." },
      { text: "Entegrasyonu güçlendir", effect: { economy: 3, happiness: -11, military: 3 }, flavor: "Daha sıkı kavrayış, daha büyük gerilim." },
      { text: "Müzakere aç", effect: { happiness: 3, technology: 3, economy: 3 }, flavor: "Barışçıl bir çözüm gelişiyor." }
    ]
  },

  // ─── DOĞA / AFETLER ───
  {
    id: "n001", category: "doğa",
    text: "Kıyı şehrini büyük bir deprem vurdu.",
    choices: [
      { text: "Acil yardım seferberliği", effect: { economy: -14, happiness: 3, population: -8 }, flavor: "Halk kriz anında desteklendiğini hissediyor." },
      { text: "Daha güçlü yeniden inşa et", effect: { economy: -14, technology: 4, population: -8 }, flavor: "Yeni şehir yüzyıllarca dayanacak." },
      { text: "Nüfusu içe yerleştir", effect: { population: -11, economy: -14, happiness: -11 }, flavor: "Acı ama pragmatik bir karar." }
    ]
  },
  {
    id: "n002", category: "doğa",
    text: "Seller üç çiftçi köyünü silip süpürdü.",
    choices: [
      { text: "Sel bariyerleri inşa et", effect: { economy: -14, technology: 3, population: 3 }, flavor: "Mühendislik doğanın tehdit ettiğini koruyor." },
      { text: "Çiftçileri yukarı taşı", effect: { economy: -11, population: -8, happiness: -8 }, flavor: "Aksaklık ama güvenlik." },
      { text: "Dua et ve bekle", effect: { happiness: -14, population: -11 }, flavor: "Eylemsiz iman yetersizdir." }
    ]
  },
  {
    id: "n003", category: "doğa",
    text: "Gece gökyüzünde nadir bir kuyruklu yıldız görünüyor, uğur ve kehanet söylentileri yayılıyor.",
    choices: [
      { text: "Uğurlu işaret ilan et", effect: { happiness: 4, military: 3, technology: -5 }, flavor: "Göksel işaret altında moral fırlıyor." },
      { text: "Astronomik araştırmayı finanse et", effect: { technology: 4, happiness: 3 }, flavor: "Korku merak oluyor." },
      { text: "Batıl inancı yoksay", effect: { economy: 3, happiness: -11 }, flavor: "Rasyonel liderler nadiren popülerdir." }
    ]
  },
  {
    id: "n004", category: "doğa",
    text: "Topraklarının yakınındaki bir yanardağ aktivite belirtileri göstermeye başladı.",
    choices: [
      { text: "Bölgeyi tahliye et", effect: { population: -11, economy: -14, happiness: -8 }, flavor: "Önce güvenlik." },
      { text: "İzle ve hazırlan", effect: { technology: 3, economy: -8 }, flavor: "Dikkatli sabır." },
      { text: "Belirtileri yoksay", effect: { economy: 3, population: -14, happiness: -14 }, flavor: "Patlama yıkıcı oluyor." }
    ]
  },
  {
    id: "n005", category: "doğa",
    text: "Doğu ovalarında çekirge sürüsü ürünleri yiyor.",
    choices: [
      { text: "İmha ekipleri konuşlandır", effect: { economy: -14, military: 3, technology: 3 }, flavor: "Sürü geri püskürtüldü." },
      { text: "Telafi için yiyecek ithal et", effect: { economy: -14, happiness: 3 }, flavor: "Yabancı tahıl açığı kapatıyor." },
      { text: "Mevsimin geçmesini bekle", effect: { economy: -14, population: -11, happiness: -14 }, flavor: "Acı dolu bir yıl." }
    ]
  },
  {
    id: "n006", category: "doğa",
    text: "Alışılmadık sert kışlar kuzey ikmal yollarını dondurdu.",
    choices: [
      { text: "Isıtmalı iç geçitler inşa et", effect: { technology: 4, economy: -14, happiness: 3 }, flavor: "Zorunluluktan doğan icat." },
      { text: "Kıştan önce stok yap", effect: { economy: -11, happiness: 3 }, flavor: "Hazırlık karşılığını veriyor." },
      { text: "Güneye yönlendir", effect: { economy: -8, military: -8 }, flavor: "Uzun yollar, yavaş ticaret." }
    ]
  },

  // ─── İÇ POLİTİKA ───
  {
    id: "p001", category: "politika",
    text: "Konseyin içinde bir hizip otoriteni baltalamak için plan yapıyor.",
    choices: [
      { text: "İfşa et ve sürgüne gönder", effect: { military: 3, happiness: -14, economy: -8 }, flavor: "Komplo ezildi. Güven aşınıyor." },
      { text: "Onları iktidara ortak et", effect: { happiness: 3, economy: 3, military: -8 }, flavor: "Coopte edilen rakipler ihtiyatlı müttefiklere dönüşüyor." },
      { text: "Yoksay — güven göster", effect: { happiness: 3, military: -11 }, flavor: "Güven kendi başına güçtür." }
    ]
  },
  {
    id: "p002", category: "politika",
    text: "Vatandaşlar yazılı bir kanun kodu talep ediyor.",
    choices: [
      { text: "Anayasa hazırla", effect: { happiness: 5, technology: 3, military: -11 }, flavor: "Yönetişimde yeni bir çağ başlıyor." },
      { text: "Mevcut gelenekleri kodifiye et", effect: { happiness: 3, economy: 3, population: -4 }, flavor: "Geleneğe hukuki form verildi." },
      { text: "Dirен — kararname ile yönet", effect: { military: 3, happiness: -14 }, flavor: "Mutlak güç mutlak yabancılaştırır." }
    ]
  },
  {
    id: "p003", category: "politika",
    text: "Asil bir aile konseyde kalıtsal bir koltuk talep ediyor.",
    choices: [
      { text: "Ver", effect: { economy: 4, happiness: -11, military: 3 }, flavor: "Servet nüfuz satın alıyor, her zaman olduğu gibi." },
      { text: "Bunun yerine seçilmiş konsey oluştur", effect: { happiness: 4, economy: -8, military: -8 }, flavor: "Demokrasi kıpırdıyor." },
      { text: "Kararlıca reddet", effect: { economy: -11, military: 3, happiness: 3 }, flavor: "Sert duruyorsun. Onlar kaynıyor." }
    ]
  },
  {
    id: "p004", category: "politika",
    text: "Bir taşra valisi tehlikeli derecede popüler oldu.",
    choices: [
      { text: "Başkente yükselt", effect: { happiness: 3, economy: 3, military: -8 }, flavor: "Dostlarını yakın tut." },
      { text: "Yolsuzluk araştır", effect: { military: 3, happiness: -11 }, flavor: "Kahramanların bile iskeleti var." },
      { text: "Bırak — iyi hizmet ediyor", effect: { happiness: 5, economy: -5, military: -3 }, flavor: "Güven kazanılır ve verilir." }
    ]
  },
  {
    id: "p005", category: "politika",
    text: "Hazine bakanın lüks mallara yeni vergi öneriyor.",
    choices: [
      { text: "Vergiyi uygula", effect: { economy: 4, happiness: -14 }, flavor: "Zenginler söyleniyor. Hazine büyüyor." },
      { text: "Tüm mallara eşit vergi", effect: { economy: 3, happiness: -11 }, flavor: "Adalet, kaba bir şekilde." },
      { text: "Reddet — yeni vergi yok", effect: { happiness: 3, economy: -11 }, flavor: "Popüler ama mali açıdan sorumsuz." }
    ]
  },

  // ─── KÜLTÜR & SANAT ───
  {
    id: "c001", category: "kültür",
    text: "Ünlü bir heykeltıraş medeniyetine anıt yaratmayı teklif ediyor.",
    choices: [
      { text: "Büyük heykel sipariş et", effect: { happiness: 4, economy: -14, technology: 3 }, flavor: "Taşa oyulmuş büyüklük sembolü." },
      { text: "Pratik kamu binası sipariş et", effect: { happiness: 3, economy: -11, population: 3 }, flavor: "Amaçla güzellik." },
      { text: "Kibir projesini reddet", effect: { economy: 3, happiness: -11 }, flavor: "Bazı liderler anıtlardan çok sonuçları tercih eder." }
    ]
  },
  {
    id: "c002", category: "kültür",
    text: "Bir şiir okulu isyanı romantikleştirerek etki kazanıyor.",
    choices: [
      { text: "Sanatları himaye et ve yönlendir", effect: { happiness: 3, economy: -8, technology: 3 }, flavor: "Yönlendirilen sanat kültür olur." },
      { text: "Subversif eserleri yasakla", effect: { military: 3, happiness: -14 }, flavor: "Yakılan kitaplar kutsal metinlere dönüşür." },
      { text: "Şairlerle kamuoyu önünde diyalog kur", effect: { happiness: 4, technology: 3, economy: -8 }, flavor: "Diyalog isyanı silahsızlandırır." }
    ]
  },
  {
    id: "c003", category: "kültür",
    text: "Yurt dışından usta bir aşçı başkentte mutfak okulu açmak istiyor.",
    choices: [
      { text: "Karşıla ve fonla", effect: { happiness: 4, economy: -4, population: 3, military: -3 }, flavor: "Şehir mutfak destinasyonu oluyor." },
      { text: "İzin ver ama fonlama", effect: { happiness: 3, economy: 3 }, flavor: "Kültür organik büyüyor." },
      { text: "Yabancı etkiyi reddet", effect: { happiness: -11, economy: -8 }, flavor: "İzolasyonun da bir tadı var." }
    ]
  },
  {
    id: "c004", category: "kültür",
    text: "Kütüphanelerin taşıyor — yeni bir arşiv acilen gerekli.",
    choices: [
      { text: "Büyük kütüphane inşa et", effect: { technology: 5, happiness: 3, economy: -14 }, flavor: "Binlerce yıl korunan bilgi." },
      { text: "Taş tabletlere oyarak sakla", effect: { technology: 3, economy: -11 }, flavor: "Daha mütevazı bir arşiv." },
      { text: "Kitapları illere dağıt", effect: { happiness: 4, technology: 3, economy: -11 }, flavor: "Bilgi dışarıya akıyor." }
    ]
  },
  {
    id: "c005", category: "kültür",
    text: "Gezici bir tiyatro topluluğu ülke genelinde oynamak için izin istiyor.",
    choices: [
      { text: "Kraliyet turu ver", effect: { happiness: 4, economy: 3 }, flavor: "Kahkaha ve dram her köşeye ulaşıyor." },
      { text: "Tarihin hakkında özgün oyunlar sipariş et", effect: { happiness: -4, technology: 3, economy: 3 }, flavor: "Sanat ve propaganda iç içe." },
      { text: "Sadece başkente kısıtla", effect: { happiness: 3, economy: 3 }, flavor: "Yoğunlaşmış kültür." }
    ]
  },

  // ─── DİN ───
  {
    id: "r001", category: "din",
    text: "Baş rahipler yeni bir tapınak inşaatı talep ediyor.",
    choices: [
      { text: "Büyük tapınağı inşa et", effect: { happiness: 5, economy: -14, military: 3 }, flavor: "İlahi lütuf, dediklerine göre, paha biçilmez." },
      { text: "Daha küçük türbe inşa et", effect: { happiness: 3, economy: -11 }, flavor: "Tanrılar mütevazı adakları da kabul eder." },
      { text: "Reddet — halka harca", effect: { economy: 3, happiness: -14 }, flavor: "Rahipler memnun değil." }
    ]
  },
  {
    id: "r002", category: "din",
    text: "Sapkın bir tarikat eski düzeni sorgulayan yeni bir inanç yayıyor.",
    choices: [
      { text: "Sapkınları zulmet", effect: { military: 3, happiness: -14, technology: -8 }, flavor: "Korku ortodoksluğu zorla kabul ettirir." },
      { text: "Dini çoğulculuğa izin ver", effect: { happiness: 4, technology: 3, military: -8 }, flavor: "Tolerans yeniliği doğurur." },
      { text: "Unsurları devlet dinine dahil et", effect: { happiness: 3, economy: 3, technology: 3 }, flavor: "İman evrilir ya da ölür." }
    ]
  },
  {
    id: "r003", category: "din",
    text: "Dini liderler kutsal bir yadigârın çalındığını iddia ediyor.",
    choices: [
      { text: "Kurtarma misyonu finanse et", effect: { economy: -14, happiness: 4, military: 3 }, flavor: "Yadigâr geri alındı. İman güçlendi." },
      { text: "Sessizce araştır", effect: { technology: 3, happiness: 3, economy: -8 }, flavor: "Gerçek daha karmaşık." },
      { text: "Sahte yadigâr ilan et", effect: { happiness: -14, technology: 3 }, flavor: "Akılcılığın düşmanları var." }
    ]
  },

  // ─── BİLİM & KEŞİF ───
  {
    id: "sc001", category: "bilim",
    text: "Simyacıların mahsul verimini iki katına çıkaran bir madde bulduğunu iddia ediyor.",
    choices: [
      { text: "Kitlesel üret ve dağıt", effect: { population: 4, economy: 4, technology: -4, military: -4 }, flavor: "Gıda bolluğu toplumu dönüştürüyor." },
      { text: "Önce küçük ölçekte test et", effect: { technology: 4, population: 3, economy: -5 }, flavor: "Temkinli bilim iyi bilimdir." },
      { text: "Formülü yurt dışına sat", effect: { economy: 5, technology: -4, military: -4 }, flavor: "Bilgi paraya çevrildi." }
    ]
  },
  {
    id: "sc002", category: "bilim",
    text: "Bir hekim hastalığın kirlenmiş su yoluyla yayıldığını keşfetti.",
    choices: [
      { text: "Su sistemini hemen yenile", effect: { economy: -14, population: 4, technology: 4 }, flavor: "Halk sağlığı devrimi." },
      { text: "Halkı eğit", effect: { happiness: 3, technology: 3, population: 3 }, flavor: "Bilgi can kurtarır." },
      { text: "Teoriyi reddet", effect: { population: -14, happiness: -11 }, flavor: "Cehalete bir ölüm fiyatı var." }
    ]
  },
  {
    id: "sc003", category: "bilim",
    text: "Bir mühendis büyük nehir üzerinde asma köprü öneriyor.",
    choices: [
      { text: "İnşa et", effect: { technology: 4, economy: 4, military: -6 }, flavor: "Ticaret ve seyahat devrimleşti." },
      { text: "Bunun yerine feribot hizmeti kur", effect: { economy: 3, population: 3, technology: -4 }, flavor: "Daha ucuz, daha yavaş, yeterli." },
      { text: "Çok riskli — reddet", effect: { economy: -8, technology: -8 }, flavor: "Başarısızlık korkusu kendi başarısızlığıdır." }
    ]
  },
  {
    id: "sc004", category: "bilim",
    text: "Bilginler yıldızları haritaladı ve yeni bir takvim öneriyor.",
    choices: [
      { text: "Yeni takvimi benimse", effect: { technology: 4, happiness: 3, economy: 3 }, flavor: "Zamanın kendisi rasyonelleştirildi." },
      { text: "Bir yıl test et", effect: { technology: 3, happiness: 3 }, flavor: "Tedbirli benimseme." },
      { text: "Eski takvimi koru", effect: { happiness: -8, technology: -8 }, flavor: "Değişim korkutucu." }
    ]
  },

  // ─── CASUSLUK & ENTRİKA ───
  {
    id: "i001", category: "entrika",
    text: "İstihbarat şefin seni öldürmeye yönelik yabancı bir komployu ortaya çıkardı.",
    choices: [
      { text: "Savaş gerekçesi olarak kullan", effect: { military: 4, happiness: -11, economy: -11 }, flavor: "Savaş halkı birleştiriyor." },
      { text: "Komployu sessizce engelle", effect: { military: 3, technology: 3 }, flavor: "Suikastçılar kayboluyor. Kimse soru sormuyor." },
      { text: "Kamuoyuyla paylaş — milleti kenetle", effect: { happiness: 4, military: 3, economy: -8 }, flavor: "Ortak düşman gibi birleştiren az şey var." }
    ]
  },
  {
    id: "i002", category: "entrika",
    text: "Casusların rakip bir ulusun gelişmiş silah tasarımlarını çalabilir.",
    choices: [
      { text: "Planları çal", effect: { military: 5, technology: 4, happiness: -11 }, flavor: "Etik bir yana — ordun ilerliyor." },
      { text: "Bunun yerine kendin geliştir", effect: { technology: 4, economy: -14, military: 3 }, flavor: "Daha yavaş ama sana ait." },
      { text: "İstihbaratı üçüncü tarafa sat", effect: { economy: 5, military: -8 }, flavor: "Pragmatik kâr arayışı." }
    ]
  },
  {
    id: "i003", category: "entrika",
    text: "Güvenilen bir danışmanın çift ajan olduğu ortaya çıktı.",
    choices: [
      { text: "Alenen idam et", effect: { military: 3, happiness: -11, economy: -8 }, flavor: "Güven bir lükstür." },
      { text: "Yanlış bilgi ver", effect: { military: 4, technology: 3, happiness: -5 }, flavor: "İhaneti tersine çevir." },
      { text: "Sessizce sürgüne gönder", effect: { happiness: 3, economy: 3 }, flavor: "Gösteri yerine merhamet." }
    ]
  },

  // ─── TİCARET ───
  {
    id: "tr001", category: "ticaret",
    text: "Doğu ile batıyı bağlayan İpek Yolu topraklarından geçmek üzere öneriliyor.",
    choices: [
      { text: "Rotaya yatırım yap", effect: { economy: 5, military: -8, technology: 3, happiness: 3 }, flavor: "Şehrin bilinen dünyanın merkezi oluyor." },
      { text: "Ağır geçiş ücreti al", effect: { economy: 5, happiness: -11 }, flavor: "Kârlı ama sevimsiz." },
      { text: "Yerel ticareti korumak için engelle", effect: { economy: -11, happiness: 3, military: 3 }, flavor: "Korumacılığın sınırları var." }
    ]
  },
  {
    id: "tr002", category: "ticaret",
    text: "Yeni liman ticaret kapasiteni iki katına çıkarabilir.",
    choices: [
      { text: "Büyük limanı inşa et", effect: { economy: 5, population: 3, technology: 3, happiness: 3 }, flavor: "Gemiler ufku dolduruyor." },
      { text: "Mevcut limanı genişlet", effect: { economy: 4, population: 3, happiness: -4 }, flavor: "Yeterli ve pratik." },
      { text: "Bunun yerine kara ticaretine yatırım", effect: { economy: 3, military: 3 }, flavor: "Yollar, gemiler değil." }
    ]
  },
  {
    id: "tr003", category: "ticaret",
    text: "Sahte para piyasalarına doluyor.",
    choices: [
      { text: "Para birimini yeniden tasarla", effect: { economy: 3, technology: 3, military: -5 }, flavor: "Taklit edilemeyen yeni sikke." },
      { text: "Sahtecileri alenen idam et", effect: { economy: 3, happiness: -11, military: 3 }, flavor: "Korku caydırıcıdır." },
      { text: "Emtiaya dayalı para birimine geç", effect: { economy: 4, technology: 3 }, flavor: "Altın kanundan daha yüksek sesle konuşur." }
    ]
  },

  // ─── ÖZEL / NADİR ───
  {
    id: "x001", category: "özel",
    text: "Topraklara eşi görülmemiş bir barış dönemi çöktü.",
    choices: [
      { text: "Her şeyi altyapıya yatır", effect: { economy: 5, technology: 4, military: -8 }, flavor: "Barış zamanı inşa zamanıdır." },
      { text: "Kültür ve sanata odaklan", effect: { happiness: 5, technology: 3, military: -6 }, flavor: "Altın bir kültür çağı." },
      { text: "Fırsatı askeri güçlendirmede kullan", effect: { military: 5, economy: -11 }, flavor: "Barışta savaşa hazırlan." }
    ]
  },
  {
    id: "x002", category: "özel",
    text: "Başkentte olağanüstü zekaya sahip olduğu söylenen dahi bir çocuk doğdu.",
    choices: [
      { text: "Devlet masrafıyla eğit", effect: { technology: 5, happiness: 3, economy: -11 }, flavor: "Çağların beyni besleniyor." },
      { text: "Doğal gelişmesine izin ver", effect: { happiness: 4, technology: -3, economy: -4 }, flavor: "Dahi kendi yolunu bulur." },
      { text: "Saraya kazan", effect: { technology: 4, military: 3, economy: 3 }, flavor: "Parlaklık iktidarın hizmetinde." }
    ]
  },
  {
    id: "x003", category: "özel",
    text: "Bir kahin kehanet ediyor: medeniyetin en büyük sınavı yakında gelecek.",
    choices: [
      { text: "Savaşa hazırlan", effect: { military: 5, economy: -14, happiness: -8 }, flavor: "Hazır olmak her zaman iyidir." },
      { text: "Kıtlığa hazırlan", effect: { economy: 4, population: 3, military: -6 }, flavor: "Dolu tahıl ambarları her zaman akıllıcadır." },
      { text: "Kehaneti yoksay — akla güven", effect: { technology: 4, happiness: 3 }, flavor: "Batıl inanç yerine rasyonel liderlik." }
    ]
  },
  {
    id: "x004", category: "özel",
    text: "Gizli bir topluluk ölümsüzlüğün anahtarını elinde tuttuğunu iddia ediyor.",
    choices: [
      { text: "Araştırmalarını finanse et", effect: { technology: 4, economy: -14, happiness: 3 }, flavor: "Kurgudan daha garip ilerleme." },
      { text: "İfşa et ve dağıt", effect: { military: 3, happiness: -11, economy: 3 }, flavor: "Mistisizm yerine akıl." },
      { text: "Gizlice katıl", effect: { technology: 3, military: 3, happiness: 3 }, flavor: "Güç nadiren açık yerlerden gelir." }
    ]
  },
  {
    id: "x005", category: "özel",
    text: "Şehrinin yakınına devasa bir meteorit düştü — kraterde garip parlayan mineraller var.",
    choices: [
      { text: "Silah için mineralleri kazan", effect: { military: 5, technology: 4, population: -8 }, flavor: "Yıldızlardan güç — bir bedelle." },
      { text: "Bilimsel olarak araştır", effect: { technology: 5, economy: -5, military: -3 }, flavor: "Bilimsel devrim başlıyor." },
      { text: "Kutsal alan ilan et", effect: { happiness: 5, military: 3 }, flavor: "İlahi olan yeryüzüne düştü." }
    ]
  },
  {
    id: "x006", category: "özel",
    text: "Bir filozof medeniyetinin evrensel bir dil benimsemesini öneriyor.",
    choices: [
      { text: "Ülke genelinde zorunlu kıl", effect: { technology: 4, happiness: -11, economy: 3 }, flavor: "Dil aracılığıyla birlik." },
      { text: "Yerel dillerle birlikte öğret", effect: { happiness: 3, technology: 3, economy: 3 }, flavor: "İki dilli bir çiçek açıyor." },
      { text: "Reddet — yerel kimliği koru", effect: { happiness: 4, technology: -8 }, flavor: "Verimlilik yerine kimlik." }
    ]
  },

  // ─── CASUSLUK ───
  {
    id: "esp001", category: "casusluk",
    text: "İstihbarat şefin iki rakip soylu hanesi arasındaki şifreli bir mesajı ele geçirdi. İçerik her ikisi için de yıkıcı nitelikte.",
    choices: [
      { text: "Her iki haneyi de özel olarak şantaj yap", effect: { economy: 8, happiness: -5, military: 3 }, flavor: "Sırları bilen hükümdar gücü elinde tutar." },
      { text: "Birini ifşa et — küçük düşür", effect: { military: 5, happiness: -8, economy: -3 }, flavor: "Bir düşman yaratıldı, bir ders verildi." },
      { text: "Mesajı okunmadan iade et", effect: { happiness: 5, military: -3 }, flavor: "Bilmediğin şey seni yozlaştıramaz." },
      { text: "Arşivle — daha sonra kullan", effect: { technology: 4 }, flavor: "Bilgi de bir altyapıdır." }
    ]
  },
  {
    id: "esp002", category: "casusluk",
    text: "Yabancı bir ajan, en güçlü komşunun askeri konumlarına dair istihbaratı yüksek bir bedel karşılığında satmayı teklif ediyor.",
    choices: [
      { text: "İstihbaratı satın al", effect: { economy: -10, military: 8, technology: 4 }, flavor: "Önceden uyarılan, önceden hazırlanan demektir." },
      { text: "Fiyatı aşağı çek", effect: { economy: -5, military: 4 }, flavor: "Haritanın yarısı da yine de bir haritadır." },
      { text: "Ajanı komşuya ihbar et", effect: { happiness: 4, military: 3, economy: 5 }, flavor: "İyi niyet de bir para birimidir." },
      { text: "Reddet — hainlerin istihbaratı güvenilmez", effect: { military: 3 }, flavor: "Bir kez satan ajan iki kez satar." }
    ]
  },
  {
    id: "esp003", category: "casusluk",
    text: "Generallerinden biri komşu devlete kuvvet konumlarını sızdırıyormuş. Karşı istihbarat onu suçüstü yakaladı.",
    choices: [
      { text: "Alenen idam et — ibret olsun", effect: { military: -5, happiness: -5, economy: 3 }, flavor: "Korku da bir tür sadakattir." },
      { text: "Yanlış bilgi ver — sızıntıyı tuzağa çevir", effect: { military: 8, technology: 5 }, flavor: "Hain, tuzak olur." },
      { text: "Sessizce hapsettir — skandal olmasın", effect: { military: -3, happiness: 3 }, flavor: "Tatmin yerine istikrar." },
      { text: "Yönlendiricisinin adı karşılığında af teklif et", effect: { technology: 8, military: -3 }, flavor: "Ağ, düğümden daha önemlidir." }
    ]
  },

  // ─── MİMARLIK ───
  {
    id: "arc001", category: "mimarlık",
    text: "Baş mimarın şehrin geleceği için üç vizyon sunuyor: büyük bir saray, tahkimat halkası ya da hamamlar ve kütüphaneler ağı.",
    choices: [
      { text: "Büyük sarayı inşa et", effect: { happiness: 8, economy: -12, military: -3 }, flavor: "Güç, görünür olduğunda hissedilir." },
      { text: "Tahkimatları inşa et", effect: { military: 10, economy: -12, happiness: -5 }, flavor: "Güzellik bekler. Duvarlar beklemez." },
      { text: "Kamusal yapıları inşa et", effect: { happiness: 10, technology: 5, economy: -10 }, flavor: "Halkının sevdiği şehir, halkının savunduğu şehirdir." }
    ]
  },
  {
    id: "arc002", category: "mimarlık",
    text: "En zengin iki mahalleyi birbirine bağlayan eski köprü yapısal açıdan güvensiz bulundu. Kapatmak şehre pahalıya patlar.",
    choices: [
      { text: "Hemen kapat — güvenlik önce gelir", effect: { economy: -8, happiness: -5, technology: 3 }, flavor: "Güven, taştan daha hızlı aşınır." },
      { text: "Yama yap ve açık tut", effect: { economy: -3, population: -3 }, flavor: "Çürüyen temelde hesaplı risk." },
      { text: "Yanına yeni köprü inşa et", effect: { economy: -14, technology: 5, happiness: 5 }, flavor: "Pahalı. Kalıcı." },
      { text: "Ticareti yönlendir — kendi başına çöksün", effect: { economy: -5, happiness: -8 }, flavor: "Kaçınılmaz olan, yönetilir." }
    ]
  },
  {
    id: "arc003", category: "mimarlık",
    text: "Büyük bir deprem ticaret mahallesini vurdu. Mahallenin yarısı enkaz, diğer yarısı yağma içinde.",
    choices: [
      { text: "Yeniden inşaya hemen başla", effect: { economy: -12, population: 5, happiness: 5 }, flavor: "Yeniden inşa edilen şehir, yeniden taahhüt edilen şehirdir." },
      { text: "Önce yağmayı durdurmak için orduyu konuşlandır", effect: { military: -5, economy: -5, happiness: -3 }, flavor: "Yeniden yapılanmadan önce düzen." },
      { text: "Yabancı yardım ve işçi kabul et", effect: { economy: 3, military: -5, happiness: -3 }, flavor: "Minnet, faizle büyüyen bir borçtur." },
      { text: "Mahalleyi tamamen taşı", effect: { economy: -10, technology: 5, population: -5 }, flavor: "Daha hızlı değil, daha akıllıca yeniden inşa et." }
    ]
  },

  // ─── ADALET ───
  {
    id: "jus001", category: "adalet",
    text: "Sevilen bir general, savaş esirlerini yargısız infaz etmekle suçlanıyor. Kanıtlar çok güçlü. Halk ikiye bölünmüş durumda.",
    choices: [
      { text: "Askeri mahkeme — tam halka açık yargılama", effect: { happiness: -5, military: -8, technology: 4 }, flavor: "Görülen adalet, inanılan adalettir." },
      { text: "Sessizce görevden al ve sürgüne gönder", effect: { military: -3, happiness: -5 }, flavor: "Gösterişsiz utanç." },
      { text: "Affet — sana üç savaş kazandırdı", effect: { military: 6, happiness: -10 }, flavor: "Yasa, vazgeçilmezler için bükülebilir." },
      { text: "Karar vermeden önce daha fazla araştır", effect: { technology: 3, happiness: -3 }, flavor: "Sonuçtan önce kesinlik." }
    ]
  },
  {
    id: "jus002", category: "adalet",
    text: "Hapishaneler tehlikeli derecede dolup taşıyor. Bir reform konseyi şiddet içermeyen suçluları serbest bırakıp emek cezasına çevirmeyi öneriyor.",
    choices: [
      { text: "Reformu tam olarak onayla", effect: { happiness: 8, economy: 5, military: -5 }, flavor: "Politika olarak merhamet." },
      { text: "Önce bir bölgede pilot uygula", effect: { happiness: 3, technology: 3 }, flavor: "Dikkatli reform, aceleci devrimden daha kalıcıdır." },
      { text: "Reddet — suçun bir bedeli olmalı", effect: { happiness: -8, military: 3 }, flavor: "Yasa yalnızca uygulandığında güçlüdür." },
      { text: "Bunun yerine daha fazla hapishane inşa et", effect: { economy: -10, military: 4, happiness: -5 }, flavor: "Genişleme çözüm olarak." }
    ]
  },
  {
    id: "jus003", category: "adalet",
    text: "Bir tüccar üç hakimi rüşvetle yakalandı. Aynı zamanda en büyük vergi ödeyicin. Dava su götürmez.",
    choices: [
      { text: "Tam olarak yargıla", effect: { economy: -8, happiness: 8, technology: 3 }, flavor: "Burada kimse yasayı satın alamaz." },
      { text: "Sessizce çöz — para cezası ve uyarı", effect: { economy: 5, happiness: -5 }, flavor: "İlke yerine gelir." },
      { text: "İşletmesini ceza olarak devlet yönetimine al", effect: { economy: 8, military: -3, happiness: -5 }, flavor: "Devlet skandalı emer." },
      { text: "Muhbir olarak kullan", effect: { technology: 6, military: 3, economy: 3 }, flavor: "Tasma, karardan daha değerlidir." }
    ]
  },

  // ─── FELSEFE ───
  {
    id: "phi001", category: "felsefe",
    text: "Büyüyen bir hareket, hükümdarların otoritesinin ilahi haktan değil halktan kaynaklandığını savunuyor. Fikir, eğitimli sınıflar arasında yayılıyor.",
    choices: [
      { text: "Felsefeyi kamuoyunda benimse", effect: { happiness: 10, military: -5, technology: 4 }, flag: "embraced_philosophy", flavor: "Sevilen hükümdar, güvende olan hükümdardır." },
      { text: "Özel tartışmaya izin ver, halka açık konuşmaya değil", effect: { technology: 5, happiness: -4, military: -3 }, flavor: "Kontrol edilen fikir, yönetilen fikirdir." },
      { text: "Bastır — otorite sorgulanamaz", effect: { military: 5, happiness: -10, technology: -5 }, flavor: "Sessizlik, onay değildir." },
      { text: "Kendi versiyonunu yayınla — hareketi ele geçir", effect: { happiness: 5, technology: 3, economy: 3 }, flavor: "Bir harekete liderlik etmenin en iyi yolu önüne geçmektir." }
    ]
  },
  {
    id: "phi002", category: "felsefe",
    text: "Saray filozofun, medeniyetin amacının devletin görkemine değil bireyin gelişimine hizmet etmek olduğunu savunuyor.",
    choices: [
      { text: "Katıl — yasaları buna göre reforma uğrat", effect: { happiness: 10, military: -8, economy: 3 }, flavor: "Devlet hizmet eder, yönetmez." },
      { text: "Kamuoyunda karşı çık — devlet yücedir", effect: { military: 5, happiness: -8 }, flavor: "Doktrin olarak yönetim." },
      { text: "Bir karşı filozof finanse et", effect: { technology: 6, economy: -5 }, flavor: "Fikirlerin rekabete ihtiyacı var." },
      { text: "Tartışmanın sürmesine izin ver — düşünceyi keskinleştirir", effect: { technology: 4, happiness: 3 }, flavor: "Tartışan medeniyet, düşünen medeniyettir." }
    ]
  },

  // ─── TARIM ───
  {
    id: "agr001", category: "tarım",
    text: "Yeni bir çiftçilik tekniği iki kat verim vaat ediyor ama batı tepelerindeki kadim ormanın açılmasını gerektiriyor. Oduncular hazır bekliyor.",
    choices: [
      { text: "Ormanı temizle — halkı doyur", effect: { economy: 8, population: 6, happiness: -5 }, flavor: "İlerlemenin bir bedeli var. Açlığın da." },
      { text: "Önce küçük bir parselde dene", effect: { economy: 3, technology: 4, population: -3 }, flavor: "Taahhütten önce kanıt." },
      { text: "Alternatif bul — daha az arazi, daha az verim", effect: { economy: 3, happiness: 5, technology: 3 }, flavor: "Orman bize tarladan daha uzun süre baktı." },
      { text: "Reddet — teknik kanıtlanmamış", effect: { happiness: 4 }, flavor: "Eski kökler, yeni vaatlerden daha uzun tutar." }
    ]
  },
  {
    id: "agr002", category: "tarım",
    text: "Üç ildeki çiftçiler kuraklığın hasatlarını yarıya düşürdüğünü öne sürerek tahıl vergisini ödemeyi reddediyor. Kuraklık konusunda haklılar.",
    choices: [
      { text: "Vergiyi kaldır — karşılayamazlar", effect: { economy: -8, happiness: 10, population: 3 }, flavor: "Merhamet, verginin kazandıramadığını kazanır." },
      { text: "Yarıya indir", effect: { economy: -4, happiness: 5 }, flavor: "Kimsenin sevmediği ama herkesin kabul ettiği uzlaşma." },
      { text: "Tahsilatı zorla — hazine buna ihtiyaç duyuyor", effect: { economy: 6, happiness: -12, population: -3 }, flavor: "Yasa, kuraklıkta da bolluğunda da geçerlidir." },
      { text: "Ertele — bir sonraki hasatta çiftini tahsil et", effect: { economy: 3, happiness: -3 }, flavor: "Ertelenen borç, affedilen borç değildir." }
    ]
  },
  {
    id: "agr003", category: "tarım",
    text: "Bir tüccar, tarım arazisini bağlıklara ve meyve bahçelerine dönüştürmeyi öneriyor — çok daha yüksek fiyatlı lüks mallar ama çok daha az insan doyuruyor.",
    choices: [
      { text: "Dönüşümü onayla", effect: { economy: 10, population: -8, happiness: 3 }, flavor: "Geçim yerine servet." },
      { text: "Yalnızca kısmi dönüşüme izin ver", effect: { economy: 5, population: -3 }, flavor: "Politika olarak denge." },
      { text: "Reddet — gıda güvencesi tartışılmaz", effect: { population: 4, happiness: 4, economy: -3 }, flavor: "Doymuş mide, istikrarlı midedir." },
      { text: "Yalnızca fazlalık bölgelerde lüks tarımı sübvanse et", effect: { economy: 6, technology: 4 }, flavor: "Strateji olarak coğrafya." }
    ]
  },

  // ─── DIŞ İLİŞKİLER ───
  {
    id: "for001", category: "dış ilişkiler",
    text: "Küçük bir komşu kent-devlet, medeniyetine barışçıl biçimde katılmayı talep ediyor. Toprakları değerli. İnsanları gururlu.",
    choices: [
      { text: "Kabul et — tam vatandaşlık ver", effect: { population: 8, economy: 6, military: -3, happiness: -3 }, flavor: "Absorpsiyon her zaman sindirim değildir." },
      { text: "Vasal devlet olarak kabul et", effect: { economy: 8, military: 3, happiness: -5 }, flavor: "Ortaklık olmadan güç." },
      { text: "Bunun yerine ticaret ittifakı müzakere et", effect: { economy: 6, happiness: 3, technology: 3 }, flavor: "Komşular, uyruktan iyi ortak olur." },
      { text: "Reddet — genişleme istikrarsızlık getirir", effect: { happiness: 4, military: 3 }, flavor: "En güçlü sınırlar, seçtiğin sınırlardır." }
    ]
  },
  {
    id: "for002", category: "dış ilişkiler",
    text: "İki rakip imparatorluk savaşıyor. Her ikisi de destek isteyen elçiler gönderdi. Her ikisi de cazip koşullar teklif etti.",
    choices: [
      { text: "Güçlü imparatorluğun yanında yer al", effect: { military: 8, economy: 6, happiness: -5 }, flavor: "Güç, gücü tanır." },
      { text: "Zayıf imparatorluğun yanında yer al", effect: { economy: 8, happiness: 5, military: -5 }, flavor: "Dezavantajlı olan müttefiklerini hatırlar." },
      { text: "Tarafsızlık ilan et ve ikisinden de kazan", effect: { economy: 12, military: -8, happiness: 3 }, flavor: "Savaş, uzaktan izlendiğinde en iyidir." },
      { text: "Arabuluculuk teklif et — barışı sağla", effect: { happiness: 8, technology: 5, economy: -3 }, flavor: "Arabulucu, her iki tarafın minnettarlığını miras alır." }
    ]
  },
  {
    id: "for003", category: "dış ilişkiler",
    text: "Sınırında mülteci krizi: çökmüş bir komşu devletten kaçan elli bin kişi giriş istiyor. Sınır kasabaların bunaltıcı baskı altında.",
    choices: [
      { text: "Sınırları aç — hepsini al", effect: { population: 10, economy: -8, happiness: -8 }, flag: "opened_borders", flavor: "Kurtardığın insanlar inşa eden insanlara dönüşür." },
      { text: "Kontrollü giriş — yalnızca nitelikli işçiler", effect: { population: 4, economy: 3, technology: 4, happiness: -3 }, flavor: "Seçim de bir tür merhamettir." },
      { text: "Sınır dışında mülteci kampları kur", effect: { economy: -5, happiness: -5, military: -3 }, flavor: "Kapsama, çözüm değildir." },
      { text: "Sınırı kapat — önce kendi halkın", effect: { military: 5, happiness: -10, economy: 3 }, flag: "closed_borders", flavor: "Her seçimin bir bedeli vardır." }
    ]
  },
  {
    id: "for004", category: "dış ilişkiler",
    text: "Yabancı bir imparatorluk sana tam mürettebatlı bir savaş gemisi hediye etti — olağanüstü bir jest. Amirallerin gemide dinleme cihazı olabileceğinden şüpheleniyor.",
    choices: [
      { text: "Nezaketle kabul et", effect: { military: 8, economy: 3, technology: -3 }, flavor: "Ağzını kontrol etmediğin bir hediyelik at." },
      { text: "Kabul et ve cihaz araması yaptır", effect: { military: 5, technology: 6 }, flavor: "Önce güven, sonra doğrula." },
      { text: "Karşı hediyeyle iade et", effect: { economy: -5, happiness: 4, military: 3 }, flavor: "Ayni diplomasi." },
      { text: "Kibarca şüpheyle geri çevir", effect: { military: 3, happiness: 3, economy: -3 }, flavor: "En iyi hediye, reddetmek zorunda kalmadığındır." }
    ]
  },

  // ─── BİLİM ───
  {
    id: "sci005", category: "bilim",
    text: "Gökbilimcilerin üç yıl içinde bir kuyrukluyıldızın yakın geçeceğini hesapladı. Matematik kesin. Halkın tepkisi değil.",
    choices: [
      { text: "Bulguları hemen yayınla", effect: { technology: 8, happiness: -8 }, flavor: "Konfor ne olursa olsun hakikat." },
      { text: "Yalnızca konseyi bilgilendir", effect: { technology: 5, military: 3, happiness: -4 }, flavor: "Yönetilen bilgi." },
      { text: "Bastır — paniğin kimseye faydası yok", effect: { happiness: 5, technology: -5 }, flavor: "Bazen en nazik eylem sessizliktir." },
      { text: "Kutlama etkinliğine dönüştür", effect: { happiness: 8, technology: 4, economy: 3 }, flavor: "Korku değil, hayranlık." }
    ]
  },
  {
    id: "sci006", category: "bilim",
    text: "Asi bir mucit, el emeğinin büyük bölümünü otomatikleştirebilecek çalışan bir prototip inşa etti — ama şehir işgücünün yarısını işsiz bırakacak.",
    choices: [
      { text: "Seri üretimi fonla", effect: { technology: 12, economy: 8, happiness: -10, population: -5 }, flavor: "İlerleme, her zaman birinin sarsılmasıdır." },
      { text: "On yılda yavaşça lisansla", effect: { technology: 6, economy: 4, happiness: -3 }, flavor: "Yönetilen devrim." },
      { text: "Satın al ve rafla — ertele", effect: { economy: -5, technology: -3, happiness: 5 }, flavor: "Gelecek bekleyebilir." },
      { text: "İcadı devlet mülkü yap", effect: { technology: 8, economy: 5, happiness: -5 }, flavor: "Devlet geleceğe sahip çıkıyor." }
    ]
  },
  {
    id: "sci007", category: "bilim",
    text: "Hekimler yaygın bir hastalığı tedavi eden bir yöntem keşfetti — ama gerekli maddeler yalnızca kadim yasayla koruma altındaki kutsal koruluklarda bulunuyor.",
    choices: [
      { text: "Yasayı geç — korulukları biç", effect: { population: 8, happiness: -8, technology: 5 }, flavor: "Yaşayanlar, kutsal olandan daha önemlidir." },
      { text: "Sentetik alternatif araştırmalarını fonla", effect: { economy: -8, technology: 10 }, flavor: "Uzun çözüm genellikle doğru çözümdür." },
      { text: "Tedavide sadece kritik hastalarla sınırla", effect: { population: 3, happiness: -3 }, flavor: "Politika olarak triyaj." },
      { text: "Koruluğun koruyucularıyla müzakere et", effect: { happiness: 5, technology: 4, economy: -3 }, flavor: "Zorlamak yerine ikna etmek." }
    ]
  },

  // ─── ENTRİKA ───
  {
    id: "int004", category: "entrika",
    text: "En güvendiğin danışman, senin gücünü kısıtlamayı hedefleyen bir grupla gizlice görüşüyor. Henüz yasayı çiğnemedi.",
    choices: [
      { text: "Yüzleş — doğrudan", effect: { military: 3, happiness: -5, technology: -3 }, flavor: "Gün ışığında kırılan güven." },
      { text: "Gözetle — kanıt topla", effect: { technology: 6, military: 3, happiness: -4 }, flavor: "Eylemden önce sabır." },
      { text: "Uzak bir göreve ata", effect: { happiness: -3, military: 4 }, flavor: "Çözüm olarak mesafe." },
      { text: "Hiçbir şey yapma — sadakat zorla sağlanmaz", effect: { happiness: 5, technology: 3 }, flavor: "Gözetlenen kuş farklı uçar." }
    ]
  },
  {
    id: "int005", category: "entrika",
    text: "Tahtın veliahtının soylu kandan gelmediğine dair bir söylenti yayılıyor. Söylenti yanlış — ama yaygın biçimde inanılıyor ve büyüyor.",
    choices: [
      { text: "Çürüten belgeleri yayınla", effect: { happiness: -3, technology: 3, military: -3 }, flavor: "Bir gel-git karşısında hakikat." },
      { text: "Söylentinin kaynağını bul ve sustur", effect: { military: 5, happiness: -8 }, flavor: "Asma dalını kes, meyveyi değil." },
      { text: "Söylentiyi ihanet ilan et", effect: { military: 8, happiness: -10 }, flavor: "Meşruiyet yerine korku." },
      { text: "Yok say — geçip gidecek", effect: { happiness: -5, economy: -3 }, flavor: "Görmezden gelinen söylentiler donup kalır." }
    ]
  },

  // ─── EKONOMİ ───
  {
    id: "ec008", category: "ekonomi",
    text: "Yabancı bir imparatorluk, güney dağlarındaki maden haklarını bir yüzyıl için satın almayı teklif ediyor. Miktar muazzam. Ama dağlar cevherden fazlasını barındırıyor.",
    choices: [
      { text: "Hakları sat", effect: { economy: 14, military: -5, technology: -5 }, flag: "sold_mining_rights", flavor: "Bir yüzyıl, başkasının sorunudur." },
      { text: "Kısmi hakları sat — stratejik alanları elinde tut", effect: { economy: 7, military: -2 }, flavor: "Yarım anlaşma, yarım risk." },
      { text: "Reddet — egemenlik servetten önce gelir", effect: { military: 4, technology: 3 }, flavor: "Bazı fiyatlar, fiyat değildir." },
      { text: "Madenleri kendin işlet", effect: { economy: -8, technology: 6, population: -3 }, flavor: "Yavaş servet, tam sahiplik." }
    ]
  },
  {
    id: "ec009", category: "ekonomi",
    text: "Paranın değeri yabancı spekülatörlerin toplu alım-satımıyla düşürüldü. Fiyatlar gecelik iki katına çıktı.",
    choices: [
      { text: "Para birimini tahıl rezervlerine sabitle", effect: { economy: -5, happiness: 5, technology: -3 }, flavor: "Somutluk aracılığıyla istikrar." },
      { text: "Piyasayı doldur — daha fazla para bas", effect: { economy: 8, happiness: -8, technology: -3 }, flavor: "Karşı saldırı olarak enflasyon." },
      { text: "Yabancı spekülatörleri sınır dışı et", effect: { economy: -5, military: 5, happiness: 3 }, flag: "expelled_speculators", flavor: "Senin piyasan, senin kuralların." },
      { text: "Piyasanın kendi kendini düzeltmesine izin ver", effect: { economy: -3, technology: 4 }, flavor: "Elleri çek. Mekanizmaya güven." }
    ]
  },
  {
    id: "ec010", category: "ekonomi",
    text: "Lonca liderleri, şehri bir ay felç edecek grev tehdidiyle münhasır ticaret lisansları talep ediyor. Pazarlık güçleri gerçek.",
    choices: [
      { text: "Lisansları ver", effect: { economy: 5, happiness: 5, technology: -5 }, flavor: "Satın alınan barış." },
      { text: "Kısmi tavizler müzakere et", effect: { economy: 3, happiness: 3, military: -3 }, flavor: "Yarım ekmek." },
      { text: "Loncaları dağıt — dış işçi getir", effect: { economy: -5, happiness: -10, military: 5 }, flavor: "Kısa acı, uzun kontrol." },
      { text: "Greve izin ver — onları geç", effect: { economy: -8, happiness: -8, military: 3 }, flavor: "Kim önce göz kırpacak?" }
    ]
  },

  // ─── SOSYAL ───
  {
    id: "soc010", category: "sosyal",
    text: "Yeni nesil sanatçılar hükümeti açıkça eleştiren eserler üretiyor — ve bu eserler şimdiye kadar üretilmiş her şeyden daha hızlı satıyor.",
    choices: [
      { text: "Eleştiriyi kucakla — onları sipariş ver", effect: { happiness: 10, technology: 4, economy: 5 }, flavor: "Sanattan korkmayan hükümdar, gerçekten korkmayan hükümdardır." },
      { text: "Yok say — zirve yapıp geçecek", effect: { happiness: 3, technology: 3 }, flavor: "Kültür, politika değildir." },
      { text: "En tahrik edici eserleri sansürle", effect: { happiness: -8, military: 3, economy: -3 }, flavor: "Yasaklı olan her zaman daha iyi satar." },
      { text: "Sanatçıları satın al — saray sanatçısı yap", effect: { economy: -5, happiness: -3, technology: 5 }, flavor: "Sesi ele geçir, mesajı kontrol et." }
    ]
  },
  {
    id: "soc011", category: "sosyal",
    text: "Karizmatik bir sokak vaizi, şehir duvarlarının dışında daha sade bir yaşam vaat ederek binlerce kişiyi topladı. İnsanlar gerçekten gidiyor.",
    choices: [
      { text: "Bırak gitsinler — hareket özgürlüğü", effect: { population: -5, happiness: 5 }, flavor: "Halkını kafese kapatıp medeniyet diyemezsin." },
      { text: "Vaizi kışkırtma için tutuklat", effect: { military: 5, happiness: -10, population: -3 }, flavor: "Şehitler, takipçilerden daha hızlı çoğalır." },
      { text: "Vaizle buluş — dinle", effect: { happiness: 6, technology: 3 }, flavor: "Çözüm yanlış olsa da şikayet gerçektir." },
      { text: "Şehri iyileştir — kökü ele geç", effect: { economy: -8, happiness: 8, population: 3 }, flavor: "İnsanlar, kalmak sunulanı az olduğunda gider." }
    ]
  },
  {
    id: "soc012", category: "sosyal",
    text: "Şehrin gençleri, eski savaşçı geleneklerini yücelten radikal bir kardeşliğe katılıyor. Üyelik altı ayda iki katına çıktı.",
    choices: [
      { text: "Yönlendir — askeri kadı programı oluştur", effect: { military: 8, happiness: 3, economy: -3 }, flavor: "Yönlendirilen enerji, kontrol edilen enerjidir." },
      { text: "Kardeşliğin liderliğini soruştur", effect: { technology: 5, military: 3 }, flavor: "Hareketlerin hamisi olur." },
      { text: "Örgütü yasakla", effect: { military: -3, happiness: -8 }, flavor: "Bastırma, yeraltına iter." },
      { text: "Yok say — gençlik coşkusu solar", effect: { happiness: -3, military: -3 }, flavor: "Bazen solar. Bazen solmaz." }
    ]
  },

  // ─── ASKERİYE ───
  {
    id: "mil008", category: "askeriye",
    text: "Generalin, üç yıldır sessizce güç biriktiren bir komşuya karşı önleyici saldırı öneriyor. Şimdi mi vur, yoksa bekle mi?",
    choices: [
      { text: "Önleyici saldırı yap", effect: { military: 8, economy: -10, happiness: -8 }, flag: "preemptive_strike", flavor: "İlk darbe hedefi bulur." },
      { text: "Savunma amaçlı güç gösterisi", effect: { military: 5, economy: -6 }, flavor: "Savaşın pozu, maliyeti olmadan." },
      { text: "Diplomatik kanalları aç", effect: { economy: 5, happiness: 3, military: -3 }, flavor: "Kendini açıklayan komşu düşman olmayabilir." },
      { text: "Hiçbir şey yapma — istihbarat yanılıyor olabilir", effect: { economy: 3, military: -3 }, flavor: "Hareketsizlik de bir seçimdir." }
    ]
  },
  {
    id: "mil009", category: "askeriye",
    text: "Seferden dönen gaziler yeniden entegrasyonda ciddi sorunlar yaşıyor. Terhis edilmiş askerler arasında suç oranı belirgin biçimde arttı.",
    choices: [
      { text: "Gazi programları ve emeklilik maaşı oluştur", effect: { economy: -8, happiness: 8, military: 4 }, flag: "veteran_programs", flavor: "Savaşın bedeli, çatışmadan sonra da devam eder." },
      { text: "Yeniden konuşlandır — hizmette tut", effect: { military: 6, economy: -5, happiness: -3 }, flavor: "Dinlenen asker, kayıp askerdir." },
      { text: "Sınır topraklarına yeniden yerleştirmeyi fonla", effect: { economy: -5, population: 4, military: 3 }, flavor: "Sınırların insana, insanların amaca ihtiyacı var." },
      { text: "Şehirlerin yerel olarak yönetmesine izin ver", effect: { economy: 3, happiness: -8, military: -4 }, flavor: "Delege etmek, defalarca yinelemek değildir." }
    ]
  },
  {
    id: "mil010", category: "askeriye",
    text: "Donanman lüks mallarla yüklü üç düşman ticaret gemisini ele geçirdi. Teknik olarak savaş eylemi. Pratik olarak, muazzam bir servet.",
    choices: [
      { text: "Kargoyu sat — kârı cebe indir", effect: { economy: 12, military: -5, happiness: 3 }, flavor: "Ganimet kendi gerekçesidir." },
      { text: "Gemileri iade et — provokasyonu reddet", effect: { economy: -3, happiness: 5, military: 3 }, flavor: "Diplomatik olarak denge." },
      { text: "Gemileri tut — filoya ekle", effect: { military: 8, economy: -3, happiness: -3 }, flavor: "Bedelsiz büyüyen donanma." },
      { text: "Mürettebat ve kargoyu fidye ile kurtar", effect: { economy: 8, military: 3, happiness: -5 }, flavor: "Kâr, tırmanmadan. Muhtemelen." }
    ]
  },

  // ─── KÜLTÜR ───
  {
    id: "cul006", category: "kültür",
    text: "Gezgin bir tiyatro topluluğu en büyük tarihi yenilgini dramatize eden bir oyun sergilemek istiyor. Senaryo muhteşem. Zamanlama uygunsuz.",
    choices: [
      { text: "İzin ver — tarih herkese aittir", effect: { happiness: 8, technology: 4 }, flavor: "Kendi üzerine gülebilen medeniyetler en uzun süre yaşar." },
      { text: "Sansürlü versiyona izin ver", effect: { happiness: 3, economy: 3 }, flavor: "Bir filtre aracılığıyla sanat." },
      { text: "Ardından gelen zaferi anlatan karşı oyun yaptır", effect: { happiness: 5, economy: 4, technology: 3 }, flavor: "Anlatıyı genişleterek kontrol et." },
      { text: "Yasakla — yenilgiler eğlencelik değil", effect: { happiness: -8, military: 3 }, flavor: "Politika olarak gurur." }
    ]
  },
  {
    id: "cul007", category: "kültür",
    text: "Bir müze küratörü iki yüz yıl önce savaşta alınan paha biçilmez bir eseri köken ülkesine iade etmeyi öneriyor. Ulusal koleksiyonunuzun merkezinde yer alıyor.",
    choices: [
      { text: "Koşulsuz iade et", effect: { happiness: 5, economy: -3, military: -3 }, flavor: "Alınan şey, verilen şeye dönüşemez." },
      { text: "Müzakere et — karşılığında bir şey iste", effect: { economy: 5, happiness: -3, technology: 3 }, flavor: "Jest olarak işlem." },
      { text: "Reddet — artık kültürel mirasımızın parçası", effect: { military: 4, happiness: -5, economy: 3 }, flavor: "Sahiplik kendi başına bir argümandır." },
      { text: "Süresiz ödünç ver — yasal sahipliği koru", effect: { economy: 3, happiness: 3, technology: 3 }, flavor: "Her iki tarafın kabul edebileceği uzlaşma." }
    ]
  },

  // ─── DİN ───
  {
    id: "rel004", category: "din",
    text: "İki büyük dini mezhep birbirini kafir ilan etti. İki şehirde şiddet patlak verdi. Her iki mezhebin de ordunda sadık izleyicileri var.",
    choices: [
      { text: "Devlet tarafsızlığı ilan et — yasayla barışı uygula", effect: { military: -5, happiness: -5, technology: 4 }, flavor: "Laik çizgi, her ikisinin de geçtiği tek çizgidir." },
      { text: "Çoğunluk mezhebinin yanında yer al", effect: { military: 5, happiness: -8 }, flavor: "Dayatma yoluyla birlik." },
      { text: "Dini meclis topla — diyalog zorla", effect: { happiness: 5, technology: 3, economy: -5 }, flavor: "Tükenmişlikle anlaşma." },
      { text: "Her iki mezhebin en radikal liderlerini sürücülüğe gönder", effect: { military: 3, happiness: -5, economy: -3 }, flavor: "Başı kes, gövdeyi bırak." }
    ]
  },
  {
    id: "rel005", category: "din",
    text: "Başrahip, gelecek ay gerçekleşecek güneş tutulmasının mevcut hükümdarın çekilmesi gerektiğine işaret eden ilahi bir işaret olduğunu ilan etti. İnsanlar dinliyor.",
    choices: [
      { text: "Kehaneti kamuoyunda reddet", effect: { happiness: -5, military: -3, technology: 3 }, flavor: "Güneş oy kullanmaz." },
      { text: "Tutulmayı gösteri olarak kullan — yeniden çerçevele", effect: { happiness: 8, economy: 5 }, flavor: "Onların sembolünü kendi sembolüne dönüştür." },
      { text: "Başrahibi tutuklat", effect: { military: 5, happiness: -12 }, flavor: "Şehitler yapılır, doğulmaz." },
      { text: "Başrahiple özel görüş — ortak zemin bul", effect: { happiness: 5, technology: 3 }, flavor: "Kimsenin görmediği toplantı, işe yarayan toplantıdır." }
    ]
  },

  // ─── DİPLOMASİ ───
  {
    id: "dip006", category: "diplomasi",
    text: "Bir heyet, prenseslerinin veliahtınla evliliği için talepte bulunuyor. Siyasi ittifak önemli. İlgili aileler karmaşık.",
    choices: [
      { text: "Kabul et — siyaset duygudan önce gelir", effect: { military: 6, economy: 6, happiness: -5 }, flavor: "Hanedanlar, elverişsiz birlikteliklerle inşa edilir." },
      { text: "Kibarca reddet", effect: { economy: -3, happiness: 4, military: -3 }, flavor: "Yumuşak hayır, yine de hayırdır." },
      { text: "Bunun yerine ticaret ittifakı öner", effect: { economy: 8, technology: 3, military: -3 }, flavor: "Karışıklık olmadan ortaklık." },
      { text: "Ertele — koşullar sonsuza kadar müzakere edilsin", effect: { technology: 3, economy: 3 }, flavor: "Strateji olarak geciktirme." }
    ]
  },
  {
    id: "dip007", category: "diplomasi",
    text: "Bir zamanlar düşman olan komşu devlet barış arayan bir elçi gönderdi. Son üç anlaşmayı onlar bozdu.",
    choices: [
      { text: "İyi niyetle müzakere et", effect: { happiness: 5, economy: 4, military: -5 }, flavor: "Uzatılan güven, garanti edilen güven değildir." },
      { text: "Müzakere et — önce tazminat iste", effect: { economy: 8, military: -3, happiness: -3 }, flavor: "Bedelli barış." },
      { text: "İyi niyet gösterene kadar reddet", effect: { military: 5, happiness: -3 }, flavor: "Sözler eylemlerden ucuzdur." },
      { text: "Kamuoyunda anlaş, özel olarak hazırlan", effect: { military: 5, technology: 4, happiness: -8 }, flavor: "Gülümse ve bil." }
    ]
  },

  // ─── TEKNOLOJİ ───
  {
    id: "tec008", category: "teknoloji",
    text: "Bir matematikçi tüm devlet iletişimlerinde kullanılan şifrelemenin kusurlu olduğunu keşfetti. Muhtemelen yıllardır istismar edilmiş.",
    choices: [
      { text: "Tüm sistemleri hemen değiştir", effect: { technology: 8, economy: -10, military: -5 }, flavor: "Temiz sayfa maliyetlidir." },
      { text: "Açığı sessizce kapat", effect: { technology: 5, military: 3 }, flavor: "Duyuru yapmadan düzelt." },
      { text: "Kırık kanaldan yanlış bilgi akıt", effect: { military: 10, technology: 4 }, flavor: "Bilinen sızıntı bir silaha dönüşebilir." },
      { text: "Matematikçiyi devlet güvenliğine getir", effect: { technology: 8, economy: -5, military: 4 }, flavor: "İstemediğin şeyi söyleyen kişiyi ödüllendir." }
    ]
  },
  {
    id: "tec009", category: "teknoloji",
    text: "Zanaatkarlar, üstün yabancı aletleri ithal etme kararınıza karşı protesto düzenliyor. Ticaretlerinin yok olacağını söylüyorlar. Aletler iki kat daha iyi.",
    choices: [
      { text: "Yine de ithal et — verimlilik kazanır", effect: { technology: 8, economy: 5, happiness: -8 }, flavor: "Daha iyi aletler daha iyi medeniyetler inşa eder." },
      { text: "Zanaatkarları yeni aletlere geçiş için sübvanse et", effect: { economy: -8, technology: 6, happiness: 4 }, flavor: "Destekle geçiş." },
      { text: "İthalatı kısıtla — yerli zanaatı koru", effect: { economy: -3, happiness: 6, technology: -5 }, flavor: "Kısa vade." },
      { text: "Yerel alet inovasyonunu fonla", effect: { technology: 6, economy: -5, happiness: 3 }, flavor: "Çözümü icat et." }
    ]
  },

  // ─── KEŞİF ───
  {
    id: "e006", category: "keşif",
    text: "Haritacıların derin ormandan döndü ve hiç duymadığın yeni bir medeniyetin haritasını getirdiler. İlk temas kurulması gerekiyor.",
    choices: [
      { text: "Hediyelerle diplomatlar gönder", effect: { happiness: 6, economy: 5, technology: 4 }, flavor: "El sıkışmadan önce el sıkışmak." },
      { text: "Askeri eskort gönder — güç göster", effect: { military: 5, economy: -3, happiness: -3 }, flavor: "Tanışma olarak güç." },
      { text: "Akademisyenler gönder — önce gözlemle", effect: { technology: 8, economy: -3 }, flavor: "Hırstan önce merak." },
      { text: "Bırak olsun — temas her iki tarafı da değiştirir", effect: { happiness: 4 }, flavor: "En büyük hediye, vermediğin hediyedir." }
    ]
  },
  {
    id: "e007", category: "keşif",
    text: "Bir denizci, ticaret yollarını yarıya indirecek bir deniz geçidi keşfettiğini iddia ediyor — ancak güzergah üç rakip donanmanın talep ettiği sulardan geçiyor.",
    choices: [
      { text: "Tam sefer fonla", effect: { economy: -10, technology: 6, military: -5 }, flavor: "Servet, ihtiyata ödül vermez." },
      { text: "Keşfi paylaş — güzergahı böl", effect: { economy: 6, military: 3, happiness: 3 }, flavor: "Paylaşılan yol yine de daha hızlıdır." },
      { text: "Önce güzergahı sessizce test et", effect: { economy: -5, technology: 5, military: -3 }, flavor: "İlan etmeden önce kanıt." },
      { text: "Bilgiyi en yüksek teklif verene sat", effect: { economy: 10, military: -3, happiness: -5 }, flavor: "Keşif metaya dönüşüyor." }
    ]
  },

  // ─── DOĞA ───
  {
    id: "nat007", category: "doğa",
    text: "Nadir bir hayvan türü şehrin en büyük tahıl ambarında yuva kurmaya başladı. Tahılı tahrip eden böcekleri yiyorlar — ama işçileri korkutuyorlar.",
    choices: [
      { text: "Hayvanları koru — kullanışlılar", effect: { population: 4, economy: 4, happiness: -5 }, flavor: "Konfor yerine fayda." },
      { text: "Dikkatle şehir dışına taşı", effect: { economy: 3, technology: 3, happiness: 3 }, flavor: "Mesafeli birlikte yaşam." },
      { text: "Yok et", effect: { economy: -5, happiness: 5, population: -3 }, flavor: "Kısa vadeli huzur, uzun vadeli maliyet." },
      { text: "İncele — belki başka kullanımları vardır", effect: { technology: 6, economy: 3 }, flavor: "Araştırma olarak doğa." }
    ]
  },
  {
    id: "nat008", category: "doğa",
    text: "Şehre tatlı su sağlayan nehir, kendi hazinen tarafından işletilen maden operasyonlarının atıkları nedeniyle yavaşça zehirleniyor.",
    choices: [
      { text: "Madenleri hemen kapat", effect: { economy: -12, population: 5, happiness: 5 }, flavor: "Bazı bedeller pazarlık konusu değildir." },
      { text: "Temizleme teknolojisi fonla — madenciliği sürdür", effect: { economy: -8, technology: 8, population: 3 }, flavor: "Bağışlama aracı olarak inovasyon." },
      { text: "Su kaynağını taşı — pahalı ama uygulanabilir", effect: { economy: -10, population: 4, technology: 4 }, flavor: "Durdurmak yerine yönlendir." },
      { text: "Yok say — etkiler onlarca yıl alır", effect: { economy: 6, population: -5, happiness: -5 }, flavor: "Başkasının sorunu." }
    ]
  },

  // ─── SİYASET ───
  {
    id: "pol006", category: "siyaset",
    text: "Masana bir teklif geldi: doğrudan müdahaleden tam olarak yalıtılmış bağımsız bir yargı kurulsun. Bu, hukuki sonuçlar üzerindeki kontrolünü kalıcı olarak sınırlayacak.",
    choices: [
      { text: "İmzala — her şeyden önce hukukun üstünlüğü", effect: { happiness: 10, technology: 5, military: -5 }, flag: "independent_judiciary", flavor: "Sınır koyan hükümdar, meşruiyet yaratır." },
      { text: "Zayıflatılmış versiyonu imzala", effect: { happiness: 4, technology: 3 }, flavor: "Yarım reform, yarım kontrol kaybı." },
      { text: "Reddet — yargı bağımsızlığı düşmanlara siyasi örtü sağlar", effect: { military: 5, happiness: -10 }, flavor: "Korunan güç, açığa çıkan güçtür." },
      { text: "Süresiz ertele — inceleme komiteleri", effect: { technology: 3, happiness: -5 }, flavor: "Engelleme olarak süreç." }
    ]
  },
  {
    id: "pol007", category: "siyaset",
    text: "Konseyin on yıllardır iktidarı elinde tutan bölgesel valiler için görev süresi sınırlaması öneriyor. Birkaçı en yakın müttefikinden.",
    choices: [
      { text: "Reformu tam olarak destekle", effect: { happiness: 8, technology: 4, military: -5 }, flavor: "Kurumlar, bireylerden uzun ömürlüdür." },
      { text: "Mevcut valileri muaf tut — yenilere uygula", effect: { happiness: 3, military: 3 }, flavor: "Odadakiler hariç herkes için değişim." },
      { text: "Reddet — deneyimli valiler bir varlıktır", effect: { military: 5, happiness: -8 }, flavor: "Ödüllendirilen sadakat." },
      { text: "Valilerin kendilerini oylamasına izin ver", effect: { happiness: -5, technology: 3 }, flavor: "Hindi, Şükran Günü'ne oy kullanıyor." }
    ]
  },

  // ─── TİCARET ───
  {
    id: "tra004", category: "ticaret",
    text: "Bir tüccar konsorsiyumu güney limanlarında vergi sisteminizin tamamen dışında paralel bir ekonomi kurdu — ama mahkemelerinizin de dışında.",
    choices: [
      { text: "Entegre et — vergilendirmeyi müzakere et", effect: { economy: 8, military: -3, happiness: 4 }, flavor: "Gölgeyi ışığa çek." },
      { text: "Baskın yap ve söküp at", effect: { economy: -3, military: 5, happiness: -5 }, flavor: "Düzenleme olarak güç." },
      { text: "Ticaret yerine limanları vergilendir", effect: { economy: 5, technology: 3 }, flavor: "Dolaylı kontrol de kontroldür." },
      { text: "Bırak — istihdam sağlıyor", effect: { economy: 4, population: 3, happiness: 3, military: -5 }, flavor: "Kayıt dışı ekonomi de ekonomidir." }
    ]
  },
  {
    id: "tra005", category: "ticaret",
    text: "Şehrini zenginleştiren kara ticaret yolu kaydı — kervanlar artık daha hızlı kıyı güzergahını tercih ediyor. Gelirler bir yılda yüzde otuz düştü.",
    choices: [
      { text: "Liman inşa et — kıyı güzergahına katıl", effect: { economy: -12, technology: 5, population: 4 }, flavor: "Uyum sağla ya da geril." },
      { text: "Tarifeleri indir — kara yolunu daha cazip kıl", effect: { economy: -4, happiness: 3 }, flavor: "Tavizle rekabet." },
      { text: "Yol iyileştirmelerine yatırım yap", effect: { economy: -8, technology: 4 }, flavor: "Altyapı olarak argüman." },
      { text: "Çeşitlendir — sadece aktarma noktası değil, üretici ol", effect: { economy: -8, technology: 8, happiness: 3 }, flavor: "Yollar değişir. Ürettiklerin kalır." }
    ]
  },

  // ══════════════════════════════════════════
  //  AHLAK İKİLEMLERİ
  // ══════════════════════════════════════════

  {
    id: "mor001", category: "ahlak",
    text: "On iki yaşından büyük olmayan bir çocuk asker, on dört vatandaşını öldüren baskını yönetirken yakalandı. Yasana göre yetişkin savaşan sayılıyor. Komutanı onu gönderdi.",
    choices: [
      { text: "Yasayı uygula — savaşan olarak yargıla", effect: { military: 5, happiness: -8 }, flavor: "Yasa seçici uygulandığında anlamsızlaşır." },
      { text: "Küçük olarak yargıla — hafif ceza", effect: { happiness: 3, military: -3 }, flavor: "Bir insan olmadan önce bir silah oldu." },
      { text: "Serbest bırak — o da kurban", effect: { happiness: 5, military: -8 }, flavor: "Araçta merhamet, onu kullanan ele değil." },
      { text: "Hapsettir ve rehabilite et — hikayeyi kamuoyuyla paylaş", effect: { happiness: 4, technology: 4, military: -3 }, flavor: "Çocuk, savaşa karşı bir argümana dönüşüyor." }
    ]
  },
  {
    id: "mor002", category: "ahlak",
    text: "Saray hekimin, sınır köyünün katliamını emreden yaralı bir düşman generali kurtarabilir. General bilinçsiz ve elinde. Mahkum, hedef değil.",
    choices: [
      { text: "Kurtar — esir hedef değildir", effect: { happiness: 4, military: -5 }, flavor: "Düşmanı iyileştirmek, ilkenin en zor kanıtıdır." },
      { text: "Ölsün — köy adaleti hak ediyor", effect: { military: 5, happiness: -8 }, flavor: "Kimileri buna adalet der. Kimileri cinayet." },
      { text: "Kurtar ve yargıla", effect: { technology: 5, happiness: 3, military: -3 }, flavor: "Yaşayan hesap verebilir. Ölü veremez." },
      { text: "Kurtar ve pazarlık kozu olarak kullan", effect: { economy: 6, military: 3, happiness: -5 }, flavor: "Pragmatizm uğruna ilkeden ödün." }
    ]
  },
  {
    id: "mor003", category: "ahlak",
    text: "Bir muhbir, haznenin on yıldır işçileri sistematik biçimde eksik ödediğini kanıtlayan belgeleri sızdırdı. Belgeler yasadışı yollarla elde edildi. Gerçekler ise doğru.",
    choices: [
      { text: "Muhbiri yargıla — yöntem önemlidir", effect: { economy: 5, happiness: -10, technology: -3 }, flavor: "Süreç, düzeni ayakta tutar. Yanlışı korurken bile." },
      { text: "Muhbiri affet ve ücretleri düzelt", effect: { economy: -8, happiness: 10, population: 3 }, flag: "pardoned_whistleblower", flavor: "Gerçek, araçtan daha önemlidir." },
      { text: "Sessizce ücretleri düzelt — sızıntı hakkında yorum yapma", effect: { economy: -5, happiness: 5 }, flavor: "Drama yerine sonuç." },
      { text: "Her şeyi inkâr et — kaynağı itibarsızlaştır", effect: { economy: 3, happiness: -12, technology: -5 }, flag: "suppressed_propaganda_truth", flavor: "Yalanlarla savunulan kurumlar zaten çökmektedir." }
    ]
  },
  {
    id: "mor004", category: "ahlak",
    text: "Veba yayılıyor. Şehrin için yeterli ilaç var — ya da surların dışındaki mülteci kampı için yeterli. Her iki nüfus da ölüyor.",
    choices: [
      { text: "Önce vatandaşlarını tedavi et — onlara karşı sorumlusun", effect: { population: 6, happiness: 4, military: 3 }, flavor: "Her hükümdar bir çember çizer. Seninki şehrin." },
      { text: "İlacı eşit böl", effect: { population: 3, happiness: 3 }, flavor: "Her iki tarafta yarı kurtarıldı. Her iki tarafta yarı kaybedildi." },
      { text: "Hayatta kalma olasılığı en yüksek olanları tedavi et — köken fark etmez", effect: { population: 5, technology: 4, happiness: -5 }, flavor: "Triyaj zalimlik değil. Aritmetiktir." },
      { text: "Komşudan acil ilaç iste — dağıtımı ertele", effect: { economy: -8, population: -3, happiness: -3 }, flavor: "Üçüncü seçeneğe oynanan kumar." }
    ]
  },
  {
    id: "mor005", category: "ahlak",
    text: "En etkili generalin, köyleri yakmak ve rehine almak gibi yöntemlerle savaşlar kazanıyor. Hiç kaybetmedi. Danışmanların yöntemlerinden dehşete düşüyor.",
    choices: [
      { text: "Tut — kazanmak en önemli şey", effect: { military: 10, happiness: -10 }, flavor: "Yenilmez bir ordu canavar tarafından komuta edilse de yenilmezdir." },
      { text: "Görevden al — bu koşullarda zafer, yenilgidir", effect: { military: -8, happiness: 8 }, flavor: "Ne tür bir medeniyet olduğun, savunmaya değer medeniyettir." },
      { text: "Yöntemlerin geçerli olmadığı bir göreve ata", effect: { military: 3, happiness: 3 }, flavor: "Bedelsiz aleti kullan." },
      { text: "Kamuoyu önünde yargıla", effect: { military: -8, happiness: 10, technology: 4 }, flavor: "Hesap verebilirlik, zaferden güçlüdür." }
    ]
  },
  {
    id: "mor006", category: "ahlak",
    text: "Mühendislerin, mühendislerin uyarılarına rağmen onayladığın bir köprünün muhtemelen beş yıl içinde çökeceğini keşfetti. Yeniden inşa iki mahalleyi iflas ettirir. Kapatmak ekonomiyi mahveder. Sessiz kalmak insanların kullanmaya devam etmesi demek.",
    choices: [
      { text: "Açıkla ve hemen kapat", effect: { economy: -10, happiness: -5, technology: 3 }, flavor: "İnsanların içinde yaşadıkları riskleri bilmeye hakları var." },
      { text: "Sessizce yenisini inşa et — henüz açıklama", effect: { economy: -8, technology: 5 }, flavor: "Düzeltme hazır olana kadar yönetilen hakikat." },
      { text: "İkinci görüş al — kararı ertele", effect: { technology: 4, economy: -3 }, flavor: "Fedakarlıktan önce kesinlik." },
      { text: "Minimum takviye yap ve sessiz kal", effect: { economy: 3, population: -5, happiness: -8 }, flavor: "Matematiğe karşı bahse gir. İnsanlar çoğu zaman girer." }
    ]
  },
  {
    id: "mor007", category: "ahlak",
    text: "Güvenilir bir generalin işlediğini bildiğin bir suçtan masum bir adam mahkum edildi. Kararı bozmak generalin kariyerini bitirir ve bir savaş müttefikini kaybettirir.",
    choices: [
      { text: "Kararı boz — adalet bunu gerektirir", effect: { happiness: 8, military: -8, technology: 4 }, flavor: "Bedeli ne olursa olsun bir masum fazladır." },
      { text: "Adamı gizlice tazmin et — kararı bırak", effect: { economy: -5, happiness: -5 }, flavor: "Özel bir haksızlık, kamuyu telafi edemez." },
      { text: "General emekli olana kadar bekle — sonra boz", effect: { military: 3, happiness: -8 }, flavor: "Ertelenen adalet, reddedilen adalettir. Yine de erteliyorsun." },
      { text: "Hiçbir şey yapma — sistem hükmetti ve duruyor", effect: { military: 5, happiness: -10, technology: -3 }, flavor: "Devlet kendini korur. Her zaman doğruyu korumaz." }
    ]
  },
  {
    id: "mor008", category: "ahlak",
    text: "Onayladığın bir baraj — mühendislerin uyarılarına rağmen — çöktü. Üç yüz kişi öldü. Mühendislerin uyarıları kayıtta var. Seçim sendi.",
    choices: [
      { text: "Tam kamuoyu sorumluluğunu üstlen", effect: { happiness: 5, military: -3, economy: -5 }, flavor: "Saptırmasız hesap verebilirlik. Ne kadar tutarsa o kadar tutar." },
      { text: "Mühendisleri suçla — tavsiye belirsizdi", effect: { economy: 3, happiness: -12, technology: -8 }, flavor: "Saptırma bir süre tutar. Sonra tutmaz." },
      { text: "Reformlar duyur ve ilerle", effect: { happiness: -3, technology: 5, economy: -3 }, flavor: "Eylem olarak özür." },
      { text: "Ulusal yas günü ilan et — kusur hakkında hiçbir şey söyleme", effect: { happiness: -5, economy: 3 }, flavor: "Hesap verebilirlik olmadan yas, bir gösteridir." }
    ]
  },
  {
    id: "mor009", category: "ahlak",
    text: "Ölümcül hasta bir filozof, hayatına kendi koşullarında son verme hakkını kamuoyunda talep etti. Yasa bunu yasaklıyor. Nüfusun yarısı onu destekliyor. Diğer yarısı bunu küfür sayıyor.",
    choices: [
      { text: "Yasallaştır — bedensel özerklik temeldir", effect: { happiness: 5, technology: 5, military: -5 }, flavor: "Devletin bir insanın son anları üzerinde hakkı yoktur." },
      { text: "Özel olarak izin ver — resmi hiçbir şeyi değiştirme", effect: { happiness: 3, technology: 3 }, flavor: "Eylemsizlik yoluyla merhamet." },
      { text: "Yasayı uygula — devlet buna izin vermiyor", effect: { military: 4, happiness: -8 }, flavor: "Yasa bir değeri yansıtır. Uygula ya da terk et." },
      { text: "Kamuoyu tartışması başlat — kararı ertele", effect: { technology: 4, happiness: -3 }, flavor: "Süreç de bir tür cevaptır." }
    ]
  },
  {
    id: "mor010", category: "ahlak",
    text: "Askerlerinin düşman topraklarında yağmalanmış sanat eserlerini buldu — nesiller önce medeniyetinin fethettirdiği bir halktan alınmış. Yasal olarak şimdi sana ait.",
    choices: [
      { text: "Alındıkları halka iade et", effect: { happiness: 6, economy: -3, military: -3 }, flavor: "Yasal sahiplik ile gerçek sahiplik aynı şey değildir." },
      { text: "Tut — yasana göre savaş ganimeti", effect: { military: 5, economy: 3, happiness: -5 }, flavor: "Senin yasan, senin koşulların." },
      { text: "Tam tarihsel bağlamla sergile", effect: { happiness: 4, technology: 4 }, flavor: "Uzlaşma olarak hakikat." },
      { text: "Müzakerelerde diplomatik koz olarak kullan", effect: { economy: 6, happiness: -3, military: 3 }, flavor: "Para birimi olarak tarih." }
    ]
  },
  {
    id: "mor011", category: "ahlak",
    text: "Sarayını ziyaret eden yabancı bir diplomat sessizce iltica talep etti. Kabul etmek ülkesini — ticaret için ihtiyaç duyduğun ülkeyi — rencide eder. Reddetmek onu ölüme gönderebilir.",
    choices: [
      { text: "İlticayı kabul et — hayatı ticaretten önce gelir", effect: { economy: -8, happiness: 8, military: -3 }, flavor: "Bazı fiyatlar müzakere edilemez." },
      { text: "Reddet ve sınır dışı et — anlaşma bunu gerektiriyor", effect: { economy: 5, happiness: -10 }, flavor: "Devlet taahhütlerini yerine getirir. Bu olanı da." },
      { text: "Gayresmi olarak kaybolmasına yardım et", effect: { economy: 3, happiness: 3, military: -3 }, flavor: "Merhamet olarak makul inkâr edilebilirlik." },
      { text: "Ertele — arka kanallarla ülkesine baskı yap", effect: { economy: -3, technology: 4, military: 3 }, flavor: "Zaman kazan. Kullan." }
    ]
  },
  {
    id: "mor012", category: "ahlak",
    text: "Medeniyetinin inancının temeli olan kutsal bir metnin üç yüz yıl önce bir arazi el koymasını meşrulaştırmak için sahte yazılmış bir bölüm içerdiğini keşfettin. Akademisyenler kesin.",
    choices: [
      { text: "Bulguları yayınla — hakikat herkese aittir", effect: { technology: 8, happiness: -12, military: -5 }, flavor: "Hakikat, rahat olmak zorunda değil." },
      { text: "Yalnızca dini liderlerle paylaş — onlar karar versin", effect: { happiness: -3, technology: 4 }, flavor: "Kurumsal hakikat anlatımı." },
      { text: "Bastır — inanç sahtecilikten önemli", effect: { happiness: 5, technology: -8 }, flavor: "İnsanları bir arada tutan şey, nasıl inşa edildiğinden daha önemlidir." },
      { text: "Yeniden yorumla — bölümü mecaz olarak çerçevele", effect: { happiness: 3, technology: 3, military: -3 }, flavor: "Hasar kontrolü olarak teoloji." }
    ]
  },
  {
    id: "mor013", category: "ahlak",
    text: "Bir hapishane muhbiri, bir katliamı önleyen bilgiyi sağladı — üç masum adamı hapse atan sahte kanıtlar üretip. Adamlar hâlâ içeride. Katliam hiç yaşanmadı.",
    choices: [
      { text: "Üç adamı serbest bırak ve muhbiri yargıla", effect: { happiness: 8, military: -5, economy: -3 }, flavor: "Sonuç, yöntemi geriye dönük olarak haklı kılmaz." },
      { text: "Adamları sessizce tazmin et — muhbiri serbest bırak", effect: { economy: -5, happiness: -5 }, flavor: "Kamusal iyilik karşılığında özel haksızlık." },
      { text: "Hapiste tut — şehrin güvenliği gerektiriyordu", effect: { military: 5, happiness: -10 }, flavor: "Üç hayat yüzlere karşı. Matematik basit. Karar değil." },
      { text: "Adamları affet, muhbirin kimliğini koru", effect: { happiness: 4, military: 3, economy: -3 }, flavor: "Yarım adalet." }
    ]
  },
  {
    id: "mor014", category: "ahlak",
    text: "Nüfus sayımın bir azınlık grubunun nüfusun yüzde sekizini oluşturduğunu ama hapishane nüfusunun yüzde altmışını oluşturduğunu ortaya koydu. Veri doğru. Nedenler tartışmalı.",
    choices: [
      { text: "Sistemsel nedenler için tam soruşturma başlat", effect: { technology: 6, happiness: 3, economy: -5 }, flavor: "Veri bir cevap değil. Bir sorudur." },
      { text: "Cezalandırmayı reforma uğrat — eşitsizliği politikayla azalt", effect: { happiness: 5, military: -5, economy: -3 }, flavor: "Önce sonuçlar, sonra nedenler." },
      { text: "Kültürel faktörlere bağla — eylem gerekmez", effect: { military: 4, happiness: -8 }, flavor: "Senden hiçbir şey gerektirmeyen açıklama." },
      { text: "Etkilenen bölgelerde toplum programları fonla", effect: { economy: -8, happiness: 6, population: 3 }, flavor: "Hapishaneye gitmeden önce müdahale." }
    ]
  },
  {
    id: "mor015", category: "ahlak",
    text: "Beş yüzyıldır kutlanan sevilen bir festival var — tarihçiler az önce medeniyetinin sürdüğü bir halkın kurucu katliamını andığını kanıtladı. Festival binlerce kişiyi istihdama ediyor.",
    choices: [
      { text: "İptal et — vahşeti kutlayamazsın", effect: { happiness: -10, economy: -5, technology: 4 }, flavor: "Bazı gelenekler, kutlama kılığına bürünmüş yaralardır." },
      { text: "Yeniden markala — yeni ad, aynı ekonomik işlev", effect: { economy: 3, happiness: -5 }, flavor: "Estetik değişir. Sessizlik kalır." },
      { text: "Herkes için bir anma günü olarak çerçevele", effect: { happiness: 3, technology: 4, economy: 3 }, flavor: "Kabul edilen tarih, tekrarlanmayan tarihtir." },
      { text: "Devam ettir — tarih karmaşık, işler gerçek", effect: { economy: 5, happiness: 3, military: -3 }, flavor: "Saflık yerine pragmatizm." }
    ]
  },
  {
    id: "mor016", category: "ahlak",
    text: "Bir bilim insanı, cezayı azaltmak karşılığında gönüllü olan mahkumlar üzerinde hayat kurtaran bir ilaç test etmek için izin istiyor. İlaç binlercesini kurtarabilir. Mahkumlar çaresiz.",
    choices: [
      { text: "Onayla — gönüllü oldular, fayda görüyorlar", effect: { technology: 8, population: 4, happiness: -5 }, flavor: "Zorlama içindeki rıza, yine de rızadır. Çoğunlukla." },
      { text: "Reddet — zorlama rızayı geçersiz kılar", effect: { technology: -3, happiness: 5 }, flavor: "Teklifin çaresizliği, kendi diskalisifikasyonudur." },
      { text: "Bağımsız etik denetimiyle izin ver", effect: { technology: 5, population: 3, economy: -3 }, flavor: "Koruma olarak süreç." },
      { text: "Bunun yerine genel nüfustan gönüllüler üzerinde test et", effect: { technology: 4, economy: -5, happiness: 3 }, flavor: "Aynı bilim, farklı etik." }
    ]
  },
  {
    id: "mor017", category: "ahlak",
    text: "Kuvvetlerin savaşı kazandı. Düşman generali teslim olmayı teklif ediyor — askerlerine af koşuluyla. Af olmadan son erde savaşacaklar. Her iki taraftan binlerce kişi daha ölecek.",
    choices: [
      { text: "Affı kabul et — öldürmeyi bitir", effect: { military: -5, happiness: 5, economy: 5 }, flag: "granted_amnesty", flavor: "Savaş, onu bitirmeyi seçtiğinde biter." },
      { text: "Reddet — savaş suçları affedilemez", effect: { military: 8, happiness: -5, economy: -8 }, flavor: "Bedeli ne olursa olsun hesap verebilirlik." },
      { text: "Askerlere evet, subaylara hayır — teklifi böl", effect: { military: 3, happiness: 3, economy: 3 }, flavor: "Kısmi uzlaşma." },
      { text: "Kamuoyunda kabul et — teslimiyetten sonra anlaşmayı boz", effect: { military: 10, happiness: -12, technology: -5 }, flavor: "İhanet yoluyla zafer. İşe yarıyor. Leke bırakıyor." }
    ]
  },
  {
    id: "mor018", category: "ahlak",
    text: "Kuraklık geldi. Şehrin altı aylık suyu var. Anlaşmansız komşu şehrin iki ay sonra suyu bitecek. Paylaşmak her iki şehrin de sıkıntı yaşaması demek. Paylaşmamak çocuklarının önce ölmesi demek.",
    choices: [
      { text: "Eşit paylaş — şehirler arasında fark gözetme", effect: { population: -3, happiness: 3, economy: -5 }, flavor: "Yakınlık, yükümlülüğün tek temeli değildir." },
      { text: "Yalnızca fazlayı paylaş — önce kendi kaynağını koru", effect: { population: -1, happiness: 3, economy: -3 }, flavor: "Önce halkına karşı görevin. Sonra kalanı." },
      { text: "Emek hakları karşılığında su sun", effect: { economy: 5, happiness: -5, population: 3 }, flavor: "Zorunluluk olarak müzakere." },
      { text: "Her şeyi tut — kendi halkın, kendi sorumluluğun", effect: { population: 3, economy: 3, happiness: -8 }, flavor: "Dar çizilen çember. Ve bedeli." }
    ]
  },
  {
    id: "mor019", category: "ahlak",
    text: "En popüler generalinin, kırk bin hayata mal olan savaşı başlatan istihbaratı uydurduğunu öğrendin. Şimdi ulusal kahraman.",
    choices: [
      { text: "İfşa et — ölüler hakikati hak ediyor", effect: { military: -10, happiness: -5, technology: 5 }, flavor: "Tarih ölülere de aittir." },
      { text: "Özel olarak yüzleş — emekliliğe zorla", effect: { military: -5, happiness: 3 }, flavor: "Gölgede adalet." },
      { text: "Hiçbir şey yapma — savaş bitti, zafer gerçek", effect: { military: 6, happiness: -8 }, flavor: "Sessizliğe ortak oluyorsun." },
      { text: "Elli yıl mühürlü gizli tarihi kayıt yaptır", effect: { technology: 6, happiness: -3 }, flavor: "Ertelenen hakikat, gömülmüş hakikat değildir." }
    ]
  },
  {
    id: "mor020", category: "ahlak",
    text: "Ölmekte olan bir vatandaş tüm servetini şehrine bağışladı — tek koşulla: para, medeniyetinin kurucu kahraman saydığı ama başkalarının zalim gördüğü tartışmalı bir tarihi şahsiyete anıt finanse edecek.",
    choices: [
      { text: "Kabul et ve talep edilen anıtı inşa et", effect: { economy: 10, happiness: -8 }, flavor: "Koşullarıyla kabul edilen hediye." },
      { text: "Parayı kabul et, farklı bir anıt inşa et", effect: { economy: 8, happiness: -5, technology: -3 }, flavor: "Koşul olmadan hediye." },
      { text: "Reddet — koşul karşılanamaz", effect: { economy: -3, happiness: 4 }, flavor: "Bazı paralar çok pahalıya gelir." },
      { text: "Her iki tarihi de sunan bir yazıyla inşa et", effect: { economy: 8, happiness: 3, technology: 4 }, flavor: "Bir konuşma olarak anıt." }
    ]
  },
  {
    id: "mor021", category: "ahlak",
    text: "Şehrin su kaynağı özelleştiriliyor — daha iyi kalite ama en yoksul yüzde yirmi için su karşılanamaz hale gelecek.",
    choices: [
      { text: "Özelleştirmeyi engelle — su bir haktır", effect: { economy: -5, happiness: 8, population: 3 }, flavor: "Bazı şeyler fiyat konulamayacak kadar temeldir." },
      { text: "İzin ver ama yoksullar için zorunlu sübvansiyon koy", effect: { economy: -3, happiness: 5, technology: 3 }, flavor: "Piyasa, bir taban ile." },
      { text: "İzin ver — çoğunluk için daha iyi hizmet, hepsi için kötüden iyidir", effect: { economy: 6, happiness: -8, population: -3 }, flavor: "İyileştirmenin aritmetiği." },
      { text: "Devletleştir ve kaliteyi kendin artır", effect: { economy: -10, population: 4, technology: 5 }, flavor: "Sağlayıcı olarak devlet." }
    ]
  },
  {
    id: "mor022", category: "ahlak",
    text: "Güçlü bir deprem bir kasabayı gömdü. Enkazda hayatta kalanlar var — ama kurtarma devam etmek mühendislerin hayatını riske ediyor. 72 saat sonra hayatta kalma olasılığı sıfıra yaklaşıyor.",
    choices: [
      { text: "Herhangi bir umut olduğu sürece kurtarmaya devam et", effect: { population: 3, military: -5, happiness: 5 }, flavor: "Hayat varken insanları terk etmeyiz." },
      { text: "72 saat sonra bitir — kurtarıcıları koru", effect: { military: 3, happiness: -8, population: -3 }, flavor: "Yaşayanlar muhtemelen ölmüş olanlar için feda edilemez." },
      { text: "Yalnızca gönüllüler — zorunlu risk yok", effect: { population: 1, military: -3, happiness: 3 }, flavor: "Emredilen değil, sunulan cesaret." },
      { text: "Askeri ekipman kullan — insan riskini azalt", effect: { military: -5, economy: -8, population: 4 }, flavor: "Önce makineler, sonra insanlar." }
    ]
  },
  {
    id: "mor023", category: "ahlak",
    text: "Parlak genç bir akademisyen çığır açıcı bir araştırma yaptı — rakip bir kurumdan çalınan verileri kullanarak. Bulgular gerçek. Yöntem hırsızlıktı.",
    choices: [
      { text: "Araştırmayı bastır — çalınan bilgi kullanılamaz", effect: { technology: -5, happiness: 4 }, flavor: "Sonuç iyi olsa da süreç önemlidir." },
      { text: "Yayınla — nasıl bulunduğundan bağımsız olarak bilgi gerçek", effect: { technology: 10, happiness: -5, economy: 4 }, flavor: "Hakikat, bulunma biçimiyle yanlış olmaz." },
      { text: "Akademisyeni yargıla, araştırmayı ayrıca yayınla", effect: { technology: 6, happiness: -3, military: -3 }, flavor: "Her iki şey aynı anda doğru olabilir." },
      { text: "Rakip kurumun karar vermesine izin ver", effect: { technology: 4, happiness: 3 }, flavor: "Seçimi haksızlığa uğrayan tarafa geri ver." }
    ]
  },
  {
    id: "mor024", category: "ahlak",
    text: "Yüzlerce askeri öldüren bir isyan lideri teslim oldu — kendi kuvvetlerinin işlediği vahşeti gerekçe göstererek. Soruşturma doğruluyor: senin kuvvetlerin de vahşet işledi.",
    choices: [
      { text: "Her iki tarafı da yargıla — kimseye dokunulmazlık yok", effect: { military: -8, happiness: 5, technology: 5 }, flavor: "Yasa yalnızca sana da uygulandığında tarafsızdır." },
      { text: "İsyancıyı yargıla, kendi kuvvetlerini ayrı soruştur", effect: { military: -3, happiness: 3, technology: 3 }, flavor: "Sıralı adalet." },
      { text: "Her iki tarafa da af öner — sayfayı kapat", effect: { military: 3, happiness: 5, economy: 4 }, flavor: "Adaletten önce barış." },
      { text: "İsyancıyı yargıla, kuvvetleri kovuşturmadan koru", effect: { military: 8, happiness: -10 }, flavor: "Zafer adaleti." }
    ]
  },
  {
    id: "mor025", category: "ahlak",
    text: "Şehrin en eski mahallesi, yerinden edilmiş binlerce aile için konut inşa etmek amacıyla yıkılmak zorunda. Sakinlerin çoğu yaşlı — tüm hayatlarını burada geçirdiler.",
    choices: [
      { text: "Devam et — çok sayıda az sayıyı geçer", effect: { population: 8, happiness: -8, economy: -5 }, flavor: "Yerinden etmenin aritmetiği, yine de yerinden etmedir." },
      { text: "Alternatif yer bul — daha pahalı ve uzun sürer", effect: { population: 4, economy: -10, happiness: 4 }, flavor: "Daha zor olan doğru." },
      { text: "Mahallenin etrafından inşa et — yıkımı azalt", effect: { population: 5, economy: -8, happiness: 3 }, flavor: "Kimseyi tam tatmin etmeyen uzlaşma." },
      { text: "Cömert yeniden yerleşim teklif et — sonra devam et", effect: { population: 6, economy: -8, happiness: -3 }, flavor: "Tazminat, rıza değildir." }
    ]
  },
  {
    id: "mor026", category: "ahlak",
    text: "Ele geçirilen iletişimler, tarafsızlık ilan eden bir ülkenin gizlice düşmanına yardım ettiğini ortaya koyuyor. İfşa bölgeyi istikrarsızlaştırır. Susmak devam etmesine izin verir.",
    choices: [
      { text: "Kamuoyuna açıkla — bölgenin tepkisine izin ver", effect: { military: 5, happiness: -3, economy: -5 }, flavor: "Aldatma hakkında susmak bir tür suç ortaklığıdır." },
      { text: "Özel olarak karşı çık — dur, yoksa açıklarım", effect: { military: 3, economy: 4 }, flavor: "Gösteriden önce diplomasi." },
      { text: "Bilgiyi baskı kozu olarak kullan — kamuoyu yok", effect: { economy: 8, military: 5, happiness: -5 }, flavor: "Takım elbiseli şantaj." },
      { text: "Hiçbir şey yapma — burada istikrar hakikatten değerli", effect: { economy: 3, military: -3 }, flavor: "Barışı koruyan hesap." }
    ]
  },
  {
    id: "mor027", category: "ahlak",
    text: "Şehirde bir diyaliz makinesi kaldı. İki hasta hayatta kalmak için buna ihtiyaç duyuyor: üç çocuklu genç bir anne ve binlercesini kurtarmuş yaşlı bir hekim. Seçmen gerekiyor.",
    choices: [
      { text: "Genç anne — kalan ömür yılları daha fazla", effect: { population: 3, happiness: -5 }, flavor: "Faydacı hesap. Matematik gibi hissettirmiyor." },
      { text: "Hekim — becerileri daha fazla can kurtaracak", effect: { technology: 4, happiness: -5 }, flavor: "Araçsal hesap. Etik gibi hissettirmiyor." },
      { text: "Kura — ne sen ne konseyin karar vermeli", effect: { happiness: 3, technology: 3 }, flavor: "Rastlantısallık, tek tarafsız yargıç olarak." },
      { text: "İkinci makine için acil satın alma yaptır", effect: { economy: -12, population: 3, happiness: 4 }, flavor: "İkileminin önkabülünü reddet." }
    ]
  },
  {
    id: "mor028", category: "ahlak",
    text: "Bir saray şairi şehrin en yoksul mahallesindeki koşullar hakkında gerçek ve yıkıcı bir şiir yazdı — ve onu büyük beğeniyle halka okudu. Koşulların bu kadar kötü olduğunu bilmiyordun.",
    choices: [
      { text: "Gerçeği kabul et — reformlara hemen başla", effect: { economy: -8, happiness: 8, population: 3 }, flavor: "Şiir işini yaptı. Şimdi sen yap." },
      { text: "Şaire özel olarak teşekkür et, yavaşça hareket et", effect: { economy: -3, happiness: 3 }, flavor: "Aciliyet olmadan minnet." },
      { text: "Şiiri itibarsızlaştır — etkisi için abartılmış", effect: { happiness: -10, technology: -3 }, flavor: "Güçlüler hakikate her zaman abartma dedi." },
      { text: "Rapor yaptır — harekete geçmeden önce araştır", effect: { technology: 4, happiness: -3, economy: -3 }, flavor: "Geciktirme olarak süreç." }
    ]
  },
  {
    id: "mor029", category: "ahlak",
    text: "İstihbarat servisin, müttefik bir ülkenin liderinin kendi sınırları içindeki bir azınlığa soykırım planladığına dair kanıt elde etti. Harekete geçmek ittifakı bozar. Harekete geçmemek izleyerek seyretmek demek.",
    choices: [
      { text: "İttifakı boz — müdahale et", effect: { military: -8, happiness: 5, economy: -8 }, flavor: "Bazı şeyler ittifaklardan önemlidir." },
      { text: "Özel ultimatom ver — görmezden gelinirse harekete geç", effect: { military: -3, happiness: 3, economy: -3 }, flavor: "Çizgiden önce bir uyarı." },
      { text: "Bölgesel konseylerde gündeme taşı — koalisyon oluştur", effect: { military: -3, technology: 5, economy: -3 }, flavor: "Tek taraflı maliyet yerine toplu eylem." },
      { text: "Hiçbir şey yapma — kendi halkın önce gelir", effect: { economy: 5, military: 3, happiness: -12 }, flavor: "Çizilen çember. Ve bedeli." }
    ]
  },
  {
    id: "mor030", category: "ahlak",
    text: "Ölmekte olan bir düşman imparatoru, savaş başlamadan önce doğduğu yer olan şehrinde defnedilmek istediğini bildirdi. Halkı böyle bir talepte bulunmadı. Yalnızca o.",
    choices: [
      { text: "İzin ver — ölmekte olan bir insanın isteği siyasetin üstündedir", effect: { happiness: 5, military: -3 }, flavor: "Düşman da bir insandı." },
      { text: "Reddet — halkını öldüren güçlere komuta etti", effect: { military: 5, happiness: -5 }, flavor: "Ölüm, hayatın seçimlerini silmez." },
      { text: "Özel olarak izin ver — tören yok, duyuru yok", effect: { happiness: 3 }, flavor: "Gösterişsiz merhamet." },
      { text: "Talebi kendi halkına ilet — kararı onlara bırak", effect: { technology: 3, happiness: 3, military: -3 }, flavor: "Kararın dışında kal." }
    ]
  },

  {
    id: "mor031", category: "ahlak",
    text: "Doğu illerini kıtlık tehdit ediyor. Savaş rezervi için yeterli tahılın var — kıtlığı tamamen bitirecek kadar. Generallerin, rezervlerin boşaltılmasının saldırıyı davet ettiği konusunda uyarıyor. İnsanlar şimdi ölüyor. Savaş varsayımsal.",
    choices: [
      { text: "Rezervleri serbest bırak — halkı doyur", effect: { population: 8, happiness: 8, military: -12 }, flavor: "Aç bir ordu zaten savunulamaz." },
      { text: "Yarısını serbest bırak — riski dengele", effect: { population: 4, happiness: 4, military: -5 }, flavor: "Ne kıtlık ne de savaş tam olarak çözüldü." },
      { text: "Rezervleri koru — komşulardan tahıl satın al", effect: { economy: -10, population: 3, military: 3 }, flavor: "Güvenlik korundu. Bir bedel karşılığında." },
      { text: "Rezervleri koru — kıtlık kendi kendine çözülür", effect: { military: 6, population: -8, happiness: -10 }, flavor: "Kendi kendine çözülmeyecek." }
    ]
  },
  {
    id: "mor032", category: "ahlak",
    text: "Düşman topraklarına gönderdiğin casus yakalandı. Açıklarsa düzinelerce askerinin hayatını kaybettirecek bilgiler için işkenceye maruz kalıyor. Serbest bırakmayı müzakere edebilirsin — ama bu aylarca sürer ve belki o kadar zamanı yoktur.",
    choices: [
      { text: "Diplomasiyi sürdür — onu terk etmeyi reddet", effect: { military: -5, happiness: 5 }, flavor: "Onu gönderdin. Çabayı borçlusun." },
      { text: "Kurtarma görevi yetkilendir — yüksek risk", effect: { military: -8, happiness: 6 }, flavor: "Bazı borçlar kanla ödenir." },
      { text: "Bildiği bilgileri değiştir — kendisini onlara işe yaramaz hale getir", effect: { military: 5, technology: 4, happiness: -5 }, flavor: "Görevi koru. Ona ne olduğunu kabul et." },
      { text: "Onu inkâr et — hiçbir zaman senin olmadığını söyle", effect: { military: 6, happiness: -10 }, flavor: "Kurum hayatta kalır. O kalmayabilir." }
    ]
  },
  {
    id: "mor033", category: "ahlak",
    text: "En sevilen halk hekiminin on yıllarca önce belgelerini sahte olarak düzenlediği ortaya çıktı. Resmi eğitimi yok. Ama içgüdü ve gözlemle yüzlerce hayat kurtardı. Hâlâ pratik yapıyor.",
    choices: [
      { text: "Lisansını iptal et ve yargıla", effect: { technology: 3, happiness: -8 }, flavor: "Belge, uzmanlığın önemli olduğu için vardır." },
      { text: "Sessizce emekliye ayır — gerçeği gizli tut", effect: { happiness: -3, technology: 3 }, flavor: "Kurum korundu. Yalan korundu." },
      { text: "Onu resmi olarak sına — sonuçlar karar versin", effect: { technology: 5, happiness: 3 }, flavor: "Ne bildiği, nasıl öğrendiğinden daha önemli." },
      { text: "Özel muafiyet ver — sicili konuşuyor", effect: { happiness: 5, technology: -3 }, flavor: "Süreç yerine sonuçlar." }
    ]
  },
  {
    id: "mor034", category: "ahlak",
    text: "Sel geliyor. İki köyü uyarmaya zamanın var — ama kamuya açık uyarı paniğe neden olur ve şehirde ölümlere yol açar. Köyler fakir. Şehir zengin. İkisini birden yapamazsın.",
    choices: [
      { text: "Köyleri kamuoyuna uyar — paniği kabul et", effect: { population: 5, economy: -8, happiness: -5 }, flavor: "Uyarı onlara borçlu." },
      { text: "Yalnızca köy liderlerine sessizce haber ver", effect: { population: 3, economy: -3 }, flavor: "Yönetilen açıklama." },
      { text: "Şehri önceliklendir — istikrar sağla, sonra uyar", effect: { economy: 5, population: -6, happiness: -8 }, flavor: "Yakınlığın hesabı." },
      { text: "Uyarı yerine köyleri tahliye et — orduyu konuşlandır", effect: { military: -5, population: 4, economy: -3 }, flavor: "Bilgi yerine eylem." }
    ]
  },
  {
    id: "mor035", category: "ahlak",
    text: "Yaşlı bir savaş kahramanı alenen aklını yitiriyor — tutarsız konuşmalar yapıyor, devlet sırlarını ifşa ediyor, hiç gerçekleşmemiş ihanetlerle müttefikleri suçluyor. Halk onu seviyor. Diplomasiye verilen zarar gerçek.",
    choices: [
      { text: "Tam onurla emekliye ayır — durumunu özel olarak yönet", effect: { military: 3, happiness: 3, economy: 3 }, flavor: "Onur korundu. Sorun kontrol altında." },
      { text: "Konuşmasına izin ver — halk onu olduğu gibi görmeyi hak ediyor", effect: { happiness: -5, military: -5, technology: 3 }, flavor: "Bedelli dürüstlük." },
      { text: "Kamuoyu erişimini kısıtla — güvenlik protokolü olarak sun", effect: { military: 4, happiness: -5 }, flavor: "Elverişli açıklama." },
      { text: "Ailesinden müdahale etmesini iste", effect: { happiness: 4, military: -3 }, flavor: "Kamusal soruna özel çözüm." }
    ]
  },
  {
    id: "mor036", category: "ahlak",
    text: "Bir kartograf, şehrinin limanını işe yaramaz kılacak bir deniz yolu haritası çizdi — ve dünyayla paylaşmadan önce sana özel satmayı teklif etti. Bedel: oğlunun özgürlüğü. Oğlu cinayetten mahkum.",
    choices: [
      { text: "Haritayı al — oğlunu serbest bırak", effect: { economy: 8, technology: 6, happiness: -8 }, flavor: "Adalet satıldı. Harita gerçek." },
      { text: "Reddet — adalet bir işlem olamaz", effect: { happiness: 5, economy: -5 }, flavor: "İlke, haritaya mal oluyor." },
      { text: "Önce cinayet mahkumiyetini soruştur", effect: { technology: 4, happiness: 3, economy: -3 }, flavor: "Belki mahkumiyet yanlıştı. Belki değil." },
      { text: "Haritaya el koy — pazarlık gücü yok", effect: { economy: 10, happiness: -10, technology: 3 }, flavor: "Güç, kullanılabildiği için kullanılıyor." }
    ]
  },
  {
    id: "mor037", category: "ahlak",
    text: "Hazinenin finanse ettiği bir maden çöktü, kırk işçi öldü. Dahili rapor güvenlik açıklarının bilindiğini ve tasarruf için görmezden gelindiğini ortaya koyuyor. Rapor gizli. Aileler soru soruyor.",
    choices: [
      { text: "Raporu yayınla ve aileleri tam tazmin et", effect: { economy: -10, happiness: 6, technology: 3 }, flavor: "Aileler zaten hissettikleri gerçeği hak ediyor." },
      { text: "Aileleri cömertçe tazmin et — raporu mühürlü tut", effect: { economy: -8, happiness: 3 }, flavor: "Hesap verebilirlik olmadan para." },
      { text: "Yeni soruşturma başlat — ilkini göm", effect: { economy: -3, happiness: -5, technology: -3 }, flavor: "Örtbas olarak süreç." },
      { text: "Sorumluluğu inkâr et — işçiler riskleri biliyordu", effect: { economy: 3, happiness: -12, technology: -5 }, flavor: "Onu yapan kurumu yok eden savunma." }
    ]
  },
  {
    id: "mor038", category: "ahlak",
    text: "Genç bir general, mevzide tutunma emirlerini doğrudan çiğnedi — ve bunu yaparak komutanın bilmeden içine sürdüğü bir pusudan üç yüz askeri kurtardı. İtaatsizlik katliamı önledi. İtaatsizlik yine de itaatsizliktir.",
    choices: [
      { text: "Nişanla — sonuç bunu haklı kılıyor", effect: { military: 6, happiness: 5 }, flavor: "Sonuçlar nihai argümandır." },
      { text: "Resmi olarak uyan — sonra terfi ettir", effect: { military: 5, happiness: 3 }, flavor: "Kayıt kuralı yansıtır. Sonuç rütbesini değiştirir." },
      { text: "Askeri mahkeme — emirler, emirdir", effect: { military: -5, happiness: -8 }, flavor: "Doğru seçimi cezalandıran ordu, itaate uymayı öğretir." },
      { text: "Ne cezalandır ne ödüllendir — belirsizliği bırak", effect: { military: 3 }, flavor: "Verilen mesaj belirsiz. Mesaj bu olabilir." }
    ]
  },
  {
    id: "mor039", category: "ahlak",
    text: "En yoksul mahalledeki bir şifacı, devlet tıp konseyi tarafından onaylanmamış ilaçlarla hastalarını tedavi ediyor. Etkili. Ama düzensiz ve bir hasta öldü — muhtemelen tedaviden değil.",
    choices: [
      { text: "Kapat — düzensiz tıp tehlikelidir", effect: { technology: 4, happiness: -8 }, flavor: "Kural, kanıt gelmeden önce ölümler olduğu için vardır." },
      { text: "İlaçlarını resmi incelemeden hızla geçir", effect: { technology: 6, economy: -5, happiness: 3 }, flavor: "İşe yarayanı meşrulaştır." },
      { text: "Devam etmesine izin ver — yoksulların başka seçeneği yok", effect: { population: 4, happiness: 5, technology: -4 }, flavor: "Mükemmel, mevcut tek seçeneğin düşmanıdır." },
      { text: "Tek ölümü soruştur — sonra karar ver", effect: { technology: 4, happiness: 3 }, flavor: "Karardan önce kanıt." }
    ]
  },
  {
    id: "mor040", category: "ahlak",
    text: "Danışmanların, komşunun ekonomisini felç edecek bir ticaret ambargosu öneriyor. Aynı zamanda sivillerin — hükümet kararlarında sözü olmayan insanların — geniş çaplı gıda sıkıntısı yaşamasına neden olacak.",
    choices: [
      { text: "Ambargoyu uygula — hükümete baskı yap", effect: { economy: 5, military: 5, happiness: -8 }, flavor: "Siyasi baskı sivil acı üzerinden akar." },
      { text: "Kısmi kısıtlamalar uygula — gıda ve ilaçları hariç tut", effect: { economy: 3, military: 3, happiness: -3 }, flavor: "Bir taban ile baskı." },
      { text: "Ambargoyu reddet — toplu ceza yanlıştır", effect: { military: -5, happiness: 5 }, flavor: "Halk, hükümet değildir." },
      { text: "Bunun yerine ticaret anlaşmaları sun — değişimi teşvik et", effect: { economy: -4, happiness: 4, military: -3 }, flavor: "Planlanmış sopalar yerine havuçlar." }
    ]
  },
  {
    id: "mor041", category: "ahlak",
    text: "İki en parlak akademisyenin rakip. Biri yeni öldü — diğerinin yıllarca çalışmalarını çalıp yayımladığı ortaya çıktı. Ölen akademisyenin ailesi yok. Kredi verilmezse hayatının eseri kaybolacak.",
    choices: [
      { text: "İntihalcıyı kamuoyunda ifşa et", effect: { technology: -5, happiness: 5 }, flavor: "Ölüler miraslarını savunamaz. Sen savunabilirsin." },
      { text: "İntihalcıyı sessizce görevden al", effect: { technology: -3, happiness: 3 }, flavor: "Gösterişsiz adalet." },
      { text: "Yalnızca ölen akademisyene geriye dönük kredi ver", effect: { technology: 4, happiness: 4, economy: -3 }, flavor: "Kayıt düzeltildi. Hırsız tarihe bırakıldı." },
      { text: "Hiçbir şey yapma — çalışma var, yazar yok", effect: { technology: 5, happiness: -5 }, flavor: "Pragmatik. Adaletsiz. Pragmatik." }
    ]
  },
  {
    id: "mor042", category: "ahlak",
    text: "İsyancı bir esir otuz günden beri açlık grevi yapıyor — isyanı için siyasi tanınma talep ediyor. Günler içinde ölecek. Davasının gerçek şikayetleri var. Yöntemleri can aldı.",
    choices: [
      { text: "Zorla besle — iradesine rağmen hayatını koru", effect: { military: 4, happiness: -8 }, flavor: "Ölmeye çalışan birini hayatta tutmak da bir tür şiddettir." },
      { text: "Müzakere et — bazı taleplerini karşıla", effect: { happiness: 5, military: -5 }, flavor: "Açlık grevi işe yaradı. Bu hatırlanacak." },
      { text: "Serbest bırak — kendi tercihleriyle yaşasın ya da ölsün", effect: { happiness: 3, military: -8 }, flavor: "Özerklik düşmana bile verildi." },
      { text: "Ölsün — şehitler tehlikeli, ama teslim olmak da", effect: { military: 5, happiness: -10 }, flavor: "Seçtin. Şimdi ona ne dönüştüğüyle yaşa." }
    ]
  },
  {
    id: "mor043", category: "ahlak",
    text: "Şehrinin en eski ve sevilen ağacı — medeniyetin kurucusu tarafından dikilmiş, üç yüz yıl boyunca bakılmış — hastalandı ve kesilmesi gerekiyor. Bir cerrah kurtarabilir ama bedel, en yoksul mahalleyi bir yıl beslemenin maliyeti kadar.",
    choices: [
      { text: "Ameliyatı finanse et — bazı şeyler fiyatın üstündedir", effect: { economy: -8, happiness: 8 }, flavor: "Medeniyetlerin sembollere ihtiyacı var. Bu, bir tanesi." },
      { text: "Onurla ölsün — özel muamele yok", effect: { happiness: -5, economy: 3 }, flavor: "Büyüyen şey de biter." },
      { text: "Yoksulu besle — yeni bir ağaç dik", effect: { population: 4, happiness: 3, economy: -5 }, flavor: "Yaşayan semboller yerine yaşayan insanlar." },
      { text: "Sürgünler al — soyu koru, ağacı değil", effect: { happiness: 3, technology: 3 }, flavor: "Maliyet olmadan süreklilik." }
    ]
  },
  {
    id: "mor044", category: "ahlak",
    text: "Bir barış antlaşması on yıllık savaşı bitiriyor — ama esir takasının bir parçası olarak yakaladığın bir savaş suçlusunu serbest bırakmayı gerektiriyor. Serbest bırakmadan antlaşma yok. Bırakınca cezasız ülkesine dönüyor.",
    choices: [
      { text: "Serbest bırak — savaşın sonu daha önemli", effect: { military: -5, economy: 5, happiness: 5 }, flavor: "Adaletsizlik üzerine kurulu barış yine de barıştır." },
      { text: "Reddet — savaş suçları için dokunulmazlık gelecekteki caydırıcılığı bitirir", effect: { military: 8, economy: -8, happiness: -5 }, flavor: "Bu barış biter. Emsal kalır." },
      { text: "Antlaşma koşullarına savaş suçları mahkemesi ekle", effect: { technology: 5, military: -3, economy: -3 }, flavor: "Anlaşmaya gömülmüş adalet." },
      { text: "Serbest bırak — yaptığı her şeyi yayınla", effect: { military: -3, happiness: 3, economy: 3 }, flavor: "Bedende özgür. Kayıtta mahkum." }
    ]
  },
  {
    id: "mor045", category: "ahlak",
    text: "Bir filozof, medeniyetinin hayvanlara davranış biçiminin — emek, yiyecek ve gösteri için kullanımın — tarihin onu önceki çağların zulümleri gibi yargılayacağı belirleyici ahlaki başarısızlığı olduğunu savunuyor.",
    choices: [
      { text: "Reddet — insan refahı önce gelir", effect: { military: 3, happiness: -3 }, flavor: "Her çağın kör noktaları var. Bu, seninki olabilir." },
      { text: "Alternatiflere yönelik araştırmayı finanse et — ciddiye al", effect: { technology: 8, economy: -5 }, flavor: "Argüman doğru olabilir. Öyleymiş gibi hazırlan." },
      { text: "En kötü uygulamaları reforma uğrat — hepsini bir anda değil", effect: { happiness: 4, economy: -3, technology: 3 }, flavor: "Artımlı vicdan." },
      { text: "Halka açık tartışmaya davet et — medeniyet karar versin", effect: { happiness: 3, technology: 4 }, flavor: "Ahlaki ilerleme genellikle azınlık argümanı olarak başlar." }
    ]
  },
  {
    id: "mor046", category: "ahlak",
    text: "En parlak ama ölümcül hasta generalin, hayatta kalmayacağını bile bile son bir sefere katılmayı talep etti. Taktik dehası gerçek. Ölümü kesin. Askerleri ikisini de bilmiyor.",
    choices: [
      { text: "Onayla — isteğine saygı göster", effect: { military: 8, happiness: -8 }, flavor: "Hayatı, onun seçimi. Askerlerin hayatları değil." },
      { text: "Reddet — ölmekte olan bir komutanın altında erkekleri savaşa gönderemezsin", effect: { military: -3, happiness: 3 }, flavor: "Onun hakkı, onların riski başladığında biter." },
      { text: "Askerlere söyle — onlar seçsin", effect: { military: 4, happiness: 4 }, flavor: "Saygı olarak şeffaflık." },
      { text: "Danışman olarak ata — cepheye gitmesin", effect: { military: 5, technology: 4 }, flavor: "Bedeni değil, aklı." }
    ]
  },
  {
    id: "mor047", category: "ahlak",
    text: "Bir sanatçı kuruluş mitini konu alan bir eser yarattı — ama tablo, kurucu kahramanları neredeyse geri dönen sıradan, korkmuş insanlar olarak gösteriyor. Medeniyetin ürettiği en mükemmel eser. Ve miti istikrarsızlaştırıyor.",
    choices: [
      { text: "Sergile — büyük sanat rahatsız edici gerçekleri anlatır", effect: { happiness: 5, technology: 5, military: -5 }, flavor: "Kendini net görecek kadar özgüvenli bir medeniyet." },
      { text: "Özel olarak satın al — halka gösterimini engelle", effect: { economy: -5, technology: 3 }, flavor: "Korundu. Gizlendi." },
      { text: "Resmi karşı tablo yaptır", effect: { economy: -5, happiness: 3, technology: 3 }, flavor: "Politika olarak karşı anlatı." },
      { text: "Yak — bazı gerçekler aydınlatmaktan çok istikrarsızlaştırır", effect: { technology: -8, military: 5, happiness: -5 }, flavor: "Elverişsizlerin ateşi." }
    ]
  },
  {
    id: "mor048", category: "ahlak",
    text: "Şehrinin hapishanesi, suçsuz olduğunu iddia eden bir adamı yirmi yıldır tutuyor. Yeni kanıt belirsiz — ne beraat ettiriyor ne de doğruluyor. Tüm yetişkin hayatını hapiste geçirdi.",
    choices: [
      { text: "Serbest bırak — yirmi yıl her halükarda yeterli ceza", effect: { happiness: 6, military: -3 }, flavor: "Bir noktada süre kendi başına bir adaletsizliğe dönüşür." },
      { text: "Yeni kanıtla tam yeniden yargılama emret", effect: { technology: 5, happiness: 3, economy: -3 }, flavor: "Sonuç yerine süreç." },
      { text: "Hapiste tut — belirsiz kanıt her iki yönde de keser", effect: { military: 3, happiness: -8 }, flavor: "Sistem bir seçim yaptı. Sen onu sürdürüyorsun." },
      { text: "Affet ama beraat ettirme — ortayı bul", effect: { happiness: 3, technology: -3 }, flavor: "Özgür ama temiz değil." }
    ]
  },
  {
    id: "mor049", category: "ahlak",
    text: "Tam bir barışçılık vaaz eden yeni bir din yayılıyor — takipçileri öz savunmada bile savaşmayacak. İlk din değiştirenler arasında: en seçkin otuz askerinden.",
    choices: [
      { text: "Dönüşüme saygı göster — onurla terhis et", effect: { military: -8, happiness: 6 }, flavor: "Vicdan askere alınamaz." },
      { text: "Savaş döneminde askerlik çağındaki erkeklerin din değiştirmesini yasakla", effect: { military: 5, happiness: -8 }, flag: "banned_pacifist_religion", flavor: "Bireysel inanca karşı devletin hayatta kalması." },
      { text: "Savaş dışı görevlere ata", effect: { military: -3, happiness: 4 }, flavor: "Farklı şekilde hizmet et." },
      { text: "Dini liderlerle görüş — muafiyet müzakere et", effect: { technology: 4, happiness: 4, military: -3 }, flavor: "Yüzleşme yerine uzlaşma." }
    ]
  },
  {
    id: "mor050", category: "ahlak",
    text: "Selefilerin otuz yıl önce biten bir savaşta düşman topraklarındaki bir nehri kasıtlı olarak zehirlediğini öğrendin. Binlerce kişi bugün de devam eden hastalıklara yakalandı. Rehabilitasyon maliyeti muazzam.",
    choices: [
      { text: "Kamuoyuna kabul et ve rehabilitasyona başla", effect: { economy: -12, happiness: 5, military: -5 }, flavor: "Sebep olmadın. Onu miras aldın. Yükümlülük unvanla birlikte gelir." },
      { text: "Kabul et — yalnızca sembolik tazminat sun", effect: { economy: -3, happiness: 3, military: -3 }, flavor: "Tam bedel olmadan tanıma." },
      { text: "İnkâr et — kayıtlar mühürlü, kanıt yok", effect: { economy: 3, military: 3, happiness: -8 }, flavor: "Ertelenen inkâr, korunan kanıttır." },
      { text: "Resmi kabul olmadan özel tıbbi yardım fonla", effect: { economy: -6, population: 3, happiness: 3 }, flavor: "İtiraf olmadan yardım." }
    ]
  },
  {
    id: "mor051", category: "ahlak",
    text: "Şehrinde terk edilmiş bir yabancı çocuk bulundu — kayıtsız, hiçbir bilinen dili konuşmuyor. İnsan ticaretine maruz bırakıldığı ortaya çıktı. İyileşti. Hiçbir ülke onu talep etmiyor.",
    choices: [
      { text: "Vatandaşlık ver — artık senidir", effect: { happiness: 6, economy: -3 }, flavor: "Bulunan bir insan, borçlu olunan bir insandır." },
      { text: "Bir aileye ver — gayresmi, yasal statü yok", effect: { happiness: 4 }, flavor: "Kağıtsız bakım." },
      { text: "Köken belirlenene kadar devlet bakımına al", effect: { technology: 3, economy: -3, happiness: -3 }, flavor: "Koruma olarak süreç. Ya da geciktirme." },
      { text: "Her komşu ülkeye diplomatik soruşturma gönder", effect: { technology: 3, military: -3 }, flavor: "Gerekli özen. O beklerken devam ediyor." }
    ]
  },
  {
    id: "mor052", category: "ahlak",
    text: "Medeniyetin üç yüzyıldır tükeneceği noktaya kadar tıbbi bir bitkiyi kullanıyor. Daha pahalı sentetik alternatif var. Her halükarda on yıl içinde bitecek. Hasatı sürdürmek binlerce kişiyi istihdam ediyor.",
    choices: [
      { text: "Hasatı derhal yasakla — kalanı koru", effect: { economy: -8, technology: 3, happiness: -5 }, flavor: "Kalanın az olması korumayı gereksiz kılmaz." },
      { text: "Sentetiğe geçişi finanse et — işçileri sübvanse et", effect: { economy: -10, technology: 6, population: 3 }, flavor: "Güvenlik ağıyla değişim." },
      { text: "Bitene kadar hasat et — zaten çok geç", effect: { economy: 5, population: -3, happiness: -5 }, flavor: "Kaçınılmazı hızlandır." },
      { text: "Acil tarım ve tohum bankaları girişimi başlat", effect: { economy: -6, technology: 8 }, flavor: "Geri dönüşün son şansı." }
    ]
  },
  {
    id: "mor053", category: "ahlak",
    text: "Çalışanın suikastçı rakip bir ulus tarafından yakalandı. İstihbarat ağındaki her operatifin adını biliyor. İşkenceyle sonunda konuşacak. Bu olmadan önce seni öldürmesini istiyor.",
    choices: [
      { text: "İsteğini yerine getir — ağı koru", effect: { military: 6, technology: 4, happiness: -8 }, flavor: "Ne üstlendiğini biliyordu. Sen de biliyordun." },
      { text: "Kurtarma girişimi — onu ve ağı kurtar", effect: { military: -8, technology: 3 }, flavor: "Sözleşmenin ima ettiği söz." },
      { text: "Ağı derhal dağıt — bilgisini değersiz kıl", effect: { military: -6, technology: -5, happiness: 3 }, flavor: "Sistemi feda et. Adamı kurtar." },
      { text: "Onu inkâr et — kendi başına", effect: { military: 5, happiness: -10 }, flavor: "İnkâr edilebilirlik bu işin bedelidir." }
    ]
  },
  {
    id: "mor054", category: "ahlak",
    text: "Medeniyetinin yasası infazların kamuoyunda gerçekleşmesini zorunlu kılıyor. Korkunç bir suç işlemiş mahkum — ailesinin tanıklık etmekten korunmasını istedi. Yasa istisna tanımıyor. Ailesi kalabalığın içinde.",
    choices: [
      { text: "İstisna tanı — yasa adalete hizmet eder, zulme değil", effect: { happiness: 4, military: -3 }, flavor: "Sistem içinde merhamet." },
      { text: "Yasayı uygula — koşul fark etmeksizin istisna yok", effect: { military: 5, happiness: -8 }, flavor: "Yasanın bütünlüğü tekdüzelik gerektirir." },
      { text: "Yasayı sonra değiştir — bugün yazıldığı gibi uygula", effect: { military: 3, happiness: -5, technology: 4 }, flavor: "Yanlışı kabul et. Eylemi tamamla." },
      { text: "İnfazı ertele — yasal bir çözüm yolu bul", effect: { technology: 4, happiness: 3, military: -3 }, flavor: "Baktığında yasanın boşlukları var." }
    ]
  },
  {
    id: "mor055", category: "ahlak",
    text: "Onayladığın propaganda programı — uydurma düşman vahşeti hikayeleri kullanarak — kamuoyunu savaş lehine döndürdü. Savaş kazanıldı. Soruşturma şimdi hikayelerin yalan olduğunu doğruluyor. Halk hâlâ inanıyor.",
    choices: [
      { text: "Uydurma olduğunu açıkla — halk gerçeği hak ediyor", effect: { technology: 5, happiness: -12, military: -5 }, flavor: "Yalan hakkındaki gerçek de yalanın bir kurbanıdır." },
      { text: "Yalan kalsın — savaş kazanıldı, gerçek hiçbir şeyi değiştirmiyor", effect: { military: 4, economy: 4, happiness: -5 }, flag: "suppressed_propaganda_truth", flavor: "Yararlı gerçek dışı." },
      { text: "Yıllar içinde kaydı sessizce düzeltmeye başla", effect: { technology: 4, happiness: -3 }, flavor: "Yavaş hakikat." },
      { text: "Programı uygulayan ama kendini değil kovuştur", effect: { military: -3, happiness: -8, technology: 3 }, flavor: "Aşağı işaret eden hesap verebilirlik." }
    ]
  },
  {
    id: "mor056", category: "ahlak",
    text: "Dokuz yaşında bir dahil çocuk, askeri stratejiyi devrimleştirebilecek matematiksel bir kanıt geliştirdi. Çalışmasının ne için kullanılacağını anlamıyor. Anne babası askeri uygulamalara izin vermeyi reddetti.",
    choices: [
      { text: "Anne babaya saygı göster — çalışma sivil kalır", effect: { technology: 5, happiness: 5, military: -5 }, flavor: "Çocuğun armağanı senin savaşına ait değil." },
      { text: "Resmi kanallarla edin — reddi geç", effect: { military: 10, technology: 5, happiness: -8 }, flavor: "Ebeveyn rızasına karşı devlet zorunluluğu." },
      { text: "Kendi kararını verebilecek yaşa gelene kadar bekle", effect: { technology: 3, military: -3 }, flavor: "Kanıt dokuz yıl sonra da doğru olacak." },
      { text: "Eğitimini geniş kapsamlı finanse et — kendi çalışmasını yönlendirsin", effect: { technology: 8, economy: -5, happiness: 4 }, flavor: "Armağan beslendi, askere alınmadı." }
    ]
  },
  {
    id: "mor057", category: "ahlak",
    text: "Askerlerinin bir köyü yaktı — düşman savaşanları barındırdığını sanarak. Barındırmıyordu. Komutan dürüstçe hata yaptı. Yirmi üç sivil öldü. Teslim oldu ve hükmünü bekliyor.",
    choices: [
      { text: "Tam askeri mahkeme — dürüst hatalar can alır", effect: { military: -8, happiness: 5, technology: 3 }, flavor: "Niyetten bağımsız hesap verebilirlik." },
      { text: "Resmi uyarı — hata, kötü niyet değil", effect: { military: -3, happiness: 3 }, flavor: "Niyet, cezada önemlidir." },
      { text: "Onurlu terhis — sicili burada biter", effect: { military: -5, happiness: 4 }, flavor: "Ordudan çıktı. Yüzleşmeye girdi." },
      { text: "Tam af — savaş silistir, hatalar olur", effect: { military: 5, happiness: -8 }, flavor: "Ölüler ölü kaldı. Subay özgür kaldı." }
    ]
  },
  {
    id: "mor058", category: "ahlak",
    text: "Ölmekte olan eski bir düşman — medeniyetine karşı savaşmaya onlarca yıl hayatını adamış biri — topraklarında küçük bir arazi parçasında ölmek istiyor. Savaştan önce kendi köyüydü diyor. Kayıtlar belirsiz.",
    choices: [
      { text: "İzin ver — doğduğuna inandığı yerde ölsün", effect: { happiness: 5, military: -3 }, flavor: "Yaşlı adamlar ve toprakları." },
      { text: "Reddet — düşman savaşanların burada hakkı yok", effect: { military: 4, happiness: -5 }, flavor: "Medeniyetine hizmet, neyin borçlu olunduğunu belirler." },
      { text: "Arazi talebini önce soruştur — geçerliyse izin ver", effect: { technology: 4, happiness: 3 }, flavor: "Merhametten önce hakikat." },
      { text: "Yakın bir arazi ver — talebin kendisi değil", effect: { happiness: 4, military: -3 }, flavor: "Yaklaşık adalet." }
    ]
  },
  {
    id: "mor059", category: "ahlak",
    text: "Medeniyetinin en ünlü kaşifi yeni topraklar keşfettiğini iddia ederek döndü. O topraklar zaten karmaşık bir toplum tarafından yerleşik. Haritalar kullanılırsa on yıl içinde yerleşimciler gelecek.",
    choices: [
      { text: "Haritaları bastır — onları kendi hallerine bırak", effect: { technology: -5, happiness: 5, economy: -5 }, flavor: "Keşif, sahiplik değildir." },
      { text: "Keşfi duyur — başkaları zaten bulacak", effect: { economy: 8, technology: 6, happiness: -5 }, flavor: "Gel-git geri döndürülemez. En azından sen önce geliyorsun." },
      { text: "Önce diplomatlar gönder — yerleşimcilerden önce temas kur", effect: { technology: 5, happiness: 3, economy: -3 }, flavor: "Fetih yerine temas." },
      { text: "Bir araştırma başlat — kararı ertele", effect: { technology: 4 }, flavor: "Haritalar var. Karar ertelendi, kaçınılmadı." }
    ]
  },
  {
    id: "mor060", category: "ahlak",
    text: "Ölüyorsun. Aylarca zamanın var. Seçtiğin halef yetenekli ama karizmasız — halk onu kabul edecek ama hiçbir zaman sevmeyecek. İkinci seçeneğin herkesçe sevilecek ama muhtemelen reformlarını on yıl içinde geri alacak. Bunu yalnızca sen biliyorsun.",
    choices: [
      { text: "Yetenekli olanı seç — miras, popülerlikten önemli", effect: { technology: 6, happiness: -5, economy: 4 }, flavor: "Çalışma, onun hakkındaki his kadar önemlidir." },
      { text: "Sevileni seç — birleşik bir halk güçlü bir halktır", effect: { happiness: 8, military: 4, technology: -5 }, flavor: "Sevgi de bir yönetim biçimidir." },
      { text: "Bildiklerini paylaş — konseyin karar vermesine izin ver", effect: { technology: 4, happiness: 3 }, flavor: "Son eylem olarak şeffaflık." },
      { text: "Gerçeği yaz — on yıl mühürle", effect: { technology: 5, happiness: 3 }, flavor: "Arşivden yönlendiren ölmüş el." }
    ]
  }

];

const UI_TR = {
  gameTitle: "MEDENİYET",
  gameSubtitle: "Kararların Tarihi",
  turnLabel: "Tur",
  realmStatus: "DEVLET DURUMU",
  chronicle: "TARİH",
  chronicleEmpty: "Kararların burada kayıt altına alınacak.",
  thresholds: "EŞİKLER",
  winThreshold: "▲ Herhangi bir istat ≥ 120 → Zafer",
  loseThreshold: "▼ Herhangi bir istat ≤ 0 → Yenilgi",
  restartBtn: "↺ Yeniden Başla",
  victoryBadge: "ZAFer",
  defeatBadge: "YENILGI",
  survivedTurns: "tur hayatta kaldı",
  beginAnew: "Yeniden Başla",
  stats: {
    population: "Nüfus",
    economy: "Ekonomi",
    technology: "Teknoloji",
    military: "Askeri",
    happiness: "Mutluluk",
  },
  winConditions: [
    { key: "technology", endingKey: "technology_win", title: "Uzay Çağı Medeniyeti", desc: "" },
    { key: "economy",    endingKey: "economy_win",    title: "Ekonomik Süper Güç",   desc: "" },
    { key: "happiness",  endingKey: "happiness_win",  title: "Ütopya Sağlandı",      desc: "" },
    { key: "military",   endingKey: "military_win",   title: "Rakipsiz İmparatorluk",desc: "" },
  ],
  loseConditions: [
    { key: "population", endingKey: "population_lose", title: "Medeniyet Çöküşü",  desc: "" },
    { key: "happiness",  endingKey: "happiness_lose",  title: "Büyük İsyan",        desc: "" },
    { key: "economy",    endingKey: "economy_lose",    title: "Ekonomik Çöküş",     desc: "" },
    { key: "military",   endingKey: "military_lose",   title: "Fethedildi",          desc: "" },
  ],
};
