// ─────────────────────────────────────────
//  INVESTMENT EVENTS (Türkçe)
// ─────────────────────────────────────────

const INVESTMENT_EVENTS_TR = [

  // ══════════════ ASKERİ KALKANLAR ══════════════

  {
    id: "inv_m01", category: "yatırım",
    text: "Gözden düşmüş bir general, bütçe dışı, kayıt dışı bir gizli yardımcı kuvvet eğitmeyi teklif ediyor. Resmi askeri harcama yok, resmi iz yok.",
    choices: [
      {
        text: "Gölge kuvveti finanse et",
        effect: { economy: -8 },
        flavor: "Vadilerde eğitiyorlar. Kimse soru sormuyor.",
        investment: { type: "shield", stat: "military", amount: 20, label: "🗡 Gölge Kuvvet" }
      },
      { text: "Reddet — çok riskli", effect: { happiness: 3 }, flavor: "Bazı şeyler gayri resmi kalmalı." },
      { text: "Konseye bildir", effect: { military: 4, happiness: 3 }, flavor: "Sadakat ispatlandı." }
    ]
  },
  {
    id: "inv_m02", category: "yatırım",
    text: "Mimarlar şehrin altına yeraltı tünelleri ve gizli tahkimatlar inşa etmeyi öneriyor. İnşaatı pahalı ama tamamlandıktan sonra yıkılmaz.",
    choices: [
      {
        text: "İnşaata hemen başla",
        effect: { economy: -11, population: -5 },
        flavor: "Şehrin altında taş dişler büyüyor.",
        investment: { type: "shield", stat: "military", amount: 25, label: "🏰 Yeraltı Kalesi" }
      },
      { text: "Sadece bir bölümü inşa et", effect: { economy: -5 }, flavor: "Yarım kale yoktan iyidir.", investment: { type: "shield", stat: "military", amount: 12, label: "🏰 Kısmi Kale" } },
      { text: "Reddet — bütçe kaldırmaz", effect: { happiness: 3 }, flavor: "Şehir kendini yüzeyde savunacak." }
    ]
  },
  {
    id: "inv_m03", category: "yatırım",
    text: "Bir silah tüccarı belirsiz koşullarda edindiği anlaşılan bir silah deposunu piyasa değerinin çok altında satmayı teklif ediyor.",
    choices: [
      {
        text: "Tüm depoyu satın al",
        effect: { economy: -6 },
        flavor: "Nereden geldiğini sormuyorsun.",
        investment: { type: "shield", stat: "military", amount: 18, label: "⚔️ Gizli Cephanelik" }
      },
      {
        text: "Yarısını satın al",
        effect: { economy: -3 },
        flavor: "Yeterince önemli.",
        investment: { type: "shield", stat: "military", amount: 9, label: "⚔️ Küçük Depo" }
      },
      { text: "Geri çevir", effect: { happiness: 2 }, flavor: "Şüpheli mallar şüpheli sorunlar getirir." }
    ]
  },

  // ══════════════ EKONOMİ KALKANLAR ══════════════

  {
    id: "inv_e01", category: "yatırım",
    text: "Güvenilir bir hazinedar, yalnızca senin ve birkaç sadık yetkilinin bileceği gizli bir acil rezerv oluşturmayı teklif ediyor.",
    choices: [
      {
        text: "Gizli rezervi onayla",
        effect: { economy: -10 },
        flavor: "Kasa mühürlendi. Anahtarı yalnızca sende.",
        investment: { type: "shield", stat: "economy", amount: 22, label: "💰 Gizli Hazine" }
      },
      { text: "Bunun yerine resmi rezerv oluştur", effect: { economy: -6, happiness: 3 }, flavor: "Şeffaf ve güvenilir." },
      { text: "Her zamanki gibi harcamaya devam", effect: { happiness: 3 }, flavor: "İyi günler sürecek." }
    ]
  },
  {
    id: "inv_e02", category: "yatırım",
    text: "Limanlarda faaliyet gösteren kaçakçılar bir anlaşma öneriyor: ambargolarda ticareti canlı tutuyorlar, sen pay alıyorsun ve soru sormuyorsun.",
    choices: [
      {
        text: "Düzenlemeyi kabul et",
        effect: { economy: 3, happiness: -5 },
        flavor: "Para karanlıkta hareket ediyor. Vicdan da.",
        investment: { type: "shield", stat: "economy", amount: 20, label: "🚢 Kaçakçı Ağı" }
      },
      { text: "Vergilendir ama resmileştirme", effect: { economy: 5 }, flavor: "Sorumsuz gelir." },
      { text: "Kapat", effect: { military: 3, happiness: 3 }, flavor: "Burada kanun bir anlam ifade ediyor." }
    ]
  },
  {
    id: "inv_e03", category: "yatırım",
    text: "Yabancı bir ticaret loncası on yıllık ticaret haklarını şimdiden satın almak istiyor — karşılığında anında ödeme.",
    choices: [
      {
        text: "Peşin ödemeyi kabul et",
        effect: { economy: 12, technology: -5 },
        flavor: "Bugün altın, yarın kısıtlama.",
        investment: { type: "shield", stat: "economy", amount: -15, label: "📜 Devredilen Ticaret Hakları", turnsLater: 8 }
      },
      { text: "Daha kısa vadeli müzakere et", effect: { economy: 6 }, flavor: "Beş yıl, on değil." },
      { text: "Reddet — ticaret hakları satılık değil", effect: { technology: 4 }, flavor: "Bazı avantajlar fiyatlandırılamaz." }
    ]
  },

  // ══════════════ MUTLULUK KALKANLAR ══════════════

  {
    id: "inv_h01", category: "yatırım",
    text: "Anonim hayırseverlerden oluşan bir ağ, halk festivallerini ve mahalle şenliklerini finanse etmeyi teklif ediyor — hiçbir koşul yok, iddia ediyorlar.",
    choices: [
      {
        text: "Desteklerini kabul et",
        effect: { economy: -5, happiness: 4 },
        flavor: "Şehir gülümsüyor. Sen neden merak ediyorsun.",
        investment: { type: "shield", stat: "happiness", amount: 20, label: "🎊 Gölge Hayırseverler" }
      },
      { text: "Kendin finanse et", effect: { economy: -8, happiness: 6 }, flavor: "Kendi paranla cömertlik." },
      { text: "Önce hayırseverleri araştır", effect: { technology: 4 }, flavor: "Bedava hediyelerin gizli fiyatları vardır." }
    ]
  },
  {
    id: "inv_h02", category: "yatırım",
    text: "Karizmatik bir sokak şairi senin hükümdarlığın hakkında etkileyici bir destan yazdı — övgü dolu, harekete geçirici ve hızla yayılıyor. Hamilik talep ediyor.",
    choices: [
      {
        text: "Cömertçe finanse et",
        effect: { economy: -4 },
        flavor: "İstikraretin hizmetinde sanat.",
        investment: { type: "shield", stat: "happiness", amount: 15, label: "🎭 Saray Şairi" }
      },
      { text: "Küçük bir maaş ver", effect: { economy: -2, happiness: 3 }, flavor: "Onu şarkı söylemeye devam ettirmeye yeter." },
      { text: "Bağımsız çalışmaya bırak", effect: { happiness: 2 }, flavor: "Bazı sanatlar desteksiz daha iyi." }
    ]
  },

  // ══════════════ NÜFUS KALKANLAR ══════════════

  {
    id: "inv_p01", category: "yatırım",
    text: "Mühendisler şehrin altına binlerce kişiyi saldırı veya felaket anında koruyabilecek derin sığınaklardan oluşan bir ağ tasarladı.",
    choices: [
      {
        text: "Sığınak ağını inşa et",
        effect: { economy: -12, technology: 3 },
        flavor: "Şehrin kökleri derinleşiyor.",
        investment: { type: "shield", stat: "population", amount: 22, label: "🏚 Acil Sığınaklar" }
      },
      { text: "Sadece iki sığınak inşa et", effect: { economy: -6 }, flavor: "Kısmi koruma kısmi maliyet.", investment: { type: "shield", stat: "population", amount: 11, label: "🏚 İki Sığınak" } },
      { text: "Bunun yerine hastanelere yatırım yap", effect: { population: 4, happiness: 3 }, flavor: "Önleme kurtarmadan iyidir." }
    ]
  },

  // ══════════════ PASİF BONUSLAR ══════════════

  {
    id: "inv_pas01", category: "yatırım",
    text: "Bir akademisyen konsorsiyumu kalıcı bir araştırma enstitüsü kurmak için fon talep ediyor. Sonuçların yıllar alacağını uyarıyorlar — ama bilgi her hükümdardan uzun yaşar.",
    choices: [
      {
        text: "Tamamen finanse et",
        effect: { economy: -10 },
        flavor: "Görmeyeceğin bir hasat için ekilmiş tohumlar.",
        investment: { type: "passive", stat: "technology", amount: 18, turnsLater: 8, label: "🔬 Araştırma Enstitüsü" }
      },
      {
        text: "Kısmi finansman",
        effect: { economy: -5 },
        flavor: "Küçük tohumlar. Yine de tohumlar.",
        investment: { type: "passive", stat: "technology", amount: 9, turnsLater: 10, label: "🔬 Mütevazı Enstitü" }
      },
      { text: "Reddet — sonuçlar çok belirsiz", effect: { happiness: 2 }, flavor: "Görünür getiriyi tercih ediyorsun." }
    ]
  },
  {
    id: "inv_pas02", category: "yatırım",
    text: "Doğu mahallelerindeki çiftçiler iddialı bir sulama şebekesi inşa etmek için izin istiyor. Yıllar sürecek ama bölgenin üretimini dönüştürebilir.",
    choices: [
      {
        text: "Onayla ve sübvanse et",
        effect: { economy: -8, population: -3 },
        flavor: "Kanallar kazıldı. Su bekliyor.",
        investment: { type: "passive", stat: "economy", amount: 20, turnsLater: 7, label: "💧 Sulama Şebekesi" }
      },
      { text: "Onayla ama sübvansiyon yok", effect: { economy: -2 }, flavor: "Kendileri halledecek.", investment: { type: "passive", stat: "economy", amount: 10, turnsLater: 10, label: "💧 Öz Fonlu Kanallar" } },
      { text: "Reddet — öncelik değil", effect: { happiness: -3 }, flavor: "Çiftçiler hatırlıyor." }
    ]
  },
  {
    id: "inv_pas03", category: "yatırım",
    text: "Bir askeri reformcu yeni bir eğitim doktrini öneriyor — uygulanması yıllar alacak ama bambaşka kalitede askerler yetiştirecek.",
    choices: [
      {
        text: "Yeni doktrini benimse",
        effect: { military: -5, economy: -5 },
        flavor: "Şimdi daha zayıf. Sonra daha güçlü.",
        investment: { type: "passive", stat: "military", amount: 22, turnsLater: 8, label: "⚔️ Yeni Doktrin" }
      },
      { text: "Bir alayda dene", effect: { military: -2 }, flavor: "Küçük deney, ölçülü risk.", investment: { type: "passive", stat: "military", amount: 10, turnsLater: 10, label: "⚔️ Doktrin Pilotu" } },
      { text: "Mevcut sistemi koru", effect: { military: 3 }, flavor: "Çalışıyorsa dokunma." }
    ]
  },
  {
    id: "inv_pas04", category: "yatırım",
    text: "Bir mimar büyük kamusal yapılar öneriyor — meydanlar, çeşmeler, pazarlar — önümüzdeki on yılda şehrin ruhunu yeniden şekillendirecek.",
    choices: [
      {
        text: "Tam projeyi sipariş et",
        effect: { economy: -12 },
        flavor: "Taş yavaş yükseliyor. Gurur onunla birlikte.",
        investment: { type: "passive", stat: "happiness", amount: 20, turnsLater: 8, label: "🏛 Büyük Kamusal Yapılar" }
      },
      { text: "Şimdilik tek bir meydan", effect: { economy: -4, happiness: 4 }, flavor: "Yorgun bir şehirde güzel bir şey." },
      { text: "Önce pratik altyapı", effect: { economy: 4 }, flavor: "Çeşmelerden önce yollar." }
    ]
  },

  // ══════════════ KUMAR YATIRIMLARI ══════════════

  {
    id: "inv_gam01", category: "yatırım",
    text: "Bir istihbarat şefi her komşu güçte derin kapaklı ajanlar yerleştirmeyi teklif ediyor. Peşin maliyet büyük. Gelecekteki istihbarat, paha biçilemez olabilir.",
    choices: [
      {
        text: "Tüm ağı finanse et",
        effect: { economy: -14, military: -5 },
        flavor: "Her sarayda göz var. Hiçbiri sana bakıyor.",
        investment: { type: "passive", stat: "technology", amount: 28, turnsLater: 6, label: "🕵 Ajan Ağı" }
      },
      { text: "Sadece en yakın üçü", effect: { economy: -7 }, flavor: "Önce yerel istihbarat.", investment: { type: "passive", stat: "technology", amount: 12, turnsLater: 6, label: "🕵 Kısmi Ağ" } },
      { text: "Reddet — casusluk iki tarafı keser", effect: { happiness: 3 }, flavor: "Bilmediğin şey seni rahatsız etmez." }
    ]
  },
  {
    id: "inv_gam02", category: "yatırım",
    text: "Bir tüccar maceracı dokunulmamış ticaret barındırdığı söylenen uzak bir ülkeye sefer öneriyor. Gemilerin yarısı dönmeyebilir, itiraf ediyor. Öbür yarısı hayal edilemez zenginlikle dönebilir.",
    choices: [
      {
        text: "Tam seferi finanse et",
        effect: { economy: -12, population: -5 },
        flavor: "Gemiler şafakta açılıyor. Kaybolana kadar izliyorsun.",
        investment: { type: "passive", stat: "economy", amount: 30, turnsLater: 9, label: "⛵ Büyük Sefer" }
      },
      { text: "Daha küçük keşif misyonu", effect: { economy: -5 }, flavor: "Taahhütten önce suları test et.", investment: { type: "passive", stat: "economy", amount: 14, turnsLater: 9, label: "⛵ Keşif Gemileri" } },
      { text: "Riski özel yatırımcılara bırak", effect: { economy: 3 }, flavor: "Zafer kumarı değmez." }
    ]
  },
  {
    id: "inv_gam03", category: "yatırım",
    text: "Bir simyacı tüm şehir için içme suyunu arıtmanın bir yolunu bulduğunu iddia ediyor. Yöntem büyük ölçekte test edilmemiş. Halk sağlığını dönüştürebilir ya da eleştiri altında çöküp gidebilir.",
    choices: [
      {
        text: "Şehir genelinde zorunlu kıl",
        effect: { economy: -10, technology: -4 },
        flavor: "Borular döşendi. Su akıyor. Şimdilik.",
        investment: { type: "passive", stat: "population", amount: 24, turnsLater: 7, label: "🧪 Su Arıtma" }
      },
      { text: "Bir mahallede pilot uygulama", effect: { economy: -4, technology: 2 }, flavor: "Bir mahalle hayatta kalırsa şehir de kalır.", investment: { type: "passive", stat: "population", amount: 12, turnsLater: 7, label: "🧪 Su Denemesi" } },
      { text: "Önce bağımsız inceleme yaptır", effect: { technology: 5 }, flavor: "Önce bilim. Sonra borular." }
    ]
  },

];
