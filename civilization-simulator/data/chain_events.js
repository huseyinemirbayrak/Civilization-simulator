// ─────────────────────────────────────────────────────────────
//  CHAIN EVENTS
//  These events only appear if specific gameFlags are set.
//  A gameFlag is recorded when a choice has a `flag: "key"` field.
//  The engine checks `chain.requires` before offering these events.
//  Each chain event fires at most once.
// ─────────────────────────────────────────────────────────────

const CHAIN_EVENTS = [

  // ── MILITARY CHAINS ──

  {
    id: "chain_mil_blowback",
    category: "consequence",
    requires: { flag: "preemptive_strike" },
    minTurn: 4,
    text: "The nation you struck preemptively has recovered — and returned. They didn't forget your first move. Their attack is well-coordinated and their allies have joined them.",
    choices: [
      { text: "Fight on all fronts", effect: { military: -12, population: -5, economy: -5 }, flavor: "The war you started is not the war you planned." },
      { text: "Negotiate from a weakened position", effect: { military: -6, economy: -8, happiness: 3 }, flavor: "Peace costs more when you need it." },
      { text: "Conscript the population", effect: { military: 8, happiness: -12, population: -3 }, flavor: "Every able body, every consequence." },
      { text: "Cede border territories for peace", effect: { military: -4, economy: -6, happiness: -5 }, flavor: "What you took, then gave back — at a worse price." }
    ]
  },

  {
    id: "chain_amnesty_tested",
    category: "consequence",
    requires: { flag: "granted_amnesty" },
    minTurn: 5,
    text: "Three years ago you granted amnesty to enemy soldiers. One of them now leads a regional uprising — using the combat skills your mercy preserved. Your generals are furious.",
    choices: [
      { text: "Suppress the uprising with full force", effect: { military: -5, happiness: -5 }, flavor: "Mercy exploited. The lesson will not be forgotten." },
      { text: "Negotiate — find out what they actually want", effect: { happiness: 5, military: -3 }, flavor: "The uprising has a grievance. Find it." },
      { text: "Capture the leader, offer clemency to followers", effect: { military: -3, happiness: 3, technology: 3 }, flavor: "Separate the symbol from the cause." },
      { text: "Acknowledge the mistake — recommit to amnesty anyway", effect: { happiness: 6, military: -8 }, flavor: "Principles are tested by the cases that argue against them." }
    ]
  },

  {
    id: "chain_veteran_hero",
    category: "opportunity",
    requires: { flag: "veteran_programs" },
    minTurn: 6,
    text: "The veterans you supported have formed a civic league. They are organized, disciplined, and loyal. They are also proposing to run candidates for regional council — and they will win.",
    choices: [
      { text: "Support their candidates fully", effect: { military: 6, happiness: 6, economy: -3 }, flavor: "Gratitude crystallizes into governance." },
      { text: "Endorse them cautiously — watch for overreach", effect: { military: 4, happiness: 4 }, flavor: "Gratitude acknowledged. Power monitored." },
      { text: "Redirect them to infrastructure work instead", effect: { economy: 6, military: 3, happiness: 3 }, flavor: "Channel the energy, not the ambition." },
      { text: "Discourage political involvement", effect: { military: -5, happiness: -6 }, flavor: "The ones who were loyal discover a limit to that loyalty." }
    ]
  },

  // ── ECONOMIC CHAINS ──

  {
    id: "chain_speculation_rebound",
    category: "consequence",
    requires: { flag: "expelled_speculators" },
    minTurn: 4,
    text: "The foreign merchants you expelled have convinced three neighboring trade leagues to impose tariffs on your goods. Your treasury feels it. Your market is quieter than it has ever been.",
    choices: [
      { text: "Negotiate re-entry with new regulations", effect: { economy: -4, technology: 4 }, flavor: "Regulation as the compromise." },
      { text: "Develop internal trade — become self-sufficient", effect: { economy: -8, technology: 6, population: 3 }, flavor: "The long road." },
      { text: "Subsidize exports to undercut their tariffs", effect: { economy: -6, happiness: -3 }, flavor: "A trade war begun." },
      { text: "Do nothing — they need your goods more than you need them", effect: { economy: -3 }, flavor: "A bet on your own leverage." }
    ]
  },

  {
    id: "chain_mine_reckoning",
    category: "consequence",
    requires: { flag: "sold_mining_rights" },
    minTurn: 7,
    text: "The foreign company that bought your mountain mining rights has built a city-sized operation. They answer to no local law, pay no local taxes, and their workers come from abroad. The mountains are no longer yours in any meaningful sense.",
    choices: [
      { text: "Nationalize — buy back the rights by force of law", effect: { economy: -10, military: 5, technology: 3 }, flavor: "Late sovereignty is still sovereignty." },
      { text: "Renegotiate — demand local labor and tax revenue", effect: { economy: 5, military: -3 }, flavor: "A better deal. Still their deal." },
      { text: "Accept it — the income is real", effect: { economy: 8, happiness: -5, military: -3 }, flavor: "The price of the price you agreed to." },
      { text: "Stir public anger — use it as leverage", effect: { economy: 3, happiness: -5, military: 4 }, flavor: "The people as bargaining chip." }
    ]
  },

  {
    id: "chain_whistleblower_legacy",
    category: "opportunity",
    requires: { flag: "pardoned_whistleblower" },
    minTurn: 5,
    text: "The whistleblower you pardoned has become a symbol. Workers across three industries have come forward with new disclosures — underpayment, unsafe conditions, falsified records. The culture has changed. So has the workload.",
    choices: [
      { text: "Establish a formal disclosure office — embrace it", effect: { happiness: 8, economy: -6, technology: 5 }, flavor: "You opened a door. Walk through it." },
      { text: "Handle each case individually — no systemic change", effect: { happiness: 3, economy: -3 }, flavor: "Case by case, indefinitely." },
      { text: "Limit protected disclosures to certain sectors only", effect: { happiness: -3, economy: 3, technology: 3 }, flavor: "Partial protection, partial truth." },
      { text: "Quietly discourage further disclosures", effect: { happiness: -8, economy: 4 }, flavor: "You pardoned one. You suppressed the movement." }
    ]
  },

  // ── SOCIAL / MORAL CHAINS ──

  {
    id: "chain_refugee_generation",
    category: "opportunity",
    requires: { flag: "opened_borders" },
    minTurn: 8,
    text: "The refugees you welcomed a decade ago now have children who have only known your civilization. Those children are merchants, soldiers, scholars. One has just been elected to your highest council. Another has applied to join the army's officer corps.",
    choices: [
      { text: "Celebrate it publicly — this is what integration looks like", effect: { happiness: 10, military: 4, economy: 4 }, flavor: "The generation you didn't abandon." },
      { text: "Accept it quietly — no political statement", effect: { happiness: 5, military: 3, economy: 3 }, flavor: "Integration without the speech." },
      { text: "Accept the civilian, reject the officer — military is different", effect: { happiness: -5, military: 3 }, flavor: "A partial welcome is a partial message." },
      { text: "Both appointments cause concern — review the policy", effect: { happiness: -8, military: -3 }, flavor: "The welcome, reconsidered." }
    ]
  },

  {
    id: "chain_closed_borders_cost",
    category: "consequence",
    requires: { flag: "closed_borders" },
    minTurn: 6,
    text: "The nation whose refugees you turned away collapsed entirely. Their territory is now controlled by a warlord who has used the resulting chaos to build an army — one now positioned at your border. The refugees you refused are among his conscripts.",
    choices: [
      { text: "Mobilize defensively", effect: { military: -8, economy: -5 }, flavor: "The border you sealed now costs you to defend." },
      { text: "Open negotiations with the warlord", effect: { economy: -5, military: -3, happiness: -3 }, flavor: "Diplomacy with someone who remembers." },
      { text: "Offer belated asylum to defectors from his army", effect: { military: 5, happiness: 3, economy: -5 }, flavor: "A second offer. To some, it is enough." },
      { text: "Pre-emptive strike before he consolidates", effect: { military: -6, economy: -8, population: -4 }, flavor: "Another preemptive choice. Another bill." }
    ]
  },

  {
    id: "chain_pacifist_religion_war",
    category: "consequence",
    requires: { flag: "banned_pacifist_religion" },
    minTurn: 5,
    text: "The religion you banned has gone underground. Banned movements recruit more effectively than tolerated ones. The faith has spread to a third of your army. Soldiers are refusing orders that conflict with their beliefs. They do not rebel — they simply stop.",
    choices: [
      { text: "Lift the ban — negotiate with their leaders", effect: { military: -3, happiness: 8 }, flavor: "You banned it. They waited. Now you talk." },
      { text: "Purge believers from the military", effect: { military: -10, happiness: -8 }, flavor: "Half your army, gone. The other half, watching." },
      { text: "Create non-combat roles — accommodate the faith", effect: { military: -4, happiness: 5 }, flavor: "A military that can fight and a faith that won't." },
      { text: "Intensify suppression", effect: { military: -8, happiness: -12 }, flavor: "The harder the press, the deeper it goes." }
    ]
  },

  // ── PHILOSOPHY / GOVERNANCE CHAINS ──

  {
    id: "chain_judiciary_test",
    category: "opportunity",
    requires: { flag: "independent_judiciary" },
    minTurn: 6,
    text: "The independent judiciary you established has ruled against you for the first time — overturning your order to seize a merchant's assets during an economic crisis. The ruling is legally correct. It is also politically catastrophic.",
    choices: [
      { text: "Comply — the institution you created must stand", effect: { technology: 8, happiness: 5, economy: -5 }, flavor: "You built it. It ruled against you. That is the test." },
      { text: "Comply publicly, undermine through appointments", effect: { technology: 3, economy: -3 }, flavor: "The institution bends slowly." },
      { text: "Override — this ruling endangers the state", effect: { technology: -8, military: 4, happiness: -5 }, flavor: "The institution you created becomes the institution you dismantled." },
      { text: "Accept the ruling and reform the underlying law", effect: { technology: 6, happiness: 4, economy: -5 }, flavor: "Work with what you built." }
    ]
  },

  {
    id: "chain_propaganda_credibility",
    category: "consequence",
    requires: { flag: "suppressed_propaganda_truth" },
    minTurn: 6,
    text: "The truth about your propaganda campaign has leaked anyway — through foreign sources your borders couldn't contain. Your people are not angry that you ran the campaign. They are angry that you didn't tell them. Trust in state communications has collapsed.",
    choices: [
      { text: "Hold a public hearing — full transparency", effect: { technology: 5, happiness: 3, military: -3 }, flavor: "Late honesty is still honesty." },
      { text: "Acknowledge broadly, withhold specifics", effect: { happiness: -3, technology: 3 }, flavor: "Partial admission, partial trust." },
      { text: "Blame foreign sources — claim the leak is false", effect: { happiness: -10, technology: -5 }, flavor: "A second lie to cover the first." },
      { text: "Say nothing — wait for the news cycle to move", effect: { happiness: -8, economy: -3 }, flavor: "It does not move." }
    ]
  },

  {
    id: "chain_philosopher_movement",
    category: "opportunity",
    requires: { flag: "embraced_philosophy" },
    minTurn: 7,
    text: "The philosophical movement you endorsed has matured into a formal political theory — one that argues your own role should be constitutionally limited. Its most brilliant proponent is your former court philosopher. He is asking for a meeting.",
    choices: [
      { text: "Meet him — hear the proposal", effect: { technology: 5, happiness: 6, military: -4 }, flavor: "The movement you started has come home." },
      { text: "Endorse a limited version of the proposal", effect: { technology: 4, happiness: 4 }, flavor: "You shape what you cannot stop." },
      { text: "Ignore him — let the movement fragment on its own", effect: { happiness: -5, technology: 3 }, flavor: "Ideas ignored grow louder." },
      { text: "Distance yourself — you endorsed philosophy, not politics", effect: { happiness: -8, technology: -3 }, flavor: "The distinction your people no longer believe." }
    ]
  }

];

// ─── TURKISH TRANSLATIONS ───

const CHAIN_EVENTS_TR = [

  {
    id: "chain_mil_blowback",
    category: "sonuç",
    requires: { flag: "preemptive_strike" },
    minTurn: 4,
    text: "Önleyici saldırı düzenlediğin ulus toparlandı — ve geri döndü. İlk hamlenizi unutmadılar. Saldırıları iyi koordineli ve müttefikleri de katıldı.",
    choices: [
      { text: "Tüm cephelerde savaş", effect: { military: -12, population: -5, economy: -5 }, flavor: "Başlattığın savaş, planladığın savaş değil." },
      { text: "Zayıflamış konumdan müzakere et", effect: { military: -6, economy: -8, happiness: 3 }, flavor: "İhtiyaç duyduğunda barış daha pahalıya gelir." },
      { text: "Halkı askere al", effect: { military: 8, happiness: -12, population: -3 }, flavor: "Her beden, her sonuç." },
      { text: "Sınır topraklarını vererek barış sağla", effect: { military: -4, economy: -6, happiness: -5 }, flavor: "Aldığın, sonra daha kötü fiyatla geri verdin." }
    ]
  },

  {
    id: "chain_amnesty_tested",
    category: "sonuç",
    requires: { flag: "granted_amnesty" },
    minTurn: 5,
    text: "Üç yıl önce düşman askerlere af verdin. Biri şimdi bölgesel bir isyanı yönetiyor — merhametinin koruduğu savaş becerilerini kullanarak. Generallerın öfkeli.",
    choices: [
      { text: "İsyanı tam güçle bastır", effect: { military: -5, happiness: -5 }, flavor: "İstismar edilen merhamet. Ders unutulmayacak." },
      { text: "Müzakere et — gerçekte ne istediklerini bul", effect: { happiness: 5, military: -3 }, flavor: "İsyanın bir şikayeti var. Bul onu." },
      { text: "Lideri yakala, takipçilere af teklif et", effect: { military: -3, happiness: 3, technology: 3 }, flavor: "Sembolü sebepten ayır." },
      { text: "Hatayı kabul et — yine de af politikasına bağlı kal", effect: { happiness: 6, military: -8 }, flavor: "İlkeler, aleyhlerine olan davalarla sınanır." }
    ]
  },

  {
    id: "chain_veteran_hero",
    category: "fırsat",
    requires: { flag: "veteran_programs" },
    minTurn: 6,
    text: "Desteklediğin gaziler bir sivil birlik kurdu. Organize, disiplinli ve sadıklar. Aynı zamanda bölge meclisi için aday göstermeyi öneriyorlar — ve kazanacaklar.",
    choices: [
      { text: "Adaylarını tam olarak destekle", effect: { military: 6, happiness: 6, economy: -3 }, flavor: "Minnettarlık, yönetişime kristalleşiyor." },
      { text: "Temkinli onayla — aşırılık için gözetle", effect: { military: 4, happiness: 4 }, flavor: "Minnettarlık kabul edildi. Güç izleniyor." },
      { text: "Bunun yerine altyapı çalışmalarına yönlendir", effect: { economy: 6, military: 3, happiness: 3 }, flavor: "Enerjiyi yönlendir, hırsı değil." },
      { text: "Siyasi katılımı caydır", effect: { military: -5, happiness: -6 }, flavor: "Sadık olanlar, o sadakatin bir sınırı olduğunu keşfeder." }
    ]
  },

  {
    id: "chain_speculation_rebound",
    category: "sonuç",
    requires: { flag: "expelled_speculators" },
    minTurn: 4,
    text: "Sınır dışı ettiğin yabancı tüccarlar, üç komşu ticaret ligini mallarına tarife uygulamaya ikna etti. Hazinen bunu hissediyor. Piyasan hiç bu kadar sessiz olmamıştı.",
    choices: [
      { text: "Yeni düzenlemelerle yeniden girişi müzakere et", effect: { economy: -4, technology: 4 }, flavor: "Düzenleme, uzlaşma olarak." },
      { text: "İç ticareti geliştir — kendi kendine yeterli ol", effect: { economy: -8, technology: 6, population: 3 }, flavor: "Uzun yol." },
      { text: "Tarifelerini altını oymak için ihracatı sübvanse et", effect: { economy: -6, happiness: -3 }, flavor: "Başlayan bir ticaret savaşı." },
      { text: "Hiçbir şey yapma — senin mallarına onlardan daha çok ihtiyaçları var", effect: { economy: -3 }, flavor: "Kendi kaldıracına oynanan bir bahis." }
    ]
  },

  {
    id: "chain_mine_reckoning",
    category: "sonuç",
    requires: { flag: "sold_mining_rights" },
    minTurn: 7,
    text: "Dağ maden haklarını satın alan yabancı şirket şehir büyüklüğünde bir operasyon kurdu. Yerel yasaya tabi değiller, yerel vergi ödemiyorlar, işçileri yurtdışından geliyor. Dağlar artık hiçbir anlamlı şekilde senin değil.",
    choices: [
      { text: "Devletleştir — hakları yasa gücüyle geri al", effect: { economy: -10, military: 5, technology: 3 }, flavor: "Geç egemenlik yine de egemenlik." },
      { text: "Yeniden müzakere et — yerel işgücü ve vergi geliri talep et", effect: { economy: 5, military: -3 }, flavor: "Daha iyi anlaşma. Hâlâ onların anlaşması." },
      { text: "Kabul et — gelir gerçek", effect: { economy: 8, happiness: -5, military: -3 }, flavor: "Kabul ettiğin fiyatın bedeli." },
      { text: "Halk öfkesini kışkırt — bunu koz olarak kullan", effect: { economy: 3, happiness: -5, military: 4 }, flavor: "Pazarlık kozu olarak halk." }
    ]
  },

  {
    id: "chain_whistleblower_legacy",
    category: "fırsat",
    requires: { flag: "pardoned_whistleblower" },
    minTurn: 5,
    text: "Affettiğin muhbir bir sembol haline geldi. Üç sektördeki işçiler yeni ifşaatlarla ortaya çıktı — eksik ödeme, güvensiz koşullar, sahte kayıtlar. Kültür değişti. İş yükü de.",
    choices: [
      { text: "Resmi bir ihbar ofisi kur — benimse", effect: { happiness: 8, economy: -6, technology: 5 }, flavor: "Bir kapı açtın. İçinden geç." },
      { text: "Her vakayı ayrı ayrı ele al — sistemsel değişiklik yok", effect: { happiness: 3, economy: -3 }, flavor: "Vaka vaka, süresiz." },
      { text: "Korumalı ifşaatları belirli sektörlerle sınırla", effect: { happiness: -3, economy: 3, technology: 3 }, flavor: "Kısmi koruma, kısmi gerçek." },
      { text: "Sessizce daha fazla ifşaatı caydır", effect: { happiness: -8, economy: 4 }, flavor: "Birini affettin. Hareketi bastırdın." }
    ]
  },

  {
    id: "chain_refugee_generation",
    category: "fırsat",
    requires: { flag: "opened_borders" },
    minTurn: 8,
    text: "On yıl önce kabul ettiğin mültecilerin artık yalnızca senin medeniyetini bilen çocukları var. O çocuklar tüccar, asker, akademisyen. Biri az önce en yüksek konseye seçildi. Diğeri ordu subay kadrosuna başvurdu.",
    choices: [
      { text: "Kamuoyunda kutla — entegrasyon böyle görünür", effect: { happiness: 10, military: 4, economy: 4 }, flavor: "Terk etmediğin nesil." },
      { text: "Sessizce kabul et — siyasi açıklama yok", effect: { happiness: 5, military: 3, economy: 3 }, flavor: "Konuşmasız entegrasyon." },
      { text: "Sivili kabul et, subayı reddet — ordu farklı", effect: { happiness: -5, military: 3 }, flavor: "Kısmi bir karşılama, kısmi bir mesajdır." },
      { text: "Her iki atama da endişe yaratıyor — politikayı gözden geçir", effect: { happiness: -8, military: -3 }, flavor: "Yeniden değerlendirilen karşılama." }
    ]
  },

  {
    id: "chain_closed_borders_cost",
    category: "sonuç",
    requires: { flag: "closed_borders" },
    minTurn: 6,
    text: "Mültecilerini geri çevirdiğin ulus tamamen çöktü. Toprakları şimdi bir savaş ağasının kontrolünde — ordu sınırında konuşlanmış. Reddettiklerin arasındakiler askerlerinin arasında.",
    choices: [
      { text: "Savunma amaçlı seferber ol", effect: { military: -8, economy: -5 }, flavor: "Kapattığın sınırı şimdi savunmak için ödüyorsun." },
      { text: "Savaş ağasıyla müzakere aç", effect: { economy: -5, military: -3, happiness: -3 }, flavor: "Hatırlayanlarla diplomasi." },
      { text: "Ordusundan kaçanlara gecikmeli iltica teklif et", effect: { military: 5, happiness: 3, economy: -5 }, flavor: "İkinci bir teklif. Kimileri için yeterli." },
      { text: "Güçlenmeden önce önleyici saldırı", effect: { military: -6, economy: -8, population: -4 }, flavor: "Başka bir önleyici seçim. Başka bir fatura." }
    ]
  },

  {
    id: "chain_pacifist_religion_war",
    category: "sonuç",
    requires: { flag: "banned_pacifist_religion" },
    minTurn: 5,
    text: "Yasakladığın din yeraltına indi. Yasaklanan hareketler, hoşgörülenlerden daha etkili şekilde üye kazanır. İnanç ordunun üçte birine yayıldı. Askerler inançlarıyla çelişen emirleri reddediyor. İsyan etmiyorlar — sadece duruyorlar.",
    choices: [
      { text: "Yasağı kaldır — liderleriyle müzakere et", effect: { military: -3, happiness: 8 }, flavor: "Yasakladın. Beklediler. Şimdi konuşuyorsun." },
      { text: "İnananları ordudan tasfiye et", effect: { military: -10, happiness: -8 }, flavor: "Ordunun yarısı gitti. Diğer yarısı izliyor." },
      { text: "Savaş dışı roller oluştur — inancı karşıla", effect: { military: -4, happiness: 5 }, flavor: "Savaşabilen bir ordu ve savaşmayacak bir inanç." },
      { text: "Bastırmayı yoğunlaştır", effect: { military: -8, happiness: -12 }, flavor: "Ne kadar sert basarsan, o kadar derine gider." }
    ]
  },

  {
    id: "chain_judiciary_test",
    category: "fırsat",
    requires: { flag: "independent_judiciary" },
    minTurn: 6,
    text: "Kurduğun bağımsız yargı ilk kez sana karşı hükmetti — ekonomik kriz sırasında bir tüccarın varlıklarına el koyma emrini bozdu. Hüküm hukuken doğru. Siyasi olarak felaket.",
    choices: [
      { text: "Uy — kurduğun kurum ayakta durmalı", effect: { technology: 8, happiness: 5, economy: -5 }, flavor: "Onu inşa ettin. Aleyhine hükmetti. Bu, sınavdır." },
      { text: "Kamuoyunda uy, atamalar yoluyla altını oyu", effect: { technology: 3, economy: -3 }, flavor: "Kurum yavaşça bükülür." },
      { text: "Geç — bu hüküm devleti tehlikeye atıyor", effect: { technology: -8, military: 4, happiness: -5 }, flavor: "Kurduğun kurum, yıktığın kuruma dönüşür." },
      { text: "Hükmü kabul et ve temel yasayı reforma uğrat", effect: { technology: 6, happiness: 4, economy: -5 }, flavor: "Kurduğunla çalış." }
    ]
  },

  {
    id: "chain_propaganda_credibility",
    category: "sonuç",
    requires: { flag: "suppressed_propaganda_truth" },
    minTurn: 6,
    text: "Propaganda kampanyanın gerçeği yine de sızdı — sınırlarının tutamadığı yabancı kaynaklar aracılığıyla. Halk kampanyayı yürüttüğün için değil, söylemediğin için öfkeli. Devlet iletişimlerine olan güven çöktü.",
    choices: [
      { text: "Kamuoyu duruşması yap — tam şeffaflık", effect: { technology: 5, happiness: 3, military: -3 }, flavor: "Geç dürüstlük yine de dürüstlüktür." },
      { text: "Genel olarak kabul et, ayrıntıları sakla", effect: { happiness: -3, technology: 3 }, flavor: "Kısmi itiraf, kısmi güven." },
      { text: "Yabancı kaynakları suçla — sızıntının yanlış olduğunu iddia et", effect: { happiness: -10, technology: -5 }, flavor: "İlkini örtmek için ikinci bir yalan." },
      { text: "Hiçbir şey söyleme — haber döngüsünün geçmesini bekle", effect: { happiness: -8, economy: -3 }, flavor: "Geçmiyor." }
    ]
  },

  {
    id: "chain_philosopher_movement",
    category: "fırsat",
    requires: { flag: "embraced_philosophy" },
    minTurn: 7,
    text: "Onayladığın felsefi hareket, kendi rolünün anayasal olarak sınırlandırılması gerektiğini savunan resmi bir siyasi teoriye dönüştü. En parlak savunucusu eski saray filozofun. Görüşme talep ediyor.",
    choices: [
      { text: "Görüş — öneriyi dinle", effect: { technology: 5, happiness: 6, military: -4 }, flavor: "Başlattığın hareket eve döndü." },
      { text: "Önerinin sınırlı bir versiyonunu onayla", effect: { technology: 4, happiness: 4 }, flavor: "Durduramadığını şekillendir." },
      { text: "Yok say — hareket kendi kendine parçalanır", effect: { happiness: -5, technology: 3 }, flavor: "Yok sayılan fikirler daha yüksek sesle konuşur." },
      { text: "Kendin uzaklaştır — felsefeyi onayladın, siyaseti değil", effect: { happiness: -8, technology: -3 }, flavor: "Halkın artık inanmadığı ayrım." }
    ]
  }

];
