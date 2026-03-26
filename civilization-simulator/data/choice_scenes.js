// ─────────────────────────────────────────
//  CHOICE MINI-SCENES
//  Keyed by: "eventId_choiceIndex"
//  Each scene: array of short narrative lines
//  shown after choice, before next event.
//  EN + TR versions.
// ─────────────────────────────────────────

const CHOICE_SCENES = {

  // ── RISKY EVENTS ──

  // Assassination rumor — dismiss
  "risk001_2": {
    en: ["The court laughs it off.", "You sleep well that night.", "Three turns later, you may not."],
    tr: ["Saray gülerek geçiyor.", "O gece rahat uyuyorsun.", "Üç tur sonra uyuyamayabilirsin."]
  },
  // Assassination rumor — investigate
  "risk001_0": {
    en: ["Guards fan out through the city.", "On the third night, a man is taken from a tavern near the docks.", "He talks before morning."],
    tr: ["Muhafızlar şehre yayılıyor.", "Üçüncü gece, rıhtım yakınındaki bir meyhaneden adam alınıyor.", "Sabaha kadar konuşuyor."]
  },

  // Plague — ignore
  "risk002_2": {
    en: ["The physician's report is filed away.", "In the eastern district, a child coughs.", "Then her mother.", "Then the family next door."],
    tr: ["Hekimin raporu dosyalanıyor.", "Doğu mahallesinde bir çocuk öksürüyor.", "Sonra annesi.", "Sonra yan komşu ailesi."]
  },

  // Border — ignore
  "risk003_2": {
    en: ["The dispatch from the border commander sits unopened on your desk.", "Three days later, you see smoke on the eastern horizon.", "It is not a signal fire."],
    tr: ["Sınır komutanının mesajı masanda açılmadan duruyor.", "Üç gün sonra, doğu ufkunda duman görüyorsun.", "Bu bir işaret ateşi değil."]
  },

  // Suppressed audit — hide corruption
  "risk004_2": {
    en: ["The auditor is reassigned to a distant province.", "The report is burned.", "The ministers relax.", "The theft continues — larger now, because it can."],
    tr: ["Denetçi uzak bir eyalete atanıyor.", "Rapor yakılıyor.", "Bakanlar rahat bir nefes alıyor.", "Hırsızlık devam ediyor — artık daha büyük, çünkü artık yapılabilir."]
  },

  // Harvest — ignore warning
  "risk005_2": {
    en: ["Summer stretches on, hot and dry.", "The grain advisors look at each other in the meetings but say nothing.", "The harvest comes in thin.", "Then thinner.", "Then nothing."],
    tr: ["Yaz sıcak ve kuru geçiyor.", "Tahıl danışmanları toplantılarda birbirlerine bakıyor ama bir şey söylemiyor.", "Hasat az geliyor.", "Sonra daha az.", "Sonra hiç."]
  },

  // Big loan — sign immediately
  "risk006_2": {
    en: ["The ink dries.", "The gold arrives in carts the next morning.", "You feel invincible.", "In a drawer somewhere, a clause waits patiently."],
    tr: ["Mürekkep kuruyor.", "Altın ertesi sabah arabalarla geliyor.", "Kendini yenilmez hissediyorsun.", "Bir çekmecenin içinde bir madde sabırla bekliyor."]
  },

  // ── CONSEQUENCE EVENTS ──

  // Assassination consequence — survives
  "con_assassin_ignored_0": {
    en: ["The court is shaken.", "Trust, once cracked, does not mend.", "The advisor's empty chair remains at the table for weeks.", "No one moves it."],
    tr: ["Saray sarsılıyor.", "Çatlamış güven onarılmaz.", "Danışmanın boş koltuğu haftalarca masada kalıyor.", "Kimse onu kaldırmıyor."]
  },

  // Plague spreads
  "con_plague_spread_0": {
    en: ["The quarantine line holds — barely.", "At night you can see the bonfires they use to burn the bodies.", "The smoke drifts over the palace.", "It smells like failure."],
    tr: ["Karantina hattı tutuyor — zar zor.", "Geceleri cesetleri yakmak için yaktıkları ateşleri görebiliyorsun.", "Duman sarayın üzerinden geçiyor.", "Başarısızlık gibi kokuyor."]
  },

  // Border collapses
  "con_border_collapse_0": {
    en: ["The village of Harstone is gone.", "By the time the army arrives, there is nothing to save.", "Only ash and the tracks of horses heading back east."],
    tr: ["Harstone köyü yok oldu.", "Ordu ulaştığında kurtarılacak bir şey yok.", "Sadece kül ve doğuya dönen at izleri."]
  },

  // Corruption exposed
  "con_corruption_crisis_0": {
    en: ["Three ministers are tried in the public square.", "The crowd is quiet — not satisfied, just exhausted.", "The fourth minister, the one who started it all, was already on a ship two days ago."],
    tr: ["Üç bakan halk meydanında yargılanıyor.", "Kalabalık sessiz — memnun değil, sadece yorgun.", "Her şeyi başlatan dördüncü bakan, iki gün önce bir gemideydi zaten."]
  },

  // Famine hits
  "con_famine_0": {
    en: ["The bread lines stretch around the block.", "Children come with empty pots.", "You order the kitchens of the palace opened.", "It is not enough.", "It is never enough."],
    tr: ["Ekmek kuyruğu bloğun etrafını dolanıyor.", "Çocuklar boş tencerelerle geliyor.", "Sarayın mutfaklarını açılmasını emrediyorsun.", "Yetmiyor.", "Hiçbir zaman yetmiyor."]
  },

  // Debt called
  "con_debt_called_0": {
    en: ["The banker's representative sits across from you.", "He does not shout. He does not threaten.", "He simply reads the clause.", "Clause seventeen. Sub-paragraph four.", "You had not read clause seventeen."],
    tr: ["Bankacının temsilcisi karşında oturuyor.", "Bağırmıyor. Tehdit etmiyor.", "Sadece maddeyi okuyor.", "On yedinci madde. Dördüncü alt paragraf.", "On yedinci maddeyi okumamıştın."]
  },

  // ── DISASTER EVENTS ──

  // Fire — rebuild
  "dis001_0": {
    en: ["The stonemasons work through the night.", "By the third week the new walls are rising.", "The merchants return — cautiously, then eagerly.", "Fire forgets. Commerce does not."],
    tr: ["Taş ustaları gece boyunca çalışıyor.", "Üçüncü haftada yeni duvarlar yükseliyor.", "Tüccarlar geri dönüyor — önce temkinli, sonra istekle.", "Ateş unutur. Ticaret unutmaz."]
  },
  // Fire — abandon
  "dis001_2": {
    en: ["The ash settles.", "What was the merchant quarter is now just a gap in the city — a missing tooth.", "People walk around it without looking.", "No one talks about rebuilding anymore."],
    tr: ["Kül çöküyor.", "Çarşı mahallesinin olduğu yer artık şehirde bir boşluk — eksik bir diş.", "İnsanlar ona bakmadan etrafından dolaşıyor.", "Kimse artık yeniden inşaattan söz etmiyor."]
  },

  // Earthquake — do nothing
  "dis005_2": {
    en: ["The fountain in the main square runs dry.", "By the second week, people are drawing water from the river with buckets.", "By the third, they are fighting over the buckets."],
    tr: ["Ana meydandaki çeşme kuruyor.", "İkinci haftada insanlar kovalarla nehirden su çekiyor.", "Üçüncüde kovalar için kavga ediyorlar."]
  },

  // General defects
  "dis015_1": {
    en: ["The general's maps, his battle plans, his thirty years of strategic knowledge.", "All of it, now on the other side of the border.", "Your new officers try to look confident.", "They do not look confident."],
    tr: ["Generalin haritaları, savaş planları, otuz yıllık stratejik bilgisi.", "Hepsi artık sınırın diğer tarafında.", "Yeni subayların kendinden emin görünmeye çalışıyor.", "Kendinden emin görünmüyorlar."]
  },

  // ── NORMAL EVENTS — most dramatic choices ──

  // Plague — do nothing
  "s002_2": {
    en: ["By the end of the week, the eastern district is silent.", "The physicians stop counting.", "There are not enough healthy people left to bury the sick."],
    tr: ["Hafta sonunda doğu mahallesi sessiz.", "Hekimler saymayı bırakıyor.", "Hastaları gömmek için yeterince sağlıklı insan kalmadı."]
  },

  // Suppress philosopher
  "s004_2": {
    en: ["The philosopher leaves with only a satchel.", "His books remain, however — copied by students in the night.", "You cannot exile an idea. You can only make it more interesting."],
    tr: ["Filozof yalnızca bir çantayla ayrılıyor.", "Kitapları kalıyor — öğrenciler tarafından geceleri kopyalanmış.", "Bir fikri sürgüne gönderemezsin. Sadece daha ilginç hale getirebilirsin."]
  },

  // Border attack — approve
  "m003_0": {
    en: ["The army moves at dawn.", "By midday the city is taken.", "The general sends a single dispatch: 'Done.'", "You read it twice, unsure how to feel."],
    tr: ["Ordu şafakta hareket ediyor.", "Öğleye kadar şehir alındı.", "General tek bir mesaj gönderiyor: 'Bitti.'", "İki kere okuyorsun, nasıl hissedeceğini bilemeden."]
  },

  // Spy — double agent
  "m006_1": {
    en: ["The spy is given false orders.", "Three weeks later, the enemy mobilizes toward a valley with no strategic value.", "You watch from the ramparts and almost feel sorry for them.", "Almost."],
    tr: ["Casusa sahte emirler veriliyor.", "Üç hafta sonra düşman, stratejik değeri olmayan bir vadiye doğru harekete geçiyor.", "Surlarda izlerken neredeyse üzülüyorsun onlara.", "Neredeyse."]
  },

  // Tax luxury goods
  "p005_0": {
    en: ["The noble families send formal complaints.", "You read them over breakfast.", "The treasury master, reading the same stack, smiles.", "For once, someone is smiling at the treasury reports."],
    tr: ["Asil aileler resmi şikayetler gönderiyor.", "Onları kahvaltıda okuyorsun.", "Hazine başkanı, aynı yığını okurken gülümsüyor.", "İlk kez biri hazine raporlarında gülümsüyor."]
  },

  // Religious persecution
  "r002_0": {
    en: ["The heretics are scattered, not destroyed.", "They meet in cellars now, in forests, in fishing boats.", "Ideas that must hide tend to grow roots.", "You have planted something you cannot see."],
    tr: ["Sapkınlar dağıtıldı, yok edilmedi.", "Artık bodrumlarda, ormanlarda, balıkçı teknelerinde toplanıyorlar.", "Saklanmak zorunda kalan fikirler kök salmaya meyillidir.", "Göremediğin bir şey ektiniz."]
  },

  // Win ending preview — technology
  "x001_0": {
    en: ["The engineers work through every season now.", "The blueprints cover entire walls.", "Children born this year will read about today in their history lessons.", "You are becoming the lesson."],
    tr: ["Mühendisler artık her mevsim çalışıyor.", "Planlar tüm duvarları kaplıyor.", "Bu yıl doğan çocuklar bugünü tarih derslerinde okuyacak.", "Sen ders olmaya başlıyorsun."]
  },
};
