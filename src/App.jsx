import { useState, useEffect, useCallback, useMemo, useRef, createContext, useContext } from "react";

// ─── THEME ───────────────────────────────────────────────────────────────────
const LIGHT = {
  bg:"#F8FAFC", card:"#ffffff", border:"#F1F5F9", borderMid:"#E2E8F0",
  text:"#0F172A", textSub:"#64748B", textMuted:"#94A3B8", textFaint:"#CBD5E1",
  navBg:"#ffffff", navBorder:"#F1F5F9", navActive:"#0F172A", navInactive:"#94A3B8",
  navActiveBg:"#F1F5F9",
  inputBg:"#F8FAFC", inputBgFocus:"#EEF2FF",
  chipMissing:{bg:"#F1F5F9",border:"#CBD5E1",text:"#94A3B8"},
  chipHave:{bg:"#DCFCE7",border:"#22C55E",text:"#15803D"},
  chipSpare:{bg:"#FEF3C7",border:"#F59E0B",text:"#92400E"},
  statHaveBg:"#F0FDF4", statMissingBg:"#FEF2F2", statSpareBg:"#FFFBEB", statTotalBg:"#EEF2FF",
  progressBg:"#F1F5F9",
  btnPrimary:"#0F172A", btnPrimaryText:"#ffffff",
  btnGhostBorder:"#E2E8F0", btnGhostText:"#475569",
  tabBg:"#F1F5F9", tabActive:"#0F172A", tabActiveText:"#ffffff", tabInactiveText:"#64748B",
  toggleBg:"#F1F5F9", toggleActive:"#ffffff", toggleActiveText:"#0F172A", toggleInactiveText:"#94A3B8",
  shadow:"rgba(0,0,0,0.06)", shadowMid:"rgba(0,0,0,0.1)",
  scrollTrack:"#F1F5F9", scrollThumb:"#CBD5E1",
};
const DARK = {
  bg:"#0F172A", card:"#1E293B", border:"#334155", borderMid:"#475569",
  text:"#F1F5F9", textSub:"#94A3B8", textMuted:"#64748B", textFaint:"#475569",
  navBg:"#1E293B", navBorder:"#334155", navActive:"#F1F5F9", navInactive:"#64748B",
  navActiveBg:"#334155",
  inputBg:"#0F172A", inputBgFocus:"#1E3A5F",
  chipMissing:{bg:"#1E293B",border:"#334155",text:"#64748B"},
  chipHave:{bg:"#052e16",border:"#16a34a",text:"#4ade80"},
  chipSpare:{bg:"#422006",border:"#d97706",text:"#fbbf24"},
  statHaveBg:"#052e16", statMissingBg:"#2d0a0a", statSpareBg:"#422006", statTotalBg:"#1e1b4b",
  progressBg:"#334155",
  btnPrimary:"#6366F1", btnPrimaryText:"#ffffff",
  btnGhostBorder:"#334155", btnGhostText:"#94A3B8",
  tabBg:"#334155", tabActive:"#6366F1", tabActiveText:"#ffffff", tabInactiveText:"#64748B",
  toggleBg:"#334155", toggleActive:"#6366F1", toggleActiveText:"#ffffff", toggleInactiveText:"#64748B",
  shadow:"rgba(0,0,0,0.3)", shadowMid:"rgba(0,0,0,0.4)",
  scrollTrack:"#1E293B", scrollThumb:"#334155",
};

const ThemeCtx = createContext(LIGHT);
const useTheme = () => useContext(ThemeCtx);

// ─── i18n ────────────────────────────────────────────────────────────────────
const T = {
  tr: {
    tagline:"FIFA World Cup 2026",
    statTotal:"Toplam",statHave:"Elimde Var",statMissing:"Eksik",statSpare:"Fazlam",
    progress:"Tamamlanma",
    s0:"Eksik",s1:"Var",s2:"Fazla",
    hint:"Tek tık: Eksik → Var → Fazla",
    searchPlaceholder:"Takım ara…  BRA · Türkiye · Germany",
    fAll:"Tümü",fMissing:"Eksikler",fSpare:"Fazlalar",
    btnTrade:"Takas",btnShare:"Paylaş",btnBackup:"Yedekle",btnRestore:"Yükle",
    resetConfirm:"Tüm koleksiyonu sıfırla?",noResults:"Sonuç bulunamadı",
    shareTitle:"Koleksiyonu Paylaş",
    shareAll:"Tümü",shareMissing:"Eksiklerim",shareSpare:"Fazlalarım",
    copyLink:"Linki Kopyala",copied:"Kopyalandı!",
    tradeTitle:"Takas Analizi",tradeSub:"Karşı tarafın paylaşım linkini yapıştır",
    tradeBtn:"Analiz Et",tradeInvalid:"Geçersiz link.",
    tradeGive:"Ben verebilirim",tradeGet:"O verebilir",
    tradeGiveSub:n=>`Bende fazla, onda eksik — ${n} sticker`,
    tradeGetSub:n=>`Onda fazla, bende eksik — ${n} sticker`,
    tradeNone:"Eşleşme yok",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Yedek indirildi!",restoreSuccess:"Koleksiyon yüklendi!",restoreFail:"Dosya okunamadı.",
    quickSearch:"Hızlı Arama",quickSub:"Ülke kodu + numara yaz",quickHint:"Tıkla: Eksik → Var → Fazla",
    quickNotFound:"Sticker bulunamadı",quickPlaceholder:"BRA, TUR, MEX…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Hızlı Ara",quickAddTab:"Hızlı Ekle",
    quickSearchHint:"Sticker durumunu görüntüle — hiçbir şey eklenmez",
    quickAddHint:"Sticker tespit edilince ekle butonuna bas",
    quickReset:"Sıfırla",quickAddBtn:"Ekle",quickAddSpare:"Fazla Ekle",
    completeSection:"Tümünü tamamla",resetSection:"Bölümü sıfırla",
    dupTitle:"Fazlalarım",dupTotal:"toplam fazla sticker",dupNone:"Henüz fazla sticker yok",
    navAlbum:"Albüm",navDup:"Fazlalar",navSearch:"Hızlı İşlem",navSettings:"Ayarlar",
    settingsTitle:"Ayarlar",settingsLang:"Dil",settingsReset:"Koleksiyonu Sıfırla",
    settingsBackup:"Yedekle",settingsRestore:"Yükle",settingsAbout:"Hakkında",
    aboutDesc:"FIFA World Cup 2026 sticker koleksiyoncuları için geliştirilmiş ücretsiz bir takip uygulamasıdır. Eksiklerini gör, fazlalarını listele, arkadaşlarınla takas yap.",
    aboutDev:"Geliştirici",
    settingsFaq:"Sıkça Sorulan Sorular",
    darkModeOn:"☀️ Açık moda geç",darkModeOff:"🌙 Koyu moda geç",
    faq:[
      {q:"Sticker nasıl işaretlerim?",a:"Albüm sayfasında sticker kutucuğuna bir kez tıkla: gri = Eksik, yeşil = Var, sarı = Fazla. Tekrar tıklarsan döngü başa döner."},
      {q:"Takım kartına tıklayınca ne oluyor?",a:"Chip'lerin olmadığı karta tıklayınca albüm sayfası popup'ı açılır. Fiziksel albümün gerçek düzeninde tüm stickerleri görürsün. Her kartın altında − N + sayacıyla adedi de ayarlayabilirsin."},
      {q:"Hızlı İşlem sekmesi ne işe yarıyor?",a:"Hızlı Ara: Takım kodu + numara girerek sticker durumunu görürsün, hiçbir şey değişmez. Hızlı Ekle: Sticker tespit edilince Ekle butonuna basarsın, otomatik sıfırlanır — paketi açarken hızlıca kayıt yapmak için idealdir."},
      {q:"Fazlalar sekmesi ne işe yarar?",a:"2 veya daha fazla adede sahip olduğun stickerleri listeler. + ve − butonlarıyla adet düzenleyebilirsin. Takas tekliflerinde ne vereceğini görmek için kullanılır."},
      {q:"Paylaşım linki neden bu kadar uzun?",a:"Uygulama üyelik sistemi kullanmaz. Koleksiyonunun tamamı linkin içine gömülüdür. Sunucuda hiçbir kişisel veri saklanmaz. Link uzun görünse de WhatsApp, Telegram ve tarayıcılarda sorunsuz çalışır."},
      {q:"Takas analizi nasıl çalışır?",a:"Paylaş butonuna bas, koleksiyon linkini karşı tarafa gönder. Ondan da linkini al. Takas butonuna bas, linkini yapıştır ve Analiz Et'e bas. Uygulama senin fazlalarından onun eksiklerini, onun fazlalarından senin eksiklerini otomatik eşleştirir."},
      {q:"Görsel paylaşım özelliği nedir?",a:"Paylaş butonunda Görsel Oluştur ve Paylaş seçeneğiyle eksiklerini ve fazlalarını gösteren 2160×1350 boyutunda bir görsel oluşturabilirsin. İsteğe bağlı adın da görselde yer alır. Mobilde native paylaşım menüsü açılır, masaüstünde indirilir."},
      {q:"Koleksiyonumu başka cihazda nasıl açarım?",a:"Paylaş > Linki Kopyala ile linki kopyala ve diğer cihazda aç — görüntüleme modunda açılır. Düzenleme için Ayarlar > Yedekle ile JSON dosyası indir, yeni cihazda Yükle ile içe aktar."},
      {q:"Verilerim kaybolur mu?",a:"Veriler tarayıcının yerel belleğine kaydedilir. Tarayıcı geçmişini temizlersen kaybolabilir. Güvenli tutmak için Ayarlar > Yedekle ile düzenli yedek al."},
      {q:"Uygulamayı ana ekrana ekleyebilir miyim?",a:"Evet. Safari'de paylaş simgesine basıp 'Ana Ekrana Ekle' seçeneğini seç. Chrome'da adres çubuğu menüsünden aynı işlemi yapabilirsin. Uygulama gibi açılır."},
    ],
    names:{
      FWC:"World Cup Özel",MEX:"Meksika",RSA:"Güney Afrika",KOR:"Güney Kore",
      CZE:"Çekya",CAN:"Kanada",BIH:"Bosna-Hersek",QAT:"Katar",SUI:"İsviçre",
      BRA:"Brezilya",MAR:"Fas",HAI:"Haiti",SCO:"İskoçya",USA:"ABD",PAR:"Paraguay",
      AUS:"Avustralya",TUR:"Türkiye",GER:"Almanya",CUW:"Curaçao",CIV:"Fildişi Sahili",
      ECU:"Ekvador",NED:"Hollanda",JPN:"Japonya",SWE:"İsveç",TUN:"Tunus",BEL:"Belçika",
      EGY:"Mısır",IRN:"İran",NZL:"Yeni Zelanda",ESP:"İspanya",CPV:"Yeşil Burun Adaları",
      KSA:"Suudi Arabistan",URU:"Uruguay",FRA:"Fransa",SEN:"Senegal",IRQ:"Irak",
      NOR:"Norveç",ARG:"Arjantin",ALG:"Cezayir",AUT:"Avusturya",JOR:"Ürdün",
      POR:"Portekiz",COD:"Dem. Kongo",UZB:"Özbekistan",COL:"Kolombiya",ENG:"İngiltere",
      CRO:"Hırvatistan",GHA:"Gana",PAN:"Panama",CC:"Coca-Cola",ES:"Yıldız Sticker"
    }
  },
  en: {
    tagline:"FIFA World Cup 2026",
    statTotal:"Total",statHave:"I Have",statMissing:"Missing",statSpare:"Spares",
    progress:"Completion",
    s0:"Missing",s1:"Have",s2:"Spare",
    hint:"One tap: Missing → Have → Spare",
    searchPlaceholder:"Search team…  BRA · Turkey · Germany",
    fAll:"All",fMissing:"Missing",fSpare:"Spares",
    btnTrade:"Trade",btnShare:"Share",btnBackup:"Backup",btnRestore:"Restore",
    resetConfirm:"Reset entire collection?",noResults:"No results found",
    shareTitle:"Share Collection",
    shareAll:"All",shareMissing:"My Missing",shareSpare:"My Spares",
    copyLink:"Copy Link",copied:"Copied!",
    tradeTitle:"Trade Analysis",tradeSub:"Paste the other person's share link",
    tradeBtn:"Analyze",tradeInvalid:"Invalid link.",
    tradeGive:"I can give",tradeGet:"They can give",
    tradeGiveSub:n=>`My spares, their missing — ${n} stickers`,
    tradeGetSub:n=>`Their spares, my missing — ${n} stickers`,
    tradeNone:"No matches",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Backup downloaded!",restoreSuccess:"Collection loaded!",restoreFail:"Could not read file.",
    quickSearch:"Quick Search",quickSub:"Type country code + number",quickHint:"Tap: Missing → Have → Spare",
    quickNotFound:"Sticker not found",quickPlaceholder:"BRA, TUR, MEX…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Search",quickAddTab:"Quick Add",
    quickSearchHint:"View sticker status — nothing gets added",
    quickAddHint:"When sticker is detected, press Add",
    quickReset:"Reset",quickAddBtn:"Add",quickAddSpare:"Add Spare",
    completeSection:"Complete all",resetSection:"Reset section",
    dupTitle:"My Spares",dupTotal:"total spare stickers",dupNone:"No spare stickers yet",
    navAlbum:"Album",navDup:"Spares",navSearch:"Quick Actions",navSettings:"Settings",
    settingsTitle:"Settings",settingsLang:"Language",settingsReset:"Reset Collection",
    settingsBackup:"Backup",settingsRestore:"Restore",settingsAbout:"About",
    aboutDesc:"A free sticker tracker for FIFA World Cup 2026 collectors. Track what you have, list your spares, and trade with friends.",
    aboutDev:"Developer",
    settingsFaq:"Frequently Asked Questions",
    darkModeOn:"☀️ Switch to light mode",darkModeOff:"🌙 Switch to dark mode",
    faq:[
      {q:"How do I mark a sticker?",a:"On the Album page, tap a sticker chip once: grey = Missing, green = Have, yellow = Spare. Tap again to cycle back."},
      {q:"What happens when I tap a team card?",a:"Tapping the card background (not the chips) opens the album page popup showing the real layout of the physical album. You can also adjust sticker counts with the − N + counter on each card."},
      {q:"What does the Quick Actions tab do?",a:"Search: Enter a country code + number to check a sticker's status — nothing changes. Quick Add: When the sticker is detected, press Add and it resets automatically. Perfect for quickly logging stickers as you open packs."},
      {q:"What is the Spares tab for?",a:"It lists stickers you have 2 or more of. Use + and − to adjust counts. Great for knowing what you can offer in a trade."},
      {q:"Why is the share link so long?",a:"The app has no account system. Your entire collection is embedded directly in the link — no personal data is stored on any server. The link may look long but works fine in WhatsApp, Telegram, and any browser."},
      {q:"How does trade analysis work?",a:"Share your collection link with the other person and get their link. Tap the Trade button, paste their link, and hit Analyze. The app automatically matches your spares with their missing stickers, and vice versa."},
      {q:"What is the image sharing feature?",a:"From the Share button, choose Create & Share Image to generate a 2160×1350 image showing your missing and spare stickers. You can add your name optionally. On mobile it opens the native share menu; on desktop it downloads."},
      {q:"How do I open my collection on another device?",a:"Share > Copy Link, open it on the other device — it opens in view-only mode. To edit, go to Settings > Backup to download a JSON file, then import it on the new device via Settings > Restore."},
      {q:"Can I lose my data?",a:"Data is saved in your browser's local storage. It may be lost if you clear your browser history. To keep it safe, regularly back up via Settings > Backup."},
      {q:"Can I add the app to my home screen?",a:"Yes. In Safari, tap the Share icon and select 'Add to Home Screen'. In Chrome, use the browser menu. It will open like a native app."},
    ],
    names:{
      FWC:"World Cup Special",MEX:"Mexico",RSA:"South Africa",KOR:"South Korea",
      CZE:"Czechia",CAN:"Canada",BIH:"Bosnia-Herzegovina",QAT:"Qatar",SUI:"Switzerland",
      BRA:"Brazil",MAR:"Morocco",HAI:"Haiti",SCO:"Scotland",USA:"USA",PAR:"Paraguay",
      AUS:"Australia",TUR:"Turkey",GER:"Germany",CUW:"Curaçao",CIV:"Ivory Coast",
      ECU:"Ecuador",NED:"Netherlands",JPN:"Japan",SWE:"Sweden",TUN:"Tunisia",BEL:"Belgium",
      EGY:"Egypt",IRN:"Iran",NZL:"New Zealand",ESP:"Spain",CPV:"Cape Verde",
      KSA:"Saudi Arabia",URU:"Uruguay",FRA:"France",SEN:"Senegal",IRQ:"Iraq",
      NOR:"Norway",ARG:"Argentina",ALG:"Algeria",AUT:"Austria",JOR:"Jordan",
      POR:"Portugal",COD:"DR Congo",UZB:"Uzbekistan",COL:"Colombia",ENG:"England",
      CRO:"Croatia",GHA:"Ghana",PAN:"Panama",CC:"Coca-Cola",ES:"Star Stickers"
    }
  }
};

// Language selector options
const LANG_OPTIONS = [
  {code:"tr", label:"Türkçe (Turkish)"},
  {code:"en", label:"English (English)"},
  {code:"fr", label:"Français (French)"},
  {code:"de", label:"Deutsch (German)"},
  {code:"es", label:"Español (Spanish)"},
  {code:"pt", label:"Português (Portuguese)"},
  {code:"it", label:"Italiano (Italian)"},
  {code:"ja", label:"日本語 (Japanese)"},
  {code:"ko", label:"한국어 (Korean)"},
  {code:"ar", label:"العربية (Arabic)"},
];

// Extend T with new languages
Object.assign(T, {
  fr: {
    tagline:"FIFA Coupe du Monde 2026",
    statTotal:"Total",statHave:"J'ai",statMissing:"Manquant",statSpare:"En double",
    progress:"Progression",s0:"Manquant",s1:"J'ai",s2:"Double",
    hint:"Un clic: Manquant → J'ai → Double",
    searchPlaceholder:"Chercher équipe…  BRA · France · Allemagne",
    fAll:"Tout",fMissing:"Manquants",fSpare:"Doubles",
    btnTrade:"Échange",btnShare:"Partager",btnBackup:"Sauvegarder",btnRestore:"Restaurer",
    resetConfirm:"Réinitialiser toute la collection?",noResults:"Aucun résultat",
    shareTitle:"Partager la collection",shareAll:"Tout",shareMissing:"Mes manquants",shareSpare:"Mes doubles",
    copyLink:"Copier le lien",copied:"Copié!",
    tradeTitle:"Analyse d'échange",tradeSub:"Coller le lien de partage de l'autre personne",
    tradeBtn:"Analyser",tradeInvalid:"Lien invalide.",
    tradeGive:"Je peux donner",tradeGet:"Il peut donner",
    tradeGiveSub:n=>`Mes doubles, ses manquants — ${n} sticker(s)`,
    tradeGetSub:n=>`Ses doubles, mes manquants — ${n} sticker(s)`,
    tradeNone:"Aucune correspondance",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Sauvegarde téléchargée!",restoreSuccess:"Collection chargée!",restoreFail:"Impossible de lire le fichier.",
    quickSearch:"Recherche rapide",quickSub:"Code pays + numéro",quickHint:"Cliquer: Manquant → J'ai → Double",
    quickNotFound:"Sticker introuvable",quickPlaceholder:"BRA, FRA, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Rechercher",quickAddTab:"Ajout rapide",
    quickSearchHint:"Voir le statut du sticker — rien n'est ajouté",
    quickAddHint:"Quand le sticker est détecté, appuyer sur Ajouter",
    quickReset:"Réinitialiser",quickAddBtn:"Ajouter",quickAddSpare:"Ajouter double",
    completeSection:"Tout compléter",resetSection:"Réinitialiser la section",
    dupTitle:"Mes doubles",dupTotal:"stickers en double au total",dupNone:"Pas encore de doubles",
    navAlbum:"Album",navDup:"Doubles",navSearch:"Actions rapides",navSettings:"Paramètres",
    settingsTitle:"Paramètres",settingsLang:"Langue",settingsReset:"Réinitialiser la collection",
    settingsBackup:"Sauvegarder",settingsRestore:"Restaurer",settingsAbout:"À propos",
    aboutDesc:"Application gratuite de suivi de stickers pour les collectionneurs de la Coupe du Monde FIFA 2026.",
    aboutDev:"Développeur",settingsFaq:"Questions fréquentes",
    darkModeOn:"☀️ Mode clair",darkModeOff:"🌙 Mode sombre",
    faq:[
      {q:"Comment marquer un sticker?",a:"Sur la page Album, appuyez une fois sur un sticker: gris = Manquant, vert = J'ai, jaune = Double. Appuyez à nouveau pour revenir au début."},
      {q:"Que se passe-t-il quand je tape sur une carte d'équipe?",a:"Appuyer sur le fond de la carte (pas sur les chips) ouvre le popup de la page album montrant la disposition réelle du livre physique. Vous pouvez aussi ajuster les comptes avec le compteur − N +."},
      {q:"À quoi sert l'onglet Actions rapides?",a:"Rechercher: Entrez un code pays + numéro pour voir le statut — rien ne change. Ajout rapide: Quand le sticker est détecté, appuyez sur Ajouter et ça se réinitialise. Parfait pour enregistrer des stickers en ouvrant des paquets."},
      {q:"À quoi sert l'onglet Doubles?",a:"Il liste les stickers dont vous avez 2 exemplaires ou plus. Utilisez + et − pour ajuster. Idéal pour savoir ce que vous pouvez proposer en échange."},
      {q:"Pourquoi le lien de partage est-il si long?",a:"L'application n'a pas de système de compte. Toute votre collection est intégrée dans le lien — aucune donnée personnelle n'est stockée sur un serveur."},
      {q:"Comment fonctionne l'analyse d'échange?",a:"Partagez votre lien et obtenez celui de l'autre personne. Appuyez sur Échange, collez leur lien et analysez. L'app fait les correspondances automatiquement."},
      {q:"Qu'est-ce que le partage d'image?",a:"Depuis le bouton Partager, choisissez Créer et partager une image pour générer un visuel 2160×1350 montrant vos manquants et doubles. Sur mobile, le menu de partage natif s'ouvre; sur PC, ça télécharge."},
      {q:"Comment ouvrir ma collection sur un autre appareil?",a:"Partager > Copier le lien, ouvrez-le sur l'autre appareil — en mode lecture seule. Pour éditer: Paramètres > Sauvegarder puis charger sur le nouvel appareil."},
      {q:"Puis-je perdre mes données?",a:"Les données sont enregistrées dans le stockage local du navigateur. Sauvegardez régulièrement via Paramètres > Sauvegarder."},
      {q:"Comment ajouter l'app à l'écran d'accueil?",a:"Dans Safari: Partager > Sur l'écran d'accueil. Dans Chrome: menu du navigateur. Elle s'ouvre comme une app native."},
    ],
    names:{FWC:"Coupe du Monde",MEX:"Mexique",RSA:"Afrique du Sud",KOR:"Corée du Sud",CZE:"Tchéquie",CAN:"Canada",BIH:"Bosnie-Herzégovine",QAT:"Qatar",SUI:"Suisse",BRA:"Brésil",MAR:"Maroc",HAI:"Haïti",SCO:"Écosse",USA:"États-Unis",PAR:"Paraguay",AUS:"Australie",TUR:"Turquie",GER:"Allemagne",CUW:"Curaçao",CIV:"Côte d'Ivoire",ECU:"Équateur",NED:"Pays-Bas",JPN:"Japon",SWE:"Suède",TUN:"Tunisie",BEL:"Belgique",EGY:"Égypte",IRN:"Iran",NZL:"Nouvelle-Zélande",ESP:"Espagne",CPV:"Cap-Vert",KSA:"Arabie Saoudite",URU:"Uruguay",FRA:"France",SEN:"Sénégal",IRQ:"Irak",NOR:"Norvège",ARG:"Argentine",ALG:"Algérie",AUT:"Autriche",JOR:"Jordanie",POR:"Portugal",COD:"RD Congo",UZB:"Ouzbékistan",COL:"Colombie",ENG:"Angleterre",CRO:"Croatie",GHA:"Ghana",PAN:"Panama",CC:"Coca-Cola",ES:"Stickers vedettes"}
  },
  de: {
    tagline:"FIFA Weltmeisterschaft 2026",
    statTotal:"Gesamt",statHave:"Ich habe",statMissing:"Fehlend",statSpare:"Doppelt",
    progress:"Fortschritt",s0:"Fehlend",s1:"Habe ich",s2:"Doppelt",
    hint:"Ein Klick: Fehlend → Habe ich → Doppelt",
    searchPlaceholder:"Team suchen…  BRA · Deutschland · Spanien",
    fAll:"Alle",fMissing:"Fehlende",fSpare:"Doppelte",
    btnTrade:"Tauschen",btnShare:"Teilen",btnBackup:"Sichern",btnRestore:"Laden",
    resetConfirm:"Gesamte Sammlung zurücksetzen?",noResults:"Keine Ergebnisse",
    shareTitle:"Sammlung teilen",shareAll:"Alle",shareMissing:"Meine fehlenden",shareSpare:"Meine doppelten",
    copyLink:"Link kopieren",copied:"Kopiert!",
    tradeTitle:"Tauschanalyse",tradeSub:"Link der anderen Person einfügen",
    tradeBtn:"Analysieren",tradeInvalid:"Ungültiger Link.",
    tradeGive:"Ich kann geben",tradeGet:"Sie können geben",
    tradeGiveSub:n=>`Meine Doppelten, ihre Fehlenden — ${n} Sticker`,
    tradeGetSub:n=>`Ihre Doppelten, meine Fehlenden — ${n} Sticker`,
    tradeNone:"Keine Übereinstimmungen",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Sicherung heruntergeladen!",restoreSuccess:"Sammlung geladen!",restoreFail:"Datei konnte nicht gelesen werden.",
    quickSearch:"Schnellsuche",quickSub:"Ländercode + Nummer",quickHint:"Klicken: Fehlend → Habe ich → Doppelt",
    quickNotFound:"Sticker nicht gefunden",quickPlaceholder:"BRA, GER, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Suchen",quickAddTab:"Schnell hinzufügen",
    quickSearchHint:"Sticker-Status anzeigen — nichts wird hinzugefügt",
    quickAddHint:"Wenn der Sticker erkannt wird, auf Hinzufügen drücken",
    quickReset:"Zurücksetzen",quickAddBtn:"Hinzufügen",quickAddSpare:"Doppelten hinzufügen",
    completeSection:"Alle abschließen",resetSection:"Abschnitt zurücksetzen",
    dupTitle:"Meine Doppelten",dupTotal:"doppelte Sticker insgesamt",dupNone:"Noch keine Doppelten",
    navAlbum:"Album",navDup:"Doppelte",navSearch:"Schnellaktionen",navSettings:"Einstellungen",
    settingsTitle:"Einstellungen",settingsLang:"Sprache",settingsReset:"Sammlung zurücksetzen",
    settingsBackup:"Sichern",settingsRestore:"Laden",settingsAbout:"Über",
    aboutDesc:"Kostenlose Sticker-Tracking-App für FIFA Weltmeisterschaft 2026 Sammler.",
    aboutDev:"Entwickler",settingsFaq:"Häufig gestellte Fragen",
    darkModeOn:"☀️ Heller Modus",darkModeOff:"🌙 Dunkler Modus",
    faq:[
      {q:"Wie markiere ich einen Sticker?",a:"Tippen Sie auf einen Sticker: grau = Fehlend, grün = Habe ich, gelb = Doppelt. Erneut tippen um den Zyklus fortzusetzen."},
      {q:"Was passiert beim Tippen auf eine Mannschaftskarte?",a:"Tippen auf den Kartenhintergrund öffnet das Album-Popup mit dem echten Layout des physischen Albums. Sie können auch die Anzahl mit dem − N + Zähler anpassen."},
      {q:"Wozu dient der Schnellaktionen-Tab?",a:"Suchen: Code + Nummer eingeben um den Status zu prüfen — nichts ändert sich. Schnell hinzufügen: Wenn der Sticker erkannt wird, drücken Sie Hinzufügen — ideal beim Öffnen von Paketen."},
      {q:"Wozu dient der Doppelte-Tab?",a:"Listet Sticker mit 2+ Exemplaren. Menge mit + und − anpassen. Praktisch für Tausch-Angebote."},
      {q:"Warum ist der Link so lang?",a:"Die App hat kein Konto-System. Ihre gesamte Sammlung ist in den Link eingebettet — keine persönlichen Daten werden gespeichert."},
      {q:"Wie funktioniert die Tauschanalyse?",a:"Teilen Sie Ihren Link und erhalten Sie den der anderen Person. Tippen Sie auf Tauschen, fügen Sie deren Link ein und analysieren Sie. Die App gleicht automatisch ab."},
      {q:"Was ist die Bildfreigabe-Funktion?",a:"Über die Schaltfläche Teilen können Sie ein 2160×1350 Bild mit Ihren fehlenden und doppelten Stickern erstellen. Auf Mobilgeräten öffnet sich das native Teilen-Menü; auf dem PC wird es heruntergeladen."},
      {q:"Wie öffne ich meine Sammlung auf einem anderen Gerät?",a:"Teilen > Link kopieren, auf dem anderen Gerät öffnen — im Nur-Lesen-Modus. Zum Bearbeiten: Einstellungen > Sichern, dann auf dem neuen Gerät laden."},
      {q:"Kann ich meine Daten verlieren?",a:"Daten werden im lokalen Browserspeicher gespeichert. Sichern Sie regelmäßig über Einstellungen > Sichern."},
      {q:"Wie füge ich die App zum Startbildschirm hinzu?",a:"In Safari: Teilen > Zum Home-Bildschirm. In Chrome: Browsermenü verwenden."},
    ],
    names:{FWC:"WM-Special",MEX:"Mexiko",RSA:"Südafrika",KOR:"Südkorea",CZE:"Tschechien",CAN:"Kanada",BIH:"Bosnien-Herzegowina",QAT:"Katar",SUI:"Schweiz",BRA:"Brasilien",MAR:"Marokko",HAI:"Haiti",SCO:"Schottland",USA:"USA",PAR:"Paraguay",AUS:"Australien",TUR:"Türkei",GER:"Deutschland",CUW:"Curaçao",CIV:"Elfenbeinküste",ECU:"Ecuador",NED:"Niederlande",JPN:"Japan",SWE:"Schweden",TUN:"Tunesien",BEL:"Belgien",EGY:"Ägypten",IRN:"Iran",NZL:"Neuseeland",ESP:"Spanien",CPV:"Kap Verde",KSA:"Saudi-Arabien",URU:"Uruguay",FRA:"Frankreich",SEN:"Senegal",IRQ:"Irak",NOR:"Norwegen",ARG:"Argentinien",ALG:"Algerien",AUT:"Österreich",JOR:"Jordanien",POR:"Portugal",COD:"DR Kongo",UZB:"Usbekistan",COL:"Kolumbien",ENG:"England",CRO:"Kroatien",GHA:"Ghana",PAN:"Panama",CC:"Coca-Cola",ES:"Star-Sticker"}
  },
  es: {
    tagline:"FIFA Copa del Mundo 2026",
    statTotal:"Total",statHave:"Tengo",statMissing:"Falta",statSpare:"Repetido",
    progress:"Progreso",s0:"Falta",s1:"Tengo",s2:"Repetido",
    hint:"Un toque: Falta → Tengo → Repetido",
    searchPlaceholder:"Buscar equipo…  BRA · España · Alemania",
    fAll:"Todos",fMissing:"Faltantes",fSpare:"Repetidos",
    btnTrade:"Intercambio",btnShare:"Compartir",btnBackup:"Guardar",btnRestore:"Cargar",
    resetConfirm:"¿Reiniciar toda la colección?",noResults:"Sin resultados",
    shareTitle:"Compartir colección",shareAll:"Todos",shareMissing:"Mis faltantes",shareSpare:"Mis repetidos",
    copyLink:"Copiar enlace",copied:"¡Copiado!",
    tradeTitle:"Análisis de intercambio",tradeSub:"Pegar el enlace de la otra persona",
    tradeBtn:"Analizar",tradeInvalid:"Enlace inválido.",
    tradeGive:"Puedo dar",tradeGet:"Puede dar",
    tradeGiveSub:n=>`Mis repetidos, sus faltantes — ${n} sticker(s)`,
    tradeGetSub:n=>`Sus repetidos, mis faltantes — ${n} sticker(s)`,
    tradeNone:"Sin coincidencias",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"¡Copia descargada!",restoreSuccess:"¡Colección cargada!",restoreFail:"No se pudo leer el archivo.",
    quickSearch:"Búsqueda rápida",quickSub:"Código de país + número",quickHint:"Tocar: Falta → Tengo → Repetido",
    quickNotFound:"Sticker no encontrado",quickPlaceholder:"BRA, ESP, MEX…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Buscar",quickAddTab:"Agregar rápido",
    quickSearchHint:"Ver estado del sticker — no se agrega nada",
    quickAddHint:"Cuando se detecte el sticker, presionar Agregar",
    quickReset:"Reiniciar",quickAddBtn:"Agregar",quickAddSpare:"Agregar repetido",
    completeSection:"Completar todo",resetSection:"Reiniciar sección",
    dupTitle:"Mis repetidos",dupTotal:"stickers repetidos en total",dupNone:"Aún no hay repetidos",
    navAlbum:"Álbum",navDup:"Repetidos",navSearch:"Acciones rápidas",navSettings:"Ajustes",
    settingsTitle:"Ajustes",settingsLang:"Idioma",settingsReset:"Reiniciar colección",
    settingsBackup:"Guardar",settingsRestore:"Cargar",settingsAbout:"Acerca de",
    aboutDesc:"App gratuita de seguimiento de stickers para coleccionistas de la Copa del Mundo FIFA 2026.",
    aboutDev:"Desarrollador",settingsFaq:"Preguntas frecuentes",
    darkModeOn:"☀️ Modo claro",darkModeOff:"🌙 Modo oscuro",
    faq:[
      {q:"¿Cómo marco un sticker?",a:"En la página Álbum, toca un sticker: gris = Falta, verde = Tengo, amarillo = Repetido. Toca de nuevo para reiniciar el ciclo."},
      {q:"¿Qué pasa al tocar una tarjeta de equipo?",a:"Tocar el fondo de la tarjeta (no los chips) abre el popup del álbum con el diseño real del libro físico. También puedes ajustar la cantidad con el contador − N +."},
      {q:"¿Para qué sirve la pestaña Acciones rápidas?",a:"Buscar: Introduce código + número para ver el estado — nada cambia. Agregar rápido: Cuando se detecta el sticker, pulsa Agregar y se reinicia automáticamente. Ideal para registrar stickers al abrir sobres."},
      {q:"¿Para qué sirve la pestaña Repetidos?",a:"Lista los stickers que tienes en 2 o más copias. Ajusta la cantidad con + y −. Útil para saber qué puedes ofrecer en un intercambio."},
      {q:"¿Por qué el enlace es tan largo?",a:"La app no tiene sistema de cuentas. Toda tu colección está integrada en el enlace — no se guarda ningún dato personal en ningún servidor."},
      {q:"¿Cómo funciona el análisis de intercambio?",a:"Comparte tu enlace y obtén el de la otra persona. Toca Intercambio, pega su enlace y analiza. La app hace las coincidencias automáticamente."},
      {q:"¿Qué es la función de compartir imagen?",a:"Desde el botón Compartir, elige Crear y compartir imagen para generar un visual de 2160×1350 con tus faltantes y repetidos. En móvil abre el menú de compartir nativo; en PC descarga el archivo."},
      {q:"¿Cómo abro mi colección en otro dispositivo?",a:"Compartir > Copiar enlace, ábrelo en el otro dispositivo — en modo solo lectura. Para editar: Ajustes > Guardar, luego cargar en el nuevo dispositivo."},
      {q:"¿Puedo perder mis datos?",a:"Los datos se guardan en el almacenamiento local del navegador. Guarda regularmente via Ajustes > Guardar."},
      {q:"¿Cómo añado la app a la pantalla de inicio?",a:"En Safari: Compartir > Añadir a pantalla de inicio. En Chrome: menú del navegador."},
    ],
    names:{FWC:"Especial Mundial",MEX:"México",RSA:"Sudáfrica",KOR:"Corea del Sur",CZE:"Chequia",CAN:"Canadá",BIH:"Bosnia-Herzegovina",QAT:"Catar",SUI:"Suiza",BRA:"Brasil",MAR:"Marruecos",HAI:"Haití",SCO:"Escocia",USA:"EE.UU.",PAR:"Paraguay",AUS:"Australia",TUR:"Turquía",GER:"Alemania",CUW:"Curazao",CIV:"Costa de Marfil",ECU:"Ecuador",NED:"Países Bajos",JPN:"Japón",SWE:"Suecia",TUN:"Túnez",BEL:"Bélgica",EGY:"Egipto",IRN:"Irán",NZL:"Nueva Zelanda",ESP:"España",CPV:"Cabo Verde",KSA:"Arabia Saudí",URU:"Uruguay",FRA:"Francia",SEN:"Senegal",IRQ:"Irak",NOR:"Noruega",ARG:"Argentina",ALG:"Argelia",AUT:"Austria",JOR:"Jordania",POR:"Portugal",COD:"RD Congo",UZB:"Uzbekistán",COL:"Colombia",ENG:"Inglaterra",CRO:"Croacia",GHA:"Ghana",PAN:"Panamá",CC:"Coca-Cola",ES:"Stickers estrella"}
  },
  pt: {
    tagline:"FIFA Copa do Mundo 2026",
    statTotal:"Total",statHave:"Tenho",statMissing:"Falta",statSpare:"Repetido",
    progress:"Progresso",s0:"Falta",s1:"Tenho",s2:"Repetido",
    hint:"Um toque: Falta → Tenho → Repetido",
    searchPlaceholder:"Buscar equipe…  BRA · Portugal · Alemanha",
    fAll:"Todos",fMissing:"Faltantes",fSpare:"Repetidos",
    btnTrade:"Troca",btnShare:"Partilhar",btnBackup:"Guardar",btnRestore:"Carregar",
    resetConfirm:"Repor toda a coleção?",noResults:"Sem resultados",
    shareTitle:"Partilhar coleção",shareAll:"Todos",shareMissing:"Meus faltantes",shareSpare:"Meus repetidos",
    copyLink:"Copiar link",copied:"Copiado!",
    tradeTitle:"Análise de troca",tradeSub:"Colar o link da outra pessoa",
    tradeBtn:"Analisar",tradeInvalid:"Link inválido.",
    tradeGive:"Posso dar",tradeGet:"Pode dar",
    tradeGiveSub:n=>`Meus repetidos, seus faltantes — ${n} sticker(s)`,
    tradeGetSub:n=>`Seus repetidos, meus faltantes — ${n} sticker(s)`,
    tradeNone:"Sem correspondências",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Cópia transferida!",restoreSuccess:"Coleção carregada!",restoreFail:"Não foi possível ler o ficheiro.",
    quickSearch:"Pesquisa rápida",quickSub:"Código do país + número",quickHint:"Tocar: Falta → Tenho → Repetido",
    quickNotFound:"Sticker não encontrado",quickPlaceholder:"BRA, POR, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Pesquisar",quickAddTab:"Adicionar rápido",
    quickSearchHint:"Ver estado do sticker — nada é adicionado",
    quickAddHint:"Quando o sticker for detetado, pressionar Adicionar",
    quickReset:"Repor",quickAddBtn:"Adicionar",quickAddSpare:"Adicionar repetido",
    completeSection:"Completar tudo",resetSection:"Repor secção",
    dupTitle:"Meus repetidos",dupTotal:"stickers repetidos no total",dupNone:"Ainda sem repetidos",
    navAlbum:"Álbum",navDup:"Repetidos",navSearch:"Ações rápidas",navSettings:"Definições",
    settingsTitle:"Definições",settingsLang:"Idioma",settingsReset:"Repor coleção",
    settingsBackup:"Guardar",settingsRestore:"Carregar",settingsAbout:"Sobre",
    aboutDesc:"App gratuita de acompanhamento de stickers para colecionadores da Copa do Mundo FIFA 2026.",
    aboutDev:"Desenvolvedor",settingsFaq:"Perguntas frequentes",
    darkModeOn:"☀️ Modo claro",darkModeOff:"🌙 Modo escuro",
    faq:[
      {q:"Como marco um sticker?",a:"Na página Álbum, toque num sticker: cinzento = Falta, verde = Tenho, amarelo = Repetido. Toque novamente para reiniciar o ciclo."},
      {q:"O que acontece ao tocar num cartão de equipa?",a:"Tocar no fundo do cartão (não nos chips) abre o popup do álbum com a disposição real do livro físico. Também pode ajustar a quantidade com o contador − N +."},
      {q:"Para que serve o separador Ações rápidas?",a:"Pesquisar: Introduza código + número para ver o estado — nada muda. Adicionar rápido: Quando o sticker é detetado, prima Adicionar e reinicia automaticamente. Ideal para registar stickers ao abrir saquetas."},
      {q:"Para que serve o separador Repetidos?",a:"Lista os stickers com 2 ou mais cópias. Ajuste a quantidade com + e −. Útil para saber o que pode oferecer numa troca."},
      {q:"Por que o link é tão longo?",a:"A app não tem sistema de contas. Toda a sua coleção está integrada no link — nenhum dado pessoal é guardado em nenhum servidor."},
      {q:"Como funciona a análise de troca?",a:"Partilhe o seu link e obtenha o da outra pessoa. Toque em Troca, cole o link e analise. A app faz as correspondências automaticamente."},
      {q:"O que é a função de partilha de imagem?",a:"No botão Partilhar, escolha Criar e partilhar imagem para gerar um visual 2160×1350 com os seus faltantes e repetidos. No telemóvel abre o menu de partilha nativo; no PC transfere o ficheiro."},
      {q:"Como abro a minha coleção noutro dispositivo?",a:"Partilhar > Copiar link, abra no outro dispositivo — em modo só leitura. Para editar: Definições > Guardar, depois carregar no novo dispositivo."},
      {q:"Posso perder os meus dados?",a:"Os dados são guardados no armazenamento local do navegador. Guarde regularmente via Definições > Guardar."},
      {q:"Como adiciono a app ao ecrã inicial?",a:"No Safari: Partilhar > Adicionar ao ecrã inicial. No Chrome: menu do navegador."},
    ],
    names:{FWC:"Especial Mundial",MEX:"México",RSA:"África do Sul",KOR:"Coreia do Sul",CZE:"Chéquia",CAN:"Canadá",BIH:"Bósnia-Herzegovina",QAT:"Catar",SUI:"Suíça",BRA:"Brasil",MAR:"Marrocos",HAI:"Haiti",SCO:"Escócia",USA:"EUA",PAR:"Paraguai",AUS:"Austrália",TUR:"Turquia",GER:"Alemanha",CUW:"Curaçao",CIV:"Costa do Marfim",ECU:"Equador",NED:"Países Baixos",JPN:"Japão",SWE:"Suécia",TUN:"Tunísia",BEL:"Bélgica",EGY:"Egito",IRN:"Irão",NZL:"Nova Zelândia",ESP:"Espanha",CPV:"Cabo Verde",KSA:"Arábia Saudita",URU:"Uruguai",FRA:"França",SEN:"Senegal",IRQ:"Iraque",NOR:"Noruega",ARG:"Argentina",ALG:"Argélia",AUT:"Áustria",JOR:"Jordânia",POR:"Portugal",COD:"RD Congo",UZB:"Uzbequistão",COL:"Colômbia",ENG:"Inglaterra",CRO:"Croácia",GHA:"Gana",PAN:"Panamá",CC:"Coca-Cola",ES:"Stickers estrela"}
  },
  it: {
    tagline:"FIFA Coppa del Mondo 2026",
    statTotal:"Totale",statHave:"Ce l'ho",statMissing:"Mancante",statSpare:"Doppione",
    progress:"Completamento",s0:"Mancante",s1:"Ce l'ho",s2:"Doppione",
    hint:"Un tocco: Mancante → Ce l'ho → Doppione",
    searchPlaceholder:"Cerca squadra…  BRA · Italia · Germania",
    fAll:"Tutti",fMissing:"Mancanti",fSpare:"Doppioni",
    btnTrade:"Scambio",btnShare:"Condividi",btnBackup:"Salva",btnRestore:"Carica",
    resetConfirm:"Azzerare tutta la collezione?",noResults:"Nessun risultato",
    shareTitle:"Condividi collezione",shareAll:"Tutti",shareMissing:"Miei mancanti",shareSpare:"Miei doppioni",
    copyLink:"Copia link",copied:"Copiato!",
    tradeTitle:"Analisi scambio",tradeSub:"Incolla il link di condivisione dell'altra persona",
    tradeBtn:"Analizza",tradeInvalid:"Link non valido.",
    tradeGive:"Posso dare",tradeGet:"Può dare",
    tradeGiveSub:n=>`Miei doppioni, suoi mancanti — ${n} sticker`,
    tradeGetSub:n=>`Suoi doppioni, miei mancanti — ${n} sticker`,
    tradeNone:"Nessuna corrispondenza",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Backup scaricato!",restoreSuccess:"Collezione caricata!",restoreFail:"Impossibile leggere il file.",
    quickSearch:"Ricerca rapida",quickSub:"Codice paese + numero",quickHint:"Toccare: Mancante → Ce l'ho → Doppione",
    quickNotFound:"Sticker non trovato",quickPlaceholder:"BRA, ITA, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"Cerca",quickAddTab:"Aggiunta rapida",
    quickSearchHint:"Visualizza stato sticker — niente viene aggiunto",
    quickAddHint:"Quando lo sticker viene rilevato, premere Aggiungi",
    quickReset:"Azzera",quickAddBtn:"Aggiungi",quickAddSpare:"Aggiungi doppione",
    completeSection:"Completa tutto",resetSection:"Azzera sezione",
    dupTitle:"Miei doppioni",dupTotal:"sticker doppioni in totale",dupNone:"Ancora nessun doppione",
    navAlbum:"Album",navDup:"Doppioni",navSearch:"Azioni rapide",navSettings:"Impostazioni",
    settingsTitle:"Impostazioni",settingsLang:"Lingua",settingsReset:"Azzera collezione",
    settingsBackup:"Salva",settingsRestore:"Carica",settingsAbout:"Informazioni",
    aboutDesc:"App gratuita per il tracciamento degli sticker per i collezionisti della Coppa del Mondo FIFA 2026.",
    aboutDev:"Sviluppatore",settingsFaq:"Domande frequenti",
    darkModeOn:"☀️ Modalità chiara",darkModeOff:"🌙 Modalità scura",
    faq:[
      {q:"Come marco uno sticker?",a:"Nella pagina Album, tocca uno sticker: grigio = Mancante, verde = Ce l'ho, giallo = Doppione. Tocca di nuovo per ricominciare il ciclo."},
      {q:"Cosa succede toccando una scheda squadra?",a:"Toccare lo sfondo della scheda (non i chip) apre il popup dell'album con il layout reale del libro fisico. Puoi anche regolare la quantità con il contatore − N +."},
      {q:"A cosa serve la scheda Azioni rapide?",a:"Cerca: Inserisci codice + numero per vedere lo stato — niente cambia. Aggiunta rapida: Quando lo sticker viene rilevato, premi Aggiungi e si azzera automaticamente. Ideale per registrare sticker aprendo le bustine."},
      {q:"A cosa serve la scheda Doppioni?",a:"Elenca gli sticker con 2 o più copie. Regola la quantità con + e −. Utile per sapere cosa offrire in uno scambio."},
      {q:"Perché il link è così lungo?",a:"L'app non ha sistema di account. L'intera collezione è incorporata nel link — nessun dato personale viene memorizzato su server."},
      {q:"Come funziona l'analisi scambio?",a:"Condividi il tuo link e ottieni quello dell'altra persona. Tocca Scambio, incolla il link e analizza. L'app abbina automaticamente."},
      {q:"Cos'è la funzione di condivisione immagine?",a:"Dal pulsante Condividi, scegli Crea e condividi immagine per generare un visual 2160×1350 con i tuoi mancanti e doppioni. Su mobile apre il menu di condivisione nativo; su PC scarica il file."},
      {q:"Come apro la mia collezione su un altro dispositivo?",a:"Condividi > Copia link, aprilo sull'altro dispositivo — in modalità sola lettura. Per modificare: Impostazioni > Salva, poi carica sul nuovo dispositivo."},
      {q:"Posso perdere i miei dati?",a:"I dati vengono salvati nella memoria locale del browser. Salva regolarmente tramite Impostazioni > Salva."},
      {q:"Come aggiungo l'app alla schermata iniziale?",a:"In Safari: Condividi > Aggiungi a schermata Home. In Chrome: menu del browser."},
    ],
    names:{FWC:"Speciale Mondiale",MEX:"Messico",RSA:"Sudafrica",KOR:"Corea del Sud",CZE:"Cechia",CAN:"Canada",BIH:"Bosnia-Erzegovina",QAT:"Qatar",SUI:"Svizzera",BRA:"Brasile",MAR:"Marocco",HAI:"Haiti",SCO:"Scozia",USA:"USA",PAR:"Paraguay",AUS:"Australia",TUR:"Turchia",GER:"Germania",CUW:"Curaçao",CIV:"Costa d'Avorio",ECU:"Ecuador",NED:"Paesi Bassi",JPN:"Giappone",SWE:"Svezia",TUN:"Tunisia",BEL:"Belgio",EGY:"Egitto",IRN:"Iran",NZL:"Nuova Zelanda",ESP:"Spagna",CPV:"Capo Verde",KSA:"Arabia Saudita",URU:"Uruguay",FRA:"Francia",SEN:"Senegal",IRQ:"Iraq",NOR:"Norvegia",ARG:"Argentina",ALG:"Algeria",AUT:"Austria",JOR:"Giordania",POR:"Portogallo",COD:"RD Congo",UZB:"Uzbekistan",COL:"Colombia",ENG:"Inghilterra",CRO:"Croazia",GHA:"Ghana",PAN:"Panama",CC:"Coca-Cola",ES:"Sticker stella"}
  },
  ja: {
    tagline:"FIFA ワールドカップ 2026",
    statTotal:"合計",statHave:"持っている",statMissing:"不足",statSpare:"ダブり",
    progress:"完成度",s0:"不足",s1:"あり",s2:"ダブり",
    hint:"タップで切替: 不足 → あり → ダブり",
    searchPlaceholder:"チームを検索…  BRA · 日本 · ドイツ",
    fAll:"すべて",fMissing:"不足",fSpare:"ダブり",
    btnTrade:"交換",btnShare:"共有",btnBackup:"バックアップ",btnRestore:"読み込む",
    resetConfirm:"コレクションをリセットしますか？",noResults:"結果なし",
    shareTitle:"コレクションを共有",shareAll:"すべて",shareMissing:"不足リスト",shareSpare:"ダブりリスト",
    copyLink:"リンクをコピー",copied:"コピーしました！",
    tradeTitle:"交換分析",tradeSub:"相手の共有リンクを貼り付け",
    tradeBtn:"分析",tradeInvalid:"無効なリンク。",
    tradeGive:"渡せるもの",tradeGet:"もらえるもの",
    tradeGiveSub:n=>`自分のダブり・相手の不足 — ${n}枚`,
    tradeGetSub:n=>`相手のダブり・自分の不足 — ${n}枚`,
    tradeNone:"一致なし",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"バックアップ完了！",restoreSuccess:"読み込み完了！",restoreFail:"ファイルを読み込めません。",
    quickSearch:"クイック検索",quickSub:"国コード＋番号を入力",quickHint:"タップ: 不足 → あり → ダブり",
    quickNotFound:"シールが見つかりません",quickPlaceholder:"BRA, JPN, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"検索",quickAddTab:"追加",
    quickSearchHint:"ステータス確認のみ — 変更なし",
    quickAddHint:"シールを検出したら追加ボタンを押す",
    quickReset:"リセット",quickAddBtn:"追加",quickAddSpare:"ダブりを追加",
    completeSection:"すべて完了",resetSection:"セクションをリセット",
    dupTitle:"ダブりリスト",dupTotal:"枚のダブり",dupNone:"ダブりはまだありません",
    navAlbum:"アルバム",navDup:"ダブり",navSearch:"クイック操作",navSettings:"設定",
    settingsTitle:"設定",settingsLang:"言語",settingsReset:"コレクションをリセット",
    settingsBackup:"バックアップ",settingsRestore:"読み込む",settingsAbout:"アプリについて",
    aboutDesc:"FIFA ワールドカップ 2026 のシールコレクターのための無料追跡アプリです。",
    aboutDev:"開発者",settingsFaq:"よくある質問",
    darkModeOn:"☀️ ライトモード",darkModeOff:"🌙 ダークモード",
    faq:[
      {q:"シールをどうやってマークするの？",a:"アルバムページでシールをタップ: グレー = 不足、緑 = あり、黄 = ダブり。再度タップでサイクルが戻ります。"},
      {q:"チームカードをタップするとどうなる？",a:"カードの背景（チップ以外）をタップすると、物理的なアルバムの実際のレイアウトを示すポップアップが開きます。− N + カウンターで枚数も調整できます。"},
      {q:"クイック操作タブの使い方は？",a:"検索: 国コード + 番号を入力してステータスを確認 — 何も変わりません。追加: シールが検出されたら追加ボタンを押すと自動リセット。パックを開けながら素早く記録するのに最適。"},
      {q:"ダブりタブは何のため？",a:"2枚以上持っているシールを一覧表示します。+ と − で枚数を調整。交換で何を提供できるか確認するのに便利。"},
      {q:"共有リンクが長いのはなぜ？",a:"アカウント不要。コレクション全体がリンクに埋め込まれており、サーバーに個人データは保存されません。"},
      {q:"交換分析はどう使う？",a:"自分のリンクを共有し、相手のリンクをもらう。交換ボタンを押してリンクを貼り付けて分析。アプリが自動で対応するシールを見つけます。"},
      {q:"画像共有機能とは？",a:"共有ボタンから「画像を作成して共有」を選ぶと、不足とダブりを示す2160×1350の画像が作成されます。モバイルではネイティブ共有メニューが開き、PCではダウンロードされます。"},
      {q:"別のデバイスで開くには？",a:"共有 > リンクをコピーして別デバイスで開く — 閲覧専用モードで開きます。編集するには設定 > バックアップでファイルを保存し、新しいデバイスで読み込む。"},
      {q:"データが消えることはある？",a:"データはブラウザのローカルストレージに保存されます。定期的にバックアップを取ってください。"},
      {q:"ホーム画面に追加できる？",a:"Safariで共有 > ホーム画面に追加。ChromeはブラウザメニューからAdd to Home Screenを選択。"},
    ],
    names:{FWC:"ワールドカップ特別",MEX:"メキシコ",RSA:"南アフリカ",KOR:"韓国",CZE:"チェコ",CAN:"カナダ",BIH:"ボスニア・ヘルツェゴビナ",QAT:"カタール",SUI:"スイス",BRA:"ブラジル",MAR:"モロッコ",HAI:"ハイチ",SCO:"スコットランド",USA:"アメリカ",PAR:"パラグアイ",AUS:"オーストラリア",TUR:"トルコ",GER:"ドイツ",CUW:"キュラソー",CIV:"コートジボワール",ECU:"エクアドル",NED:"オランダ",JPN:"日本",SWE:"スウェーデン",TUN:"チュニジア",BEL:"ベルギー",EGY:"エジプト",IRN:"イラン",NZL:"ニュージーランド",ESP:"スペイン",CPV:"カーボベルデ",KSA:"サウジアラビア",URU:"ウルグアイ",FRA:"フランス",SEN:"セネガル",IRQ:"イラク",NOR:"ノルウェー",ARG:"アルゼンチン",ALG:"アルジェリア",AUT:"オーストリア",JOR:"ヨルダン",POR:"ポルトガル",COD:"コンゴ民主共和国",UZB:"ウズベキスタン",COL:"コロンビア",ENG:"イングランド",CRO:"クロアチア",GHA:"ガーナ",PAN:"パナマ",CC:"コカ・コーラ",ES:"スターシール"}
  },
  ko: {
    tagline:"FIFA 월드컵 2026",
    statTotal:"합계",statHave:"보유",statMissing:"없음",statSpare:"중복",
    progress:"완성도",s0:"없음",s1:"보유",s2:"중복",
    hint:"탭으로 전환: 없음 → 보유 → 중복",
    searchPlaceholder:"팀 검색…  BRA · 한국 · 독일",
    fAll:"전체",fMissing:"없는 것",fSpare:"중복",
    btnTrade:"교환",btnShare:"공유",btnBackup:"백업",btnRestore:"불러오기",
    resetConfirm:"컬렉션을 초기화할까요?",noResults:"결과 없음",
    shareTitle:"컬렉션 공유",shareAll:"전체",shareMissing:"없는 스티커",shareSpare:"중복 스티커",
    copyLink:"링크 복사",copied:"복사됨!",
    tradeTitle:"교환 분석",tradeSub:"상대방의 공유 링크를 붙여넣기",
    tradeBtn:"분석",tradeInvalid:"유효하지 않은 링크.",
    tradeGive:"내가 줄 수 있음",tradeGet:"상대가 줄 수 있음",
    tradeGiveSub:n=>`내 중복, 상대 부족 — ${n}장`,
    tradeGetSub:n=>`상대 중복, 내 부족 — ${n}장`,
    tradeNone:"일치 없음",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"백업 완료!",restoreSuccess:"불러오기 완료!",restoreFail:"파일을 읽을 수 없습니다.",
    quickSearch:"빠른 검색",quickSub:"국가 코드 + 번호 입력",quickHint:"탭: 없음 → 보유 → 중복",
    quickNotFound:"스티커를 찾을 수 없음",quickPlaceholder:"BRA, KOR, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"검색",quickAddTab:"빠른 추가",
    quickSearchHint:"상태 확인만 — 변경 없음",
    quickAddHint:"스티커가 인식되면 추가 버튼을 누르세요",
    quickReset:"초기화",quickAddBtn:"추가",quickAddSpare:"중복 추가",
    completeSection:"전체 완료",resetSection:"섹션 초기화",
    dupTitle:"중복 스티커",dupTotal:"장 중복",dupNone:"아직 중복 없음",
    navAlbum:"앨범",navDup:"중복",navSearch:"빠른 작업",navSettings:"설정",
    settingsTitle:"설정",settingsLang:"언어",settingsReset:"컬렉션 초기화",
    settingsBackup:"백업",settingsRestore:"불러오기",settingsAbout:"앱 정보",
    aboutDesc:"FIFA 월드컵 2026 스티커 수집가를 위한 무료 추적 앱입니다.",
    aboutDev:"개발자",settingsFaq:"자주 묻는 질문",
    darkModeOn:"☀️ 라이트 모드",darkModeOff:"🌙 다크 모드",
    faq:[
      {q:"스티커를 어떻게 표시하나요?",a:"앨범 페이지에서 스티커를 탭하세요: 회색 = 없음, 초록 = 보유, 노랑 = 중복. 다시 탭하면 처음으로 돌아갑니다."},
      {q:"팀 카드를 탭하면 어떻게 되나요?",a:"카드 배경(칩 제외)을 탭하면 실제 앨범 책의 배치를 보여주는 팝업이 열립니다. − N + 카운터로 수량도 조정할 수 있습니다."},
      {q:"빠른 작업 탭은 어떻게 사용하나요?",a:"검색: 국가 코드 + 번호를 입력해 상태 확인 — 아무것도 변경되지 않습니다. 빠른 추가: 스티커가 감지되면 추가 버튼을 누르면 자동으로 초기화됩니다. 팩을 열면서 빠르게 기록하기에 최적입니다."},
      {q:"중복 탭은 무엇인가요?",a:"2장 이상 보유한 스티커를 목록으로 보여줍니다. + 와 − 로 수량을 조정하세요. 교환 시 무엇을 줄 수 있는지 확인하는 데 유용합니다."},
      {q:"공유 링크가 긴 이유는?",a:"계정 시스템이 없습니다. 전체 컬렉션이 링크에 내장되어 있으며 서버에 개인 데이터가 저장되지 않습니다."},
      {q:"교환 분석은 어떻게 사용하나요?",a:"내 링크를 공유하고 상대방의 링크를 받으세요. 교환 버튼을 누르고 링크를 붙여넣어 분석합니다. 앱이 자동으로 매칭합니다."},
      {q:"이미지 공유 기능이란?",a:"공유 버튼에서 이미지 생성 및 공유를 선택하면 없는 스티커와 중복을 보여주는 2160×1350 이미지가 생성됩니다. 모바일에서는 기본 공유 메뉴가 열리고 PC에서는 다운로드됩니다."},
      {q:"다른 기기에서 여는 방법은?",a:"공유 > 링크 복사 후 다른 기기에서 열기 — 읽기 전용 모드로 열립니다. 편집하려면 설정 > 백업으로 파일을 저장하고 새 기기에서 불러오기 하세요."},
      {q:"데이터가 사라질 수 있나요?",a:"데이터는 브라우저 로컬 저장소에 저장됩니다. 설정 > 백업으로 정기적으로 백업하세요."},
      {q:"홈 화면에 추가할 수 있나요?",a:"Safari에서 공유 > 홈 화면에 추가. Chrome에서는 브라우저 메뉴를 사용하세요."},
    ],
    names:{FWC:"월드컵 스페셜",MEX:"멕시코",RSA:"남아프리카",KOR:"한국",CZE:"체코",CAN:"캐나다",BIH:"보스니아 헤르체고비나",QAT:"카타르",SUI:"스위스",BRA:"브라질",MAR:"모로코",HAI:"아이티",SCO:"스코틀랜드",USA:"미국",PAR:"파라과이",AUS:"호주",TUR:"터키",GER:"독일",CUW:"퀴라소",CIV:"코트디부아르",ECU:"에콰도르",NED:"네덜란드",JPN:"일본",SWE:"스웨덴",TUN:"튀니지",BEL:"벨기에",EGY:"이집트",IRN:"이란",NZL:"뉴질랜드",ESP:"스페인",CPV:"카보베르데",KSA:"사우디아라비아",URU:"우루과이",FRA:"프랑스",SEN:"세네갈",IRQ:"이라크",NOR:"노르웨이",ARG:"아르헨티나",ALG:"알제리",AUT:"오스트리아",JOR:"요르단",POR:"포르투갈",COD:"콩고 민주공화국",UZB:"우즈베키스탄",COL:"콜롬비아",ENG:"잉글랜드",CRO:"크로아티아",GHA:"가나",PAN:"파나마",CC:"코카콜라",ES:"스타 스티커"}
  },
  ar: {
    tagline:"كأس العالم FIFA 2026",
    statTotal:"المجموع",statHave:"لديّ",statMissing:"ناقص",statSpare:"مكرر",
    progress:"الاكتمال",s0:"ناقص",s1:"لديّ",s2:"مكرر",
    hint:"اضغط للتبديل: ناقص ← لديّ ← مكرر",
    searchPlaceholder:"ابحث عن فريق…  BRA · السعودية",
    fAll:"الكل",fMissing:"الناقصة",fSpare:"المكررة",
    btnTrade:"تبادل",btnShare:"مشاركة",btnBackup:"نسخ احتياطي",btnRestore:"استعادة",
    resetConfirm:"هل تريد إعادة تعيين المجموعة كاملة؟",noResults:"لا توجد نتائج",
    shareTitle:"مشاركة المجموعة",shareAll:"الكل",shareMissing:"الناقصة لديّ",shareSpare:"المكررة لديّ",
    copyLink:"نسخ الرابط",copied:"تم النسخ!",
    tradeTitle:"تحليل التبادل",tradeSub:"الصق رابط مشاركة الشخص الآخر",
    tradeBtn:"تحليل",tradeInvalid:"رابط غير صالح.",
    tradeGive:"يمكنني إعطاء",tradeGet:"يمكنه إعطاء",
    tradeGiveSub:n=>`مكرراتي، ناقصاته — ${n} ملصق`,
    tradeGetSub:n=>`مكرراته، ناقصاتي — ${n} ملصق`,
    tradeNone:"لا تطابق",tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"تم تنزيل النسخة الاحتياطية!",restoreSuccess:"تم تحميل المجموعة!",restoreFail:"تعذّر قراءة الملف.",
    quickSearch:"بحث سريع",quickSub:"كود الدولة + الرقم",quickHint:"اضغط: ناقص ← لديّ ← مكرر",
    quickNotFound:"الملصق غير موجود",quickPlaceholder:"BRA, KSA, ESP…",quickNumPlaceholder:"1-20",
    quickSearchTab:"بحث",quickAddTab:"إضافة سريعة",
    quickSearchHint:"عرض الحالة فقط — لا شيء يُضاف",
    quickAddHint:"عند اكتشاف الملصق، اضغط إضافة",
    quickReset:"إعادة تعيين",quickAddBtn:"إضافة",quickAddSpare:"إضافة مكرر",
    completeSection:"إكمال الكل",resetSection:"إعادة تعيين القسم",
    dupTitle:"ملصقاتي المكررة",dupTotal:"ملصق مكرر في المجموع",dupNone:"لا توجد مكررات بعد",
    navAlbum:"الألبوم",navDup:"المكررة",navSearch:"إجراءات سريعة",navSettings:"الإعدادات",
    settingsTitle:"الإعدادات",settingsLang:"اللغة",settingsReset:"إعادة تعيين المجموعة",
    settingsBackup:"نسخ احتياطي",settingsRestore:"استعادة",settingsAbout:"حول التطبيق",
    aboutDesc:"تطبيق مجاني لتتبع ملصقات كأس العالم FIFA 2026 للمجمّعين.",
    aboutDev:"المطوّر",settingsFaq:"الأسئلة الشائعة",
    darkModeOn:"☀️ الوضع الفاتح",darkModeOff:"🌙 الوضع الداكن",
    faq:[
      {q:"كيف أضع علامة على ملصق؟",a:"في صفحة الألبوم، اضغط على الملصق: رمادي = ناقص، أخضر = لديّ، أصفر = مكرر. اضغط مجدداً لإعادة الدورة."},
      {q:"ماذا يحدث عند الضغط على بطاقة الفريق؟",a:"الضغط على خلفية البطاقة (غير الأزرار) يفتح نافذة الألبوم بالتصميم الحقيقي للكتاب. يمكنك أيضاً ضبط الكميات بالعداد − N +."},
      {q:"ما الفائدة من تبويب الإجراءات السريعة؟",a:"بحث: أدخل الكود + الرقم لرؤية الحالة دون تغيير. إضافة سريعة: عند اكتشاف الملصق اضغط إضافة ويعاد تعيين تلقائياً. مثالي لتسجيل الملصقات عند فتح الأكياس."},
      {q:"ما فائدة تبويب المكررة؟",a:"يعرض الملصقات التي لديك نسختين أو أكثر منها. اضبط الكميات بـ + و −. مفيد لمعرفة ما يمكنك تقديمه في التبادل."},
      {q:"لماذا الرابط طويل جداً؟",a:"التطبيق لا يحتاج حساباً. مجموعتك كاملة مضمّنة في الرابط — لا يُحفظ أي بيانات شخصية على خوادم."},
      {q:"كيف تعمل تحليل التبادل؟",a:"شارك رابطك واحصل على رابط الشخص الآخر. اضغط تبادل والصق الرابط وحلّل. التطبيق يطابق تلقائياً."},
      {q:"ما هي ميزة مشاركة الصورة؟",a:"من زر المشاركة، اختر إنشاء ومشاركة صورة لتوليد صورة 2160×1350 تُظهر ملصقاتك الناقصة والمكررة. على الجوال يفتح قائمة المشاركة؛ على الكمبيوتر يُنزّل الملف."},
      {q:"كيف أفتح مجموعتي على جهاز آخر؟",a:"مشاركة > نسخ الرابط، افتحه على الجهاز الآخر — في وضع القراءة فقط. للتعديل: الإعدادات > نسخ احتياطي، ثم تحميل على الجهاز الجديد."},
      {q:"هل يمكن أن تضيع بياناتي؟",a:"البيانات محفوظة في التخزين المحلي للمتصفح. احرص على النسخ الاحتياطي من الإعدادات."},
      {q:"هل يمكن إضافة التطبيق للشاشة الرئيسية؟",a:"في Safari: مشاركة > إضافة إلى الشاشة الرئيسية. في Chrome: استخدم قائمة المتصفح."},
    ],
    names:{FWC:"خاص كأس العالم",MEX:"المكسيك",RSA:"جنوب أفريقيا",KOR:"كوريا الجنوبية",CZE:"التشيك",CAN:"كندا",BIH:"البوسنة والهرسك",QAT:"قطر",SUI:"سويسرا",BRA:"البرازيل",MAR:"المغرب",HAI:"هايتي",SCO:"اسكتلندا",USA:"الولايات المتحدة",PAR:"باراغواي",AUS:"أستراليا",TUR:"تركيا",GER:"ألمانيا",CUW:"كوراساو",CIV:"كوت ديفوار",ECU:"الإكوادور",NED:"هولندا",JPN:"اليابان",SWE:"السويد",TUN:"تونس",BEL:"بلجيكا",EGY:"مصر",IRN:"إيران",NZL:"نيوزيلندا",ESP:"إسبانيا",CPV:"الرأس الأخضر",KSA:"السعودية",URU:"أوروغواي",FRA:"فرنسا",SEN:"السنغال",IRQ:"العراق",NOR:"النرويج",ARG:"الأرجنتين",ALG:"الجزائر",AUT:"النمسا",JOR:"الأردن",POR:"البرتغال",COD:"الكونغو الديمقراطية",UZB:"أوزبكستان",COL:"كولومبيا",ENG:"إنجلترا",CRO:"كرواتيا",GHA:"غانا",PAN:"بنما",CC:"كوكا كولا",ES:"ملصقات النجوم"}
  },
});


const n20=(p)=>Array.from({length:20},(_,i)=>`${p}${i+1}`);
const TEAMS={
  FWC:{flag:"🏆",color:"#F59E0B",stickers:["00",...Array.from({length:19},(_,i)=>`FWC${i+1}`)]},
  MEX:{flag:"🇲🇽",color:"#006847",stickers:n20("MEX")},
  RSA:{flag:"🇿🇦",color:"#007A4D",stickers:n20("RSA")},
  KOR:{flag:"🇰🇷",color:"#CD2E3A",stickers:n20("KOR")},
  CZE:{flag:"🇨🇿",color:"#D7141A",stickers:n20("CZE")},
  CAN:{flag:"🇨🇦",color:"#FF0000",stickers:n20("CAN")},
  BIH:{flag:"🇧🇦",color:"#003DA5",stickers:n20("BIH")},
  QAT:{flag:"🇶🇦",color:"#8D1B3D",stickers:n20("QAT")},
  SUI:{flag:"🇨🇭",color:"#FF0000",stickers:n20("SUI")},
  BRA:{flag:"🇧🇷",color:"#009C3B",stickers:n20("BRA")},
  MAR:{flag:"🇲🇦",color:"#C1272D",stickers:n20("MAR")},
  HAI:{flag:"🇭🇹",color:"#00209F",stickers:n20("HAI")},
  SCO:{flag:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",color:"#003DA5",stickers:n20("SCO")},
  USA:{flag:"🇺🇸",color:"#B22234",stickers:n20("USA")},
  PAR:{flag:"🇵🇾",color:"#D52B1E",stickers:n20("PAR")},
  AUS:{flag:"🇦🇺",color:"#00008B",stickers:n20("AUS")},
  TUR:{flag:"🇹🇷",color:"#E30A17",stickers:n20("TUR")},
  GER:{flag:"🇩🇪",color:"#1a1a1a",stickers:n20("GER")},
  CUW:{flag:"🇨🇼",color:"#003DA5",stickers:n20("CUW")},
  CIV:{flag:"🇨🇮",color:"#F77F00",stickers:n20("CIV")},
  ECU:{flag:"🇪🇨",color:"#FFD100",stickers:n20("ECU")},
  NED:{flag:"🇳🇱",color:"#FF6600",stickers:n20("NED")},
  JPN:{flag:"🇯🇵",color:"#BC002D",stickers:n20("JPN")},
  SWE:{flag:"🇸🇪",color:"#006AA7",stickers:n20("SWE")},
  TUN:{flag:"🇹🇳",color:"#E70013",stickers:n20("TUN")},
  BEL:{flag:"🇧🇪",color:"#EF3340",stickers:n20("BEL")},
  EGY:{flag:"🇪🇬",color:"#CE1126",stickers:n20("EGY")},
  IRN:{flag:"🇮🇷",color:"#239F40",stickers:n20("IRN")},
  NZL:{flag:"🇳🇿",color:"#00247D",stickers:n20("NZL")},
  ESP:{flag:"🇪🇸",color:"#AA151B",stickers:n20("ESP")},
  CPV:{flag:"🇨🇻",color:"#003893",stickers:n20("CPV")},
  KSA:{flag:"🇸🇦",color:"#006C35",stickers:n20("KSA")},
  URU:{flag:"🇺🇾",color:"#5EB6E4",stickers:n20("URU")},
  FRA:{flag:"🇫🇷",color:"#002395",stickers:n20("FRA")},
  SEN:{flag:"🇸🇳",color:"#00853F",stickers:n20("SEN")},
  IRQ:{flag:"🇮🇶",color:"#CE1126",stickers:n20("IRQ")},
  NOR:{flag:"🇳🇴",color:"#EF2B2D",stickers:n20("NOR")},
  ARG:{flag:"🇦🇷",color:"#74ACDF",stickers:n20("ARG")},
  ALG:{flag:"🇩🇿",color:"#006233",stickers:n20("ALG")},
  AUT:{flag:"🇦🇹",color:"#ED2939",stickers:n20("AUT")},
  JOR:{flag:"🇯🇴",color:"#007A3D",stickers:n20("JOR")},
  POR:{flag:"🇵🇹",color:"#006600",stickers:n20("POR")},
  COD:{flag:"🇨🇩",color:"#007FFF",stickers:n20("COD")},
  UZB:{flag:"🇺🇿",color:"#1EB53A",stickers:n20("UZB")},
  COL:{flag:"🇨🇴",color:"#d4a800",stickers:n20("COL")},
  ENG:{flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",color:"#CF142B",stickers:n20("ENG")},
  CRO:{flag:"🇭🇷",color:"#FF0000",stickers:n20("CRO")},
  GHA:{flag:"🇬🇭",color:"#006B3F",stickers:n20("GHA")},
  PAN:{flag:"🇵🇦",color:"#DA121A",stickers:n20("PAN")},
  CC:{flag:"🥤",color:"#F40009",stickers:["CC1","CC2","CC3","CC4","CC5","CC6","CC7","CC8","CC9","CC10","CC11","CC12","CC13","CC14"]},
  ES:{flag:"⭐",color:"#7C3AED",stickers:["ES_ARG","ES_BEL","ES_BRA","ES_CAN","ES_COL","ES_CRO","ES_ECU","ES_EGY","ES_ENG","ES_FRA","ES_GER","ES_KOR","ES_MEX","ES_MAR","ES_NED","ES_NOR","ES_POR","ES_ESP","ES_URU","ES_USA"]},
};

const ALL_STICKERS=Object.values(TEAMS).flatMap(t=>t.stickers);

function encode(col){
  const bits=ALL_STICKERS.map(s=>Math.min(col[s]||0,3));
  const bytes=[];
  for(let i=0;i<bits.length;i+=4){let b=0;for(let j=0;j<4;j++)b|=((bits[i+j]||0)&3)<<(j*2);bytes.push(b);}
  return btoa(String.fromCharCode(...bytes)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
}
function decode(enc){
  try{
    const bytes=atob(enc.replace(/-/g,"+").replace(/_/g,"/")).split("").map(c=>c.charCodeAt(0));
    const bits=[];bytes.forEach(b=>{for(let j=0;j<4;j++)bits.push((b>>(j*2))&3);});
    const col={};ALL_STICKERS.forEach((s,i)=>{if(bits[i]!==undefined&&bits[i]>0)col[s]=bits[i];});return col;
  }catch{return{};}
}

function getStats(col){
  let total=0,have=0,spareCount=0;
  Object.values(TEAMS).forEach(t=>t.stickers.forEach(s=>{
    total++;const v=col[s]||0;
    if(v>=1)have++;if(v>=2)spareCount+=(v-1);
  }));
  return{total,have,spareCount,missing:total-have};
}

// ─── CHIP ────────────────────────────────────────────────────────────────────
function Chip({id,state,onToggle,readonly}){
  const th=useTheme();
  const cfgs=[th.chipMissing,th.chipHave,th.chipSpare,th.chipSpare];
  const cfg=cfgs[Math.min(state||0,3)];
  const spareCount=state>=2?state-1:0;
  return(
    <button onClick={()=>!readonly&&onToggle(id)} style={{
      background:cfg.bg,color:cfg.text,border:`1.5px solid ${cfg.border}`,
      borderRadius:8,fontSize:11,fontFamily:"DM Mono,monospace",fontWeight:500,
      padding:"7px 6px",cursor:readonly?"default":"pointer",
      minWidth:44,textAlign:"center",transition:"all 0.12s",lineHeight:1,userSelect:"none",position:"relative",
    }}
    onMouseEnter={e=>{if(!readonly){e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow=`0 3px 8px ${cfg.border}55`;}}}
    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="none";}}
    >
      {id}
      {spareCount>0&&<span style={{position:"absolute",top:-5,right:-5,background:"#F59E0B",color:"#fff",fontSize:8,fontFamily:"Outfit,sans-serif",fontWeight:800,borderRadius:99,padding:"1px 4px",lineHeight:1,minWidth:14,textAlign:"center"}}>{spareCount}x</span>}
    </button>
  );
}

// ─── STICKER PLAYER DATA ─────────────────────────────────────────────────────
const STICKER_NAMES = {
  ALG: [null,'WE ARE ALGERIA','ALEXIS GUENDOUZ','RAMY BENSEBAINI','YOUCEF ATAL','RAYAN AÏT-NOURI','MOHAMED AMINE TOUGAI','AÏSSA MANDI','ISMAËL BENNACER','HOUSSEM AOUAR','HICHAM BOUDAOUI','RAMIZ ZERROUKI','NABIL BENTALEB','11','FARÈS CHAÏBI','RIYAD MAHREZ','SAÏD BENRAHMA','ANIS HADJ MOUSSA','AMINE GOUIRI','BAGHDAD BOUNEDJAH','MOHAMMED AMOURA'],
  ARG: [null,'WE ARE ARGENTINA','EMILIANO MARTÍNEZ','NAHUEL MOLINA','CRISTIAN ROMERO','NICOLÁS OTAMENDI','NICOLÁS TAGLIAFICO','LEONARDO BALERDI','ENZO FERNÁNDEZ','ALEXIS MAC ALLISTER','RODRIGO DE PAUL','EXEQUIEL PALACIOS','LEANDRO PAREDES','11','NICO PAZ','FRANCO MASTANTUONO','NICO GONZÁLEZ','LIONEL MESSI','LAUTARO MARTÍNEZ','JULIÁN ÁLVAREZ','GIULIANO SIMEONE'],
  AUS: [null,'WE ARE AUSTRALIA','MATHEW RYAN','JOE GAUCI','HARRY SOUTTAR','ALESSANDRO CIRCUATI','JORDAN BOS','AZIZ BEHICH','CAMERON BURGESS','LEWIS MILLER','MILOS DEGENEK','JACKSON IRVINE','RILEY MCGREE','11','AIDEN O\'NEILL','CONNOR METCALFE','PATRICK VAZBEK','CRAIG GOODWIN','KUSINI YENGI','NESTORY IRANKUNDA','MOHAMED TOURÉ'],
  AUT: [null,'WE ARE AUSTRIA','ALEXANDER SCHLAGER','PATRICK PENTZ','DAVID ALABA','KEVIN DANSO','PHILIPP LIENHART','STEFAN POSCH','PHILLIPP MWENE','ALEXANDER PRASS','XAVER SCHLAGER','MARCEL SABITZER','KONRAD LAIMER','11','FLORIAN GRILLITSCH','NICOLAS SEIWALD','ROMANO SCHMID','PATRICK WIMMER','CHRISTOPH BAUMGARTNER','MICHAEL GREGORITSCH','MARKO ARNAUTOVIĆ'],
  BEL: [null,'WE ARE BELGIUM','THIBAUT COURTOIS','ARTHUR THEATE','TIMOTHY CASTAGNE','ZENO DEBAST','BRANDON MECHELE','MAXIM DE CUYPER','THOMAS MEUNIER','YOURI TIELEMANS','AMADOU ONANA','NICOLAS RASKIN','ALEXIS SAELEMAEKERS','11','HANS VANAKEN','KEVIN DE BRUYNE','JEREMY DOKU','CHARLES DE KETELAERE','LEANDRO TROSSARD','LOIS OPENDA','ROMELU LUKAKU'],
  BIH: [null,'WE ARE BOSNIA-HERZEGOVINA','NIKOLA VASILJ','AMAR DEDIĆ','SEAD KOLAŠINAC','TARIK MUHAREMOVIĆ','NIHAD MUJAKIĆ','NIKOLA KATIĆ','AMIR HADŽIAHMETOVIĆ','BENJAMIN TAHIROVIĆ','ARMIN GIGOVIĆ','IVAN ŠUNJIĆ','IVAN BAŠIĆ','11','DŽENIS BURNIĆ','ESMIR BAJRAKTAREVIĆ','AMAR MEMIĆ','ERMEDIN DEMIROVIĆ','EDIN DŽEKO','SAMED BAŽDAR','HARIS TABAKOVIĆ'],
  BRA: [null,'WE ARE BRAZIL','ALISSON','BENTO','MARQUINHOS','ÉDER MILITÃO','GABRIEL MAGALHÃES','DANILO','WESLEY','LUCAS PAQUETÁ','CASEMIRO','BRUNO GUIMARÃES','LUIZ HENRIQUE','11','VINÍCIUS JÚNIOR','RODRYGO','JOÃO PEDRO','MATHEUS CUNHA','GABRIEL MARTINELLI','RAPHINHA','ESTÊVÃO'],
  CAN: [null,'WE ARE CANADA','DAYNE ST. CLAIR','ALPHONSO DAVIES','ALISTAIR JOHNSTON','SAMUEL ADEKUGBE','RICHIE LARYEA','DEREK CORNELIUS','MOÏSE BOMBITO','KAMAL MILLER','STEPHEN EUSTÁQUIO','ISMAËL KONÉ','JONATHAN OSORIO','11','JACOB SHAFFELBURG','MATHIEU CHOINIÈRE','NIKO SIGUR','TAJON BUCHANAN','LIAM MILLAR','CYLE LARIN','JONATHAN DAVID'],
  CIV: [null,'WE ARE IVORY COAST','YAHIA FOFANA','GHISLAIN KONAN','WILFRIED SINGO','ODILON KOSSOUNOU','EVAN NDICKA','WALLY BOLY','EMMANUEL AGBADOU','OUSMANE DIOMANDE','FRANCK KESSIÉ','SEKO FOFANA','IBRAHIM SANGARÉ','11','JEAN-PHILIPPE GBAMIN','AMAD DIALLO','SÉBASTIEN HALLER','SIMON ADINGRA','YAN DIOMANDE','EVANN GUESSAND','OUMAR DIAKITÉ'],
  COD: [null,'WE ARE DR CONGO','LIONEL MPASI','AARON WAN-BISSAKA','AXEL TUANZEBE','ARTHUR MASUAKU','CHANCEL MBEMBA','JORIS KAYEMBE','CHARLES PICKEL','NGAL\'AYEL MUKAU','EDO KAYEMBE','SAMUEL MOUTOUSSAMY','NOAH SADIKI','11','THÉO BONGONDA','MESCHACK ELIA','YOANE WISSA','BRIAN CIPENGA','FISTON MAYELE','CÉDRIC BAKAMBU','NATHANAËL MBUKU'],
  COL: [null,'WE ARE COLOMBIA','CAMILO VARGAS','DAVID OSPINA','DAVINSON SÁNCHEZ','YERRY MINA','DANIEL MUÑOZ','JOHAN MOJICA','JHON LUCUMÍ','SANTIAGO ARIAS','JEFFERSON LERMA','KEVIN CASTAÑO','RICHARD RÍOS','11','JAMES RODRÍGUEZ','JUAN FERNANDO QUINTERO','JORGE CARRASCAL','JHON ARIAS','JHON CÓRDOBA','LUIS SUÁREZ','LUIS DÍAZ'],
  CPV: [null,'WE ARE CAPE VERDE','VOZINHA','LOGAN COSTA','PICO','DINIEY','STEVEN MOREIRA','WAGNER PINA','JOÃO PAULO','YANNICK SEMEDO','KEVIN PINA','PATRICK ANDRADE','JAMIRO MONTEIRO','11','DEROY DUARTE','GARRY RODRIGUES','JOVANE CABRAL','RYAN MENDES','DAILON LIVRAMENTO','WILLY SEMEDO','BEBÉ'],
  CRO: [null,'WE ARE CROATIA','DOMINIK LIVAKOVIĆ','DUJE ĆALETA-CAR','JOŠKO GVARDIOL','JOSIP STANIŠIĆ','LUKA VUŠKOVIĆ','JOSIP ŠUTALO','KRISTIJAN JAKIĆ','LUKA MODRIĆ','MATEO KOVAČIĆ','MARTIN BATURINA','LOVRO MAJER','11','MARIO PAŠALIĆ','PETAR SUČIĆ','IVAN PERIŠIĆ','MARCO PAŠALIĆ','ANTE BUDIMIR','ANDREJ KRAMARIĆ','FRANJO IVANOVIĆ'],
  CUW: [null,'WE ARE CURAÇAO','ELOY ROOM','ARMANDO OBISPO','SHEREL FLORANUS','JURIËN GAARI','JOSHUA BRENET','ROSHON VAN EIJM_A','SHURANDY SAMBO','LIVANO COMENENCIA','GODFRIED ROEMERATOE','JUNINHO BACUNA','LEANDRO BACUNA','11','TAHITH CHONG','KENJI GORRÉ','JEARL MARGARITHA','JÜRGEN LOCADIA','JEREMY ANTONISSE','GERVANE KASTANEER','SONTJE HANSEN'],
  CZE: [null,'WE ARE CZECHIA','MATĚJ KOVÁŘ','JINDŘICH STANĚK','LADISLAV KREJČÍ','VLADIMÍR COUFAL','JAROSLAV ZELENÝ','TOMÁŠ HOLEŠ','DAVID ZIMA','MICHAL SADÍLEK','LUKÁŠ PROVOD','LUKÁŠ ČERV','TOMÁŠ SOUČEK','11','PAVEL ŠULC','MATĚJ VYDRA','VASIL KUŠEJ','TOMÁŠ CHORÝ','VÁCLAV ČERNÝ','ADAM HLOŽEK','PATRIK SCHICK'],
  ECU: [null,'WE ARE ECUADOR','HERNNAN GALÍNDEZ','GONZALO VALLE','PIERO HINCAPIÉ','PERVIS ESTUPIÑÁN','WILLIAN PACHO','ANGELO PRECIADO','JOEL ORDÓÑEZ','MOISÉS CAICEDO','ALAN FRANCO','KENDRY PÁEZ','PEDRO VITE','11','JOHN YEBOAH','LEONARDO CAMPANA','GONZALCO PLATA','NILSON ANGULO','ALAN MINDA','KEVIN RODRÍGUEZ','ENNER VALENCIA'],
  EGY: [null,'WE ARE EGYPT','MOHAMED ELSHENAWY','MOHAMED HANY','MOHAMED HAMDY','YASSER IBRAHIM','KHALED SOBHI','RAMY RABIA','HOSSAM ABDELMAGUID','AHMED FATOUH','MARWAN ATTIA','ZIZO','HAMDY FATHY','11','MOHANAD LASHEEN','EMAM ASHOUR','OSAMA FAISAL','MOHAMED SALAH','MOSTAFA MOHAMED','TREZEGUET','OMAR MARMOUSH'],
  ENG: [null,'WE ARE ENGLAND','JORDAN PICKFORD','JOHN STONES','MARC GUÉHI','EZRI KONSA','TRENT ALEXANDER-ARNOLD','REECE JAMES','DAN BURN','JORDAN HENDERSON','DECLAN RICE','JUDE BELLINGHAM','COLE PALMER','11','MORGAN ROGERS','ANTHONY GORDON','PHIL FODEN','BUKAYO SAKA','HARRY KANE','MARCUS RASHFORD','OLLIE WATKINS'],
  ESP: [null,'WE ARE SPAIN','UNAI SIMÓN','ROBIN LE NORMAND','AYMERIC LAPORTE','DEAN HUIJSEN','PEDRO PORRO','DANI CARVAJAL','MARC CUCURELLA','MARTÍN ZUBIMENDI','RODRI','PEDRI','FABIÁN RUIZ','11','MIKEL MERINO','LAMINE YAMAL','DANI OLMO','NICO WILLIAMS','FERRAN TORRES','ÁLVARO MORATA','MIKEL OYARZABAL'],
  FRA: [null,'WE ARE FRANCE','MIKE MAIGNAN','THÉO HERNÁNDEZ','WILLIAM SALIBA','JULES KOUNDÉ','IBRAHIMA KONATÉ','DAYOT UPAMECANO','LUCAS DIGNE','AURÉLIEN TCHOUAMÉNI','EDUARDO CAMAVINGA','MANU KONÉ','ADRIEN RABIOT','11','MICHAEL OLISE','OUSMANE DEMBÉLÉ','BRADLEY BARCOLA','DÉSIRÉ DOUÉ','KINGSLEY COMAN','HUGO EKITIKÉ','KYLIAN MBAPPÉ'],
  GER: [null,'WE ARE GERMANY','MARC-ANDRÉ TER STEGEN','JONATHAN TAH','DAVID RAUM','NICO SCHLOTTERBECK','ANTONIO RÜDIGER','WALDEMAR ANTON','RIDLE BAKU','MAXIMILIAN MITTELSTÄDT','JOSHUA KIMMICH','FLORIAN WIRTZ','FELIX NMECHA','11','LEON GORETZKA','JAMAL MUSIALA','SERGE GNABRY','KAI HAVERTZ','LEROY SANÉ','KARIM ADEYEMI','NICK WOLTEMADE'],
  GHA: [null,'WE ARE GHANA','LAWRENCE ATI ZIGI','TARIO LAMPTEY','MOHAMMED SALISU','ALIDU SEIDU','ALEXANDER DJIKU','GIDEON MENSAH','CALEB VIRENKYI','ABDUL ISSAHAKU FATAWU','THOMAS PARTEY','SALIS ABDUL SAMED','KAMALDEEN SULEMANA','11','MOHAMMED KUDUS','IÑAKI WILLIAMS','JORDAN AYEW','ANDRÉ AYEW','JOSEPH PAINTSIL','OSMAN BUKARI','ANTOINE SEMENYO'],
  HAI: [null,'WE ARE HAITI','JOHNY PLACIDE','CARLENS ARCUS','MARTIN EXPÉRIENCE','JEAN-KÉVIN DUVERNE','RICARDO ADÉ','DUKE LACROIX','GARVEN METUSALA','HANNES DELCROIX','LEVERTON PIERRE','DANLEY JEAN JACQUES','JEAN-RICNER BELLEGARDE','11','CHRISTOPHER ATTYS','DERRICK ETIENNE JR.','JOSUÉ CASIMIR','RUBEN PROVIDENCE','DUCKENS NAZON','LOUICIUS DEEDSON','FRANTZDY PIERROT'],
  IRN: [null,'WE ARE IRAN','ALIREZA BEIRANVAND','MORTEZA POURALIGANJI','EHSAN HAJSAFI','MILAD MOHAMMADI','SHOJAE KHALILZADEH','RAMIN REZAEIAN','HOSSEIN KANAANI','SADEGH MOHARRAMI','SALEH HARDANI','SAEED EZATOLAHI','SAMAN GHODDOS','11','OMID NOORAFKAN','ROOZBEH CHESHMI','MOHAMMAD MOHEBI','SARDAR AZNOUN','MEHDI TAREMI','ALIREZA JAHANBAKHSH','ALI GHOLIZADEH'],
  IRQ: [null,'WE ARE IRAQ','JALAL HASSAN','REBIN SULAKA','HUSSEIN ALI','AKAM HASHEM','MERCHAS DOSKI','ZAID TAHSEEN','MANAF YOUNIS','ZIDANE IQBAL','AMIR AL-AMMARI','IBRAHIM BAYESH','ALI JASIM','11','YOUSSEF AMYN','AIMAR SHER','MARKO FARJI','OSAMA RASHID','ALI AL-HAMADI','AYMEN HUSSEIN','MOHANAD ALI'],
  JOR: [null,'WE ARE JORDAN','YAZEED ABULAILA','IHSAN HADDAD','MOHAMMAD ABU HASHISH','YAZAN AL-ARAB','ABDALLAH NASIB','SALEM AL-AJAALIN','MOHAMMAD ABU AL-NADI','IBRAHIM SADEH','NIZAR AL-RASHDAN','NOOR AL-RAWABDEH','MOHANNAD ABU TAHA','11','AMER JAMOUS','MOUSA AL-TAAMARI','YAZAN AL-NAIMAT','MAHMOUD AL-MARDI','ALI OLWAN','MOHAMMAD ABU ZRAYQ','IBRAHIM SABRA'],
  JPN: [null,'WE ARE JAPAN','ZION SUZUKI','HENRY HEROKI MOCHIZUKI','AYUMU SEKO','JUNNOSUKE SUZUKI','SHOGO TANIGUCHI','TSUYOSHI WATANABE','KAISHU SANO','YUKI SOMA','AO TANAKA','DAICHI KAMADA','TAKEFUSA KUBO','11','RITSU DOAN','KEITO NAKAMURA','TAKUMI MINAMINO','SHUTO MACHINO','JUNYA ITO','KOKI OGAWA','AYASE UEDA'],
  KOR: [null,'WE ARE SOUTH KOREA','HYEONWOO JO','SEUNGGYU KIM','MINJAE KIM','YUMIN CHO','YOUNGWOO SEOL','HANBEOM LEE','TAESEOK LEE','INBEOM HWANG','JAESUNG LEE','INBEOM HWANG','KANGIN LEE','11','SEUNGHO PAIK','JENS CASTROP','DONGGYEONG LEE','GUESUNG CHO','HEUNGMIN SON','HEECHAN HWANG','HYEONGYU OH'],
  KSA: [null,'WE ARE SAUDI ARABIA','NAWAF ALAQIDI','ABDULRAHMAN ALSANBI','SAUD ABDULHAMID','NAWAF BUWASHL','JEHAD THIKRI','MOTEB ALHARBI','HASSAN ALTAMBAKTI','MUSAB ALJUWAYR','ZIYAD ALJOHANI','ABDULLAH ALKHAIBARI','NASSER ALDAWSARI','11','SALEH ALSHAMRANI','MARWAN ALSAHAFI','SALEM ALDAWSARI','ABDULRAHMAN ALOBOUD','FERAS ALBRIKAN','SALEH ALSHEHRI','ABDULLAH ALHAMDAN'],
  MAR: [null,'WE ARE MOROCCO','YASSINE BOUNOU','MUNIR EL KAJOUI','ACHRAF HAKIMI','NOUSSAIR MAZRAOUI','NAYEF AGUERD','ROMAIN SAÏSS','JAWAD EL YAMIQ','ADAM MASINA','SOFYAN AMRABAT','AZZEDINE OUNAHI','ELIESSE BEN SEGHIR','11','BILAL EL KHANNOUSS','ISMAEL SAIBARI','YOUSSEF EN-NESYRI','ABDE EZZALZOULI','SOFIANE RAHIMI','BRAHIM DÍAZ','AYOUB EL KAABI'],
  MEX: [null,'WE ARE MEXICO','LUIS MALAGÓN','JOHAN VÁSQUEZ','JORGE SÁNCHEZ','CÉSAR MONTES','JESÜS GALLARDO','ISRAEL REYES','DIEGO LAINEZ','CARLOS RODRÍGUEZ','EDSON ÁLVAREZ','ORBELÍN PINEDA','MARCEL RUIZ','11','ERICK SÁNCHEZ','HIRVING LOZANO','SANTIAGO GIMÉNEZ','RAÚL JIMÉNEZ','ALEXIS VEGA','ROBERTO ALVARADO','CÉSAR HUERTA'],
  NED: [null,'WE ARE NETHERLANDS','BART VERBRUGGEN','VIRGIL VAN DIJK','MICKY VAN DE VEN','JURRIËN TIMBER','DENZEL DUMFRIES','NATHAN AKÉ','JEREMIE FRIMPONG','JAN PAUL VAN HECKE','TIJJANI REIJNDERS','RYAN GRAVENBERCH','TEUN KOOPMEINERS','11','FRENKIE DE JONG','XAVI SIMONS','JUSTIN KLUIVERT','MEMPHIS DEPAY','DONYELL MALEN','WOUT WEGHORST','CODY GAKPO'],
  NOR: [null,'WE ARE NORWAY','ØRJAN NYLAND','JULIAN RYERSON','LEO ØSTIGÅRD','KRISTOFFER VASSBAKK AJER','MARCUS HOLMGREN PEDERSEN','DAVID MØLLER WOLFE','TORBJØRN HEGGEM','MORTEN THORSBY','MARTIN ØDEGAARD','SANDER BERGE','ANDREAS SCHJELDERUP','11','PATRICK BERG','ERLING HAALAND','ALEXANDER SØRLOTH','ARON DØNNUM','JØRGEN STRAND LARSEN','ANTONIO NUSA','OSCAR BOBB'],
  NZL: [null,'WE ARE NEW ZEALAND','MAX CROCOMBE','ALEX PAULSEN','MICHAEL BOXALL','LIBERATO CACACE','TIM PAYNE','TYLER BINDON','FRANCIS DE VRIES','FINN SURMAN','JOE BELL','SARPREET SINGH','RYAN THOMAS','11','MATTHEW GARBETT','MARKO STAMENIC','BEN OLD','CHRIS WOOD','ELIJAH JUST','CALLUM MCCOWATT','KOSTA BARBAROUSES'],
  PAN: [null,'WE ARE PANAMA','ORLANDO MOSQUERA','LUIS MEJÍA','FIDEL ESCOBAR','ANDRÉS ANDRADE','MICHAEL AMIR MURILLO','ERIC DAVIS','JOSÉ CÓRDOBA','CÉSAR BLACKMAN','CRISTIAN MARTÍNEZ','ANÍBAL GODOY','ADALBERTO CARRASQUILLA','11','ÉDGAR BÁRCENAS','CARLOS HARVEY','ISMAEL DÍAZ','JOSÉ FAJARDO','CECILIO WATERMAN','JOSÉ LUIS RODRÍGUEZ','ALBERTO QUINTERO'],
  PAR: [null,'WE ARE PARAGUAY','ROBERTO FERNÁNDEZ','ORLANDO GILL','GUSTAVO GOMÉZ','FABIÁN BALBUENA','JUAN JOSÉ CÁCERES','OMAR ALDERETE','JÚNIOR ALONSO','MATHÍAS VILLASANTI','DIEGO GÓMEZ','DAMIÁN BOBADILLA','ANDRÉS CUBAS','11','MATÍAS GALARZA FONDA','JULIO ENCISO','ALEJANDRO ROMERO GAMARRA','MIGUEL ALMIRÓN','RAMÓN SOSA','ÁNGEL ROMERO','ANTONIO SANABRIA'],
  POR: [null,'WE ARE PORTUGAL','DIOGO COSTA','JOSÉ SÁ','RÚBEN DIAS','JOÃO CANCELO','DIOGO DALOT','NUNO MENDES','GONÇALO INÁCIO','BERNARDO SILVA','BRUNO FERNANDES','RÚBEN NEVES','VITINHA','11','JOÃO NEVES','CRISTIANO RONALDO','FRANCISCO TRINCÃO','JOÃO FÉLIX','GONÇALO RAMOS','PEDRO NETO','RAFAEL LEÃO'],
  QAT: [null,'WE ARE QATAR','MESHAAL BARSHAM','SULTAN ALBRAKE','LUCAS MENDES','HOMAM AHMED','BOUALEM KHOUKHI','PEDRO MIGUEL','TAREK SALMAN','MOHAMMED MANNAI','KARIM BOUDIAF','ASSIM MADIBO','HAMED FATEHI','11','MOHAMMED WAAD','ABDULAZIZ HATEM','HASSAN AL-HAYDOS','EDMILSON JUNIOR','AKRAM HASSAN AFIF','AHMED AL-GANEHI','ALMOEZ ALI'],
  RSA: [null,'WE ARE SOUTH AFRICA','RONWEN WILLIAMS','SIPHO CHAINE','AUBREY MODIBA','SAMUKELE KABINI','MBEKEZELI MBOKAZI','KHULISO NDAMANE','SIYABONGA NGEZANA','KHULISO MUDAU','NKOSINATHI SIBISI','TEBOHO MOKOENA','THALENTE MBATHA','11','BATHUSI AUBAAS','VAYA SITHOLE','SIPHO MBULE','LYLE FOSTER','IQRAAM RAYNERS','MDUDUZI NKOTA','OSWIN APPOLLIS'],
  SCO: [null,'WE ARE SCOTLAND','ANGUS GUNN','JACK HENDRY','KIERAN TIERNEY','AARON HICKEY','ANDREW ROBERTSON','SCOTT MCKENNA','JOHN SOUTTAR','ANTHONY RALSTON','GRANT HANLEY','SCOTT MCTOMINAY','BILLY GILMOUR','11','LEWIS FERGUSON','RYAN CHRISTIE','KENNY MCLEAN','JOHN MCGINN','LYNDON DYKES','CHÉ ADAMS','BEN GANNON-DOAK'],
  SEN: [null,'WE ARE SENEGAL','ÉDOUARD MENDY','YEHVANN DIOUF','MOUSSA NIAKHATÉ','ABDOULAYE SECK','ISMAÏL JAKOBS','EL HADJI MALICK DIOUF','KALIDOU KOULIBALY','IDRISSA GANA GUEYE','PAPE MATAR SARR','PAPE GUEYE','HABIB DIARRA','11','LAMINE CAMARA','SADIO MANÉ','ISMAÏLA SARR','BOULAYE DIA','ILIMAN NDIAYE','NICOLAS JACKSON','KREPIN DIATTA'],
  SUI: [null,'WE ARE SWITZERLAND','GREGOR KOBEL','YVON MVOGO','MANUEL AKANJI','RICARDO RODRÍGUEZ','NICO ELVEDI','AURÈLE AMENDA','SILVAN WIDMER','GRANIT XHAKA','DENIS ZAKARIA','REMO FREULER','FABIAN RIEDER','11','ARDON JASHARI','JOHAN MANZAMBI','MICHEL AEBISCHER','BREEL EMBOLO','RUBEN VARGAS','DAN NDOYE','ZEKI AMDOUNI'],
  SWE: [null,'WE ARE SWEDEN','VIKTOR JOHANSSON','ISAK HIEN','GABRIEL GUDMUNDSSON','EMIL HOLM','VICTOR NILSSON LINDELÖF','GUSTAF LAGERBIELKE','LUCAS BERGVALL','HUGO LARSSON','JESPER KARLSTRÖM','YASIN AYARI','MATTIAS SVANBERG','11','DANIEL SVENSSON','KEN SEMA','ROONY BARDGHJI','DEJAN KULUSEVSKI','ANTHONY ELANGA','ALEXANDER ISAK','VIKTOR GYÖKERES'],
  TUN: [null,'WE ARE TUNISIA','BECHIR BEN SAÏD','AYMEN DAHMEN','YAN VALERY','MONTASSAR TALBI','YASSINE MERIAH','ALI ABDI','DYLAN BRONN','ELLYES SKHIRI','AÏSSA LAÏDOUNI','FERJANI SASSI','MOHAMED ALI BEN ROMDHANE','11','HANNIBAL MEJBRI','ELIAS ACHOURI','ELIAS SAAD','HAZEM MASTOURI','ISMAËL GHARBI','SAYFALLAH LTAIEF','NAÏM SLITI'],
  TUR: [null,'WE ARE TURKEY','UĞURCAN ÇAKIR','MERT MÜLDÜR','ZEKİ ÇELİK','ABDÜLKERİM BARDAKCI','ÇAĞLAR SÖYÜNCÜ','MERİH DEMİRAL','FERDİ KADIOĞLU','KAAN AYHAN','İSMAİL YÜKSEK','HAKAN ÇALHANOĞLU','ORKUN KÖKÇÜ','11','ARDA GÜLER','İRFAN CAN KAHVECİ','YUNUS AKGÜN','CAN UZUN','BARIŞ ALPER YILMAZ','KEREM AKTÜRKOĞLU','KENAN YILDIZ'],
  URU: [null,'WE ARE URUGUAY','SERGIO ROCHET','SANTIAGO MELE','RONALD ARAÚJO','JOSÉ MARÍA GIMÉNEZ','SEBASTIÁN CÁCERES','MATHÍAS OLIVERA','GUILLERMO VARELA','NAHITAN NÁNDEZ','FEDERICO VALVERDE','GIORGIAN DE ARRASCAETA','RODRIGO BENTANCUR','11','MANUEL UGARTE','NICOLÁS DE LA CRUZ','MAXI ARAÚJO','DARWIN NÚÑEZ','FEDERICO VIÑAS','RODRIGO AGUIRRE','FACUNDO PELLISTRI'],
  USA: [null,'WE ARE USA','MATT FREESE','CHRIS RICHARDS','TIM REAM','MARK MCKENZIE','TIM REAM','ANTONEE ROBINSON','TYLER ADAMS','TANNER TESSMANN','WESTON MCKENNIE','CRISTIAN ROLDAN','TIMOTHY WEAH','11','DIEGO LUNA','MALIK TILLMAN','CHRISTIAN PULISIC','BRENDEN AARONSON','RICARDO PEPI','HAJI WRIGHT','FOLARIN BALOGUN'],
  UZB: [null,'WE ARE UZBEKISTAN','UTKIR VUSUPOV','FAIRUKH SAYFIEV','SHERZOD NASRULLAEV','UMAR ESHMURODOV','HUSNIDDIN ALIQULOV','RUSTAM ASHURMATOV','KHOJAKBAR ALIJONOV','ABDUKODIR KHUSANOV','ODILJON HAMROBEKOV','OTABEK SHUKUROV','JAMSHID ISKANDEROV','11','AZIZBEK TURGUNBOEV','KHOJIMAT ERKINOV','ELDOR SHOMURODOV','OSTON URUNOV','JALOLIDDIN MASHARIPOV','IGOR SERGEEV','ABBOSBEK FAYZULLAEV'],
};

// ─── ALBUM PAGE POPUP ────────────────────────────────────────────────────────
function AlbumPagePopup({tKey,data,col,onToggle,t,onClose,readonly}){
  const th=useTheme();
  const names=STICKER_NAMES[tKey]||[];
  const stickers=data.stickers; // e.g. ["MEX1","MEX2",...]

  // Get sticker id by number
  const sid=(n)=>stickers[n-1]||null;
  const state=(n)=>{const s=sid(n);return s?col[s]||0:0;};

  const adjust=(n,delta)=>{
    const s=sid(n);if(!s||readonly)return;
    const cur=col[s]||0;
    const next=Math.max(0,cur+delta);
    if(next===0){onToggle(s,0);}else{onToggle(s,next);}
  };

  // Color per state
  const cardColor=(n)=>{
    const v=state(n);
    if(v===0)return{bg:th.card,border:th.border,numColor:th.textMuted,nameColor:th.textFaint};
    if(v===1)return{bg:th.chipHave.bg,border:th.chipHave.border,numColor:th.chipHave.text,nameColor:th.chipHave.text};
    return{bg:th.chipSpare.bg,border:th.chipSpare.border,numColor:th.chipSpare.text,nameColor:th.chipSpare.text};
  };

  // Counter component
  const Counter=({n})=>{
    const v=state(n);
    if(readonly)return null;
    return(
      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:4,marginTop:6}}>
        <button onClick={e=>{e.stopPropagation();adjust(n,-1);}} style={{width:22,height:22,borderRadius:6,border:`1px solid ${th.borderMid}`,background:th.bg,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",color:th.textSub,fontWeight:700,lineHeight:1}}>−</button>
        <span style={{fontFamily:"DM Mono,monospace",fontSize:11,fontWeight:700,color:v>=2?th.chipSpare.text:v===1?th.chipHave.text:th.textFaint,minWidth:16,textAlign:"center"}}>{v}</span>
        <button onClick={e=>{e.stopPropagation();adjust(n,1);}} style={{width:22,height:22,borderRadius:6,border:`1px solid ${th.borderMid}`,background:th.bg,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",color:th.textSub,fontWeight:700,lineHeight:1}}>+</button>
      </div>
    );
  };

  // Vertical sticker card (normal)
  const VCard=({n})=>{
    const cc=cardColor(n);const nm=names[n]||'';
    const isSpecial=n===1||n===13;
    return(
      <div onClick={()=>{if(!readonly)adjust(n,state(n)===0?1:-1+(state(n)>0?0:1));}} style={{
        background:cc.bg,border:`1.5px solid ${cc.border}`,borderRadius:10,
        padding:"6px 4px",display:"flex",flexDirection:"column",alignItems:"center",
        cursor:readonly?"default":"pointer",transition:"all 0.15s",minHeight:100,
        position:"relative",justifyContent:"space-between",
      }}
      onMouseEnter={e=>{if(!readonly)e.currentTarget.style.transform="translateY(-2px)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";}}
      >
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:1,width:"100%"}}>
          <div style={{fontFamily:"DM Mono,monospace",fontWeight:800,fontSize:9,color:cc.numColor,marginBottom:2,textAlign:"center"}}>{tKey}{n}</div>
          {!isSpecial&&nm&&<div style={{fontFamily:"Outfit,sans-serif",fontSize:7,color:cc.nameColor,textAlign:"center",lineHeight:1.2,fontWeight:600,padding:"0 2px"}}>{nm}</div>}
          {isSpecial&&nm&&<div style={{fontFamily:"Outfit,sans-serif",fontSize:7,color:cc.nameColor,textAlign:"center",lineHeight:1.2,flex:1,display:"flex",alignItems:"center",padding:"0 2px"}}>{nm}</div>}
        </div>
        <Counter n={n}/>
      </div>
    );
  };

  // Wide sticker card (no. 13 — landscape, fills height of 11+12 row)
  const WCard=({n})=>{
    const cc=cardColor(n);
    return(
      <div onClick={()=>{if(!readonly){const v=state(n);adjust(n,v===0?1:-1+(v>0?0:1));}}} style={{
        background:cc.bg,border:`1.5px solid ${cc.border}`,borderRadius:10,
        padding:"8px 10px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
        cursor:readonly?"default":"pointer",transition:"all 0.15s",height:"100%",
      }}
      onMouseEnter={e=>{if(!readonly)e.currentTarget.style.transform="translateY(-2px)";}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";}}
      >
        <div style={{fontFamily:"DM Mono,monospace",fontWeight:800,fontSize:10,color:cc.numColor,marginBottom:4}}>{tKey}13</div>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:cc.nameColor,fontWeight:700,marginBottom:6}}>11</div>
        <Counter n={13}/>
      </div>
    );
  };

  // Layout: albüm sayfası grid
  // Sol panel: 1,2 | 3,4,5,6 | 7,8,9,10
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",zIndex:600,display:"flex",alignItems:"center",justifyContent:"center",padding:16,backdropFilter:"blur(6px)"}}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:th.bg,borderRadius:20,width:"100%",maxWidth:760,maxHeight:"95vh",
        display:"flex",flexDirection:"column",boxShadow:"0 32px 80px rgba(0,0,0,0.5)",
        border:`1px solid ${th.border}`,overflow:"hidden",
      }}>
        {/* Header */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",borderBottom:`1px solid ${th.border}`,background:th.card,flexShrink:0}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:28}}>{data.flag}</span>
            <div>
              <div style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:17,color:th.text,letterSpacing:-0.3}}>{tKey} — {t.names[tKey]}</div>
              <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textMuted,marginTop:1}}>
                {stickers.filter(s=>(col[s]||0)>=1).length} / {stickers.length} — {Math.round(stickers.filter(s=>(col[s]||0)>=1).length/stickers.length*100)}%
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{width:32,height:32,borderRadius:10,border:`1.5px solid ${th.borderMid}`,background:th.bg,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",color:th.textSub,fontWeight:300}}>×</button>
        </div>

        {/* Album grid */}
        <div style={{overflowY:"auto",padding:"16px 18px",flex:1}}>
          <div style={{display:"flex",gap:12}}>

            {/* LEFT PAGE — 4 col × 3 row grid */}
            <div style={{flex:1,display:"grid",gridTemplateColumns:"repeat(4,1fr)",gridAutoRows:"1fr",gap:6,alignItems:"stretch"}}>
              {/* Row 1: col 1-2 boş, col 3=1, col 4=2 */}
              <div style={{gridColumn:"1"}}/><div style={{gridColumn:"2"}}/>
              <div style={{gridColumn:"3"}}><VCard n={1}/></div>
              <div style={{gridColumn:"4"}}><VCard n={2}/></div>
              {/* Row 2: 3 4 5 6 */}
              <VCard n={3}/><VCard n={4}/><VCard n={5}/><VCard n={6}/>
              {/* Row 3: 7 8 9 10 */}
              <VCard n={7}/><VCard n={8}/><VCard n={9}/><VCard n={10}/>
            </div>

            {/* Divider */}
            <div style={{width:1,background:th.border,flexShrink:0,alignSelf:"stretch"}}/>

            {/* RIGHT PAGE — 4 col × 3 row grid */}
            <div style={{flex:1,display:"grid",gridTemplateColumns:"repeat(4,1fr)",gridAutoRows:"1fr",gap:6,alignItems:"stretch"}}>
              {/* Row 1: col 1=11, col 2=12, col 3-4=13 wide */}
              <VCard n={11}/>
              <VCard n={12}/>
              <div style={{gridColumn:"span 2"}}><WCard n={13}/></div>
              {/* Row 2: 14 15 16 17 */}
              <VCard n={14}/><VCard n={15}/><VCard n={16}/><VCard n={17}/>
              {/* Row 3: col 1 boş, col 2=18, col 3=19, col 4=20 */}
              <div style={{gridColumn:"1"}}/>
              <VCard n={18}/><VCard n={19}/><VCard n={20}/>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SECTION MENU ────────────────────────────────────────────────────────────
function SectionMenu({tKey,data,col,onToggle,t,onClose}){
  const th=useTheme();
  // only fill in missing stickers; keep existing spare counts
  const completeAll=()=>{data.stickers.forEach(s=>{if(!col[s])onToggle(s,1);});onClose();};
  const resetAll=()=>{data.stickers.forEach(s=>onToggle(s,0));onClose();};
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:400,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:th.card,borderRadius:20,padding:24,maxWidth:320,width:"100%",boxShadow:`0 24px 60px ${th.shadow}`,border:`1px solid ${th.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
          <span style={{fontSize:28}}>{data.flag}</span>
          <div>
            <div style={{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:16,color:th.text}}>{tKey}</div>
            <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textMuted}}>{t.names[tKey]}</div>
          </div>
        </div>
        <button onClick={completeAll} style={{width:"100%",padding:"13px 0",borderRadius:12,border:"none",background:"#22C55E",color:"#fff",fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:10}}>✓ {t.completeSection}</button>
        <button onClick={resetAll} style={{width:"100%",padding:"13px 0",borderRadius:12,border:"1.5px solid #FEE2E2",background:"transparent",color:"#EF4444",fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:14,cursor:"pointer"}}>↺ {t.resetSection}</button>
      </div>
    </div>
  );
}

// ─── TEAM CARD ───────────────────────────────────────────────────────────────
function TeamCard({tKey,data,col,onToggle,filter,t,readonly}){
  const th=useTheme();
  const [menuOpen,setMenuOpen]=useState(false);
  const [popupOpen,setPopupOpen]=useState(false);
  const stickers=data.stickers;
  const visible=filter==="all"?stickers:filter==="missing"?stickers.filter(s=>!(col[s])):stickers.filter(s=>(col[s]||0)>=2);
  if(!visible.length)return null;
  const have=stickers.filter(s=>(col[s]||0)>=1).length;
  const pct=Math.round(have/stickers.length*100);
  const done=pct===100;
  const handleToggle=(id,forceVal)=>{if(forceVal!==undefined){onToggle(id,forceVal);return;}onToggle(id);};
  return(
    <>
      <div
        style={{background:th.card,borderRadius:16,overflow:"hidden",boxShadow:`0 1px 3px ${th.shadow},0 4px 16px ${th.shadow}`,border:`1px solid ${th.border}`,transition:"box-shadow 0.2s",cursor:"pointer"}}
        onClick={()=>setPopupOpen(true)}
        onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 4px 20px ${th.shadowMid}`}
        onMouseLeave={e=>e.currentTarget.style.boxShadow=`0 1px 3px ${th.shadow},0 4px 16px ${th.shadow}`}>
        <div style={{height:4,background:done?"#22C55E":data.color,transition:"background 0.3s"}}/>
        <div style={{padding:"12px 14px 14px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:22,lineHeight:1}}>{data.flag}</span>
              <div>
                <div style={{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:14,color:th.text,letterSpacing:-0.3}}>{tKey}</div>
                <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textMuted,marginTop:1}}>{t.names[tKey]}</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:15,color:done?"#22C55E":th.text}}>{pct}<span style={{fontSize:10,fontWeight:600,color:th.textMuted}}>%</span></div>
                <div style={{fontFamily:"DM Mono,monospace",fontSize:9,color:th.textFaint}}>{have}/{stickers.length}</div>
              </div>
              {!readonly&&<button onClick={e=>{e.stopPropagation();setMenuOpen(true);}} style={{width:28,height:28,borderRadius:8,border:`1.5px solid ${th.borderMid}`,background:th.bg,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:th.textSub}}>⋯</button>}
            </div>
          </div>
          <div style={{height:4,background:th.progressBg,borderRadius:99,marginBottom:12,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${pct}%`,background:done?"#22C55E":data.color,borderRadius:99,transition:"width 0.4s ease"}}/>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}} onClick={e=>e.stopPropagation()}>
            {visible.map(s=><Chip key={s} id={s} state={col[s]||0} onToggle={handleToggle} readonly={readonly}/>)}
          </div>
        </div>
      </div>
      {menuOpen&&<SectionMenu tKey={tKey} data={data} col={col} onToggle={handleToggle} t={t} onClose={()=>setMenuOpen(false)}/>}
      {popupOpen&&<AlbumPagePopup tKey={tKey} data={data} col={col} onToggle={handleToggle} t={t} onClose={()=>setPopupOpen(false)} readonly={readonly}/>}
    </>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
function Modal({onClose,children}){
  const th=useTheme();
  useEffect(()=>{const h=e=>{if(e.key==="Escape")onClose();};document.addEventListener("keydown",h);return()=>document.removeEventListener("keydown",h);},[onClose]);
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.7)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",padding:16,backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:th.card,borderRadius:20,padding:28,maxWidth:440,width:"100%",boxShadow:"0 32px 80px rgba(0,0,0,0.4)",maxHeight:"90vh",overflowY:"auto",border:`1px solid ${th.border}`}}>
        {children}
      </div>
    </div>
  );
}
function ModalTitle({children}){
  const th=useTheme();
  return(<div style={{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:20,color:th.text,marginBottom:18,letterSpacing:-0.5}}>{children}</div>);
}

// ─── SHARE MODAL ─────────────────────────────────────────────────────────────
function ShareModal({col,t,onClose}){
  const th=useTheme();
  const [copied,setCopied]=useState(false);
  const [userName,setUserName]=useState("");
  const [generating,setGenerating]=useState(false);
  const encoded=useMemo(()=>encode(col),[col]);
  const url=`https://mystickerfolio.com/#share=${encoded}`;
  const copy=()=>{navigator.clipboard.writeText(url);setCopied(true);setTimeout(()=>setCopied(false),2500);};

  const generateImage=async()=>{
    setGenerating(true);
    try{
      const missing={}, spare={};
      Object.entries(TEAMS).forEach(([tKey,data])=>{
        data.stickers.forEach(s=>{
          const v=col[s]||0;
          if(v===0){if(!missing[tKey])missing[tKey]=[];missing[tKey].push(s);}
          if(v>=2){if(!spare[tKey])spare[tKey]=[];spare[tKey].push(s);}
        });
      });
      const missingTeams=Object.entries(missing).filter(([,a])=>a.length>0);
      const spareTeams=Object.entries(spare).filter(([,a])=>a.length>0);
      const stats=getStats(col);

      // ── DIMENSIONS (logical) ─────────────────────────────────
      const W=2160, DPR=2;
      const PAD=60, HEADER_H=170, FOOTER_H=90;
      const MID=W/2;
      const CONTENT_Y=HEADER_H+PAD;
      const COL_W=MID-PAD-30;

      // ── PRE-CALCULATE HEIGHT ─────────────────────────────────
      const TEAM_H=32, CH=24, CW=44, CGAP=4, BGAP=6;
      const SUBCOL_W=(COL_W-14)/2;
      const CPR=Math.floor((SUBCOL_W-2)/(CW+CGAP));

      const calcColHeight=(teams)=>{
        let c0y=0, c1y=0;
        teams.forEach(([,arr])=>{
          const chipRows=Math.ceil(arr.length/CPR);
          const blockH=TEAM_H+(chipRows*(CH+CGAP))+BGAP;
          if(c0y<=c1y){c0y+=blockH;}else{c1y+=blockH;}
        });
        return Math.max(c0y,c1y);
      };

      const missingContentH=calcColHeight(missingTeams);
      const spareContentH=calcColHeight(spareTeams);
      const contentH=Math.max(missingContentH,spareContentH);
      const H=HEADER_H+PAD+contentH+PAD+FOOTER_H+20;

      const canvas=document.createElement("canvas");
      canvas.width=W*DPR;
      canvas.height=H*DPR;
      const ctx=canvas.getContext("2d");
      ctx.scale(DPR,DPR);

      // ── BACKGROUND ──────────────────────────────────────────
      const bgGrad=ctx.createLinearGradient(0,0,0,H);
      bgGrad.addColorStop(0,"#0F172A");
      bgGrad.addColorStop(1,"#1a2540");
      ctx.fillStyle=bgGrad;
      ctx.fillRect(0,0,W,H);

      // Subtle dot pattern
      ctx.fillStyle="rgba(255,255,255,0.015)";
      for(let x=0;x<W;x+=32)for(let y=0;y<H;y+=32){ctx.beginPath();ctx.arc(x,y,1,0,Math.PI*2);ctx.fill();}

      // Top rainbow bar
      const rainGrad=ctx.createLinearGradient(0,0,W,0);
      rainGrad.addColorStop(0,"#E63946");rainGrad.addColorStop(0.25,"#F77F00");
      rainGrad.addColorStop(0.5,"#FCBF49");rainGrad.addColorStop(0.75,"#2DC653");
      rainGrad.addColorStop(1,"#4361EE");
      ctx.fillStyle=rainGrad;ctx.fillRect(0,0,W,10);

      // ── HEADER ──────────────────────────────────────────────
      // Logo
      await new Promise(res=>{
        const img=new Image();
        img.onload=()=>{ctx.drawImage(img,PAD,18,110,110);res();};
        img.onerror=res;img.src="/logo.png";
      });

      ctx.fillStyle="#F1F5F9";
      ctx.font="bold 56px Outfit,sans-serif";
      ctx.fillText("MyStickerFolio",PAD+130,68);
      ctx.fillStyle="#94A3B8";
      ctx.font="26px Outfit,sans-serif";
      ctx.fillText("FIFA World Cup 2026 · Panini Sticker Collection",PAD+130,104);
      if(userName.trim()){
        ctx.fillStyle="#818CF8";
        ctx.font="bold 22px Outfit,sans-serif";
        ctx.fillText(`Koleksiyon sahibi: ${userName.trim()}`,PAD+130,138);
      }

      // Stats pills — fixed positions right side
      const statItems=[
        {label:"Toplam",val:stats.total,color:"#818CF8",bg:"#1e1b4b"},
        {label:"Elimde",val:stats.have,color:"#4ade80",bg:"#052e16"},
        {label:"Eksik",val:stats.missing,color:"#f87171",bg:"#2d0a0a"},
        {label:"Fazla",val:stats.spareCount,color:"#fbbf24",bg:"#422006"},
        {label:"Tamam",val:`%${Math.round(stats.have/stats.total*100)}`,color:"#22d3ee",bg:"#082f49"},
      ];
      const PILL_W=150, PILL_H=90, PILL_GAP=14;
      const totalPillsW=statItems.length*(PILL_W+PILL_GAP)-PILL_GAP;
      let px=W-PAD-totalPillsW;
      statItems.forEach(({label,val,color,bg})=>{
        ctx.fillStyle=bg;
        rRect(ctx,px,20,PILL_W,PILL_H,14);ctx.fill();
        ctx.strokeStyle=color+"55";ctx.lineWidth=2;
        rRect(ctx,px,20,PILL_W,PILL_H,14);ctx.stroke();
        // Value
        const valStr=String(val);
        ctx.fillStyle=color;
        ctx.font="bold 32px DM Mono,monospace";
        const vw=ctx.measureText(valStr).width;
        ctx.fillText(valStr,px+(PILL_W-vw)/2,62);
        // Label
        ctx.fillStyle=color+"bb";
        ctx.font="16px Outfit,sans-serif";
        const lw=ctx.measureText(label).width;
        ctx.fillText(label,px+(PILL_W-lw)/2,88);
        px+=PILL_W+PILL_GAP;
      });

      // Header bottom line
      ctx.strokeStyle="#334155";ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(PAD,HEADER_H-6);ctx.lineTo(W-PAD,HEADER_H-6);ctx.stroke();

      // ── COLUMN HEADERS ────────────────────────────────────────
      // Left: EKSİKLERİM
      ctx.fillStyle="#f87171";
      ctx.font="bold 34px Outfit,sans-serif";
      ctx.fillText("EKSİKLERİM",PAD,CONTENT_Y-14);
      const missingTitleW=ctx.measureText("EKSİKLERİM").width;
      ctx.fillStyle="#94A3B8";
      ctx.font="20px Outfit,sans-serif";
      ctx.fillText(`${stats.missing} sticker · ${missingTeams.length} takım`,PAD+missingTitleW+16,CONTENT_Y-14);

      // Right: FAZLALARIM
      ctx.fillStyle="#fbbf24";
      ctx.font="bold 34px Outfit,sans-serif";
      ctx.fillText("FAZLALARIM",MID+30,CONTENT_Y-14);
      const spareTitleW=ctx.measureText("FAZLALARIM").width;
      ctx.fillStyle="#94A3B8";
      ctx.font="20px Outfit,sans-serif";
      ctx.fillText(`${stats.spareCount} sticker · ${spareTeams.length} takım`,MID+30+spareTitleW+16,CONTENT_Y-14);

      // Center divider
      ctx.strokeStyle="#334155";ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(MID,HEADER_H);ctx.lineTo(MID,H-FOOTER_H);ctx.stroke();

      // ── DRAW TEAMS ────────────────────────────────────────────
      const drawTeams=(teams,startX,startY,accent)=>{
        let c0y=startY, c1y=startY;
        teams.forEach((entry)=>{
          const [tKey,arr]=entry;
          const tData=TEAMS[tKey];
          const chipRows=Math.ceil(arr.length/CPR);
          const blockH=TEAM_H+(chipRows*(CH+CGAP))+BGAP;
          let bx,by;
          if(c0y<=c1y){bx=startX;by=c0y;c0y+=blockH;}
          else{bx=startX+SUBCOL_W+14;by=c1y;c1y+=blockH;}

          // Team header — dark bg, colored left border
          ctx.fillStyle="rgba(15,23,42,0.95)";
          rRect(ctx,bx,by,SUBCOL_W,TEAM_H,6);ctx.fill();
          ctx.fillStyle=accent;
          ctx.fillRect(bx,by,3,TEAM_H);

          // Flag
          ctx.font="14px serif";
          ctx.fillText(tData.flag||"",bx+10,by+21);

          // Team code — white, bold
          ctx.fillStyle="#F1F5F9";
          ctx.font="bold 15px Outfit,sans-serif";
          ctx.fillText(tKey,bx+30,by+21);

          // Count badge — accent colored
          const badge=String(arr.length);
          ctx.font="bold 12px DM Mono,monospace";
          const bw=ctx.measureText(badge).width+10;
          ctx.fillStyle=accent+"33";
          rRect(ctx,bx+SUBCOL_W-bw-4,by+5,bw,TEAM_H-10,4);ctx.fill();
          ctx.strokeStyle=accent;ctx.lineWidth=1;
          rRect(ctx,bx+SUBCOL_W-bw-4,by+5,bw,TEAM_H-10,4);ctx.stroke();
          ctx.fillStyle=accent;
          const btw=ctx.measureText(badge).width;
          ctx.fillText(badge,bx+SUBCOL_W-bw/2-btw/2-4,by+20);

          // Chips — dark bg, colored border, white text
          let cx=bx+2, cy=by+TEAM_H+3;
          arr.forEach((s,i)=>{
            const label=s.replace(tKey,"");
            ctx.fillStyle="rgba(15,23,42,0.9)";
            rRect(ctx,cx,cy,CW,CH,4);ctx.fill();
            ctx.strokeStyle=accent+"cc";ctx.lineWidth=1.5;
            rRect(ctx,cx,cy,CW,CH,4);ctx.stroke();
            ctx.fillStyle="#FFFFFF";
            ctx.font="bold 12px DM Mono,monospace";
            const tw=ctx.measureText(label).width;
            ctx.fillText(label,cx+(CW-tw)/2,cy+16);
            cx+=CW+CGAP;
            if((i+1)%CPR===0){cx=bx+2;cy+=CH+CGAP;}
          });
        });
      };

      drawTeams(missingTeams,PAD,CONTENT_Y,"#f87171");
      drawTeams(spareTeams,MID+30,CONTENT_Y,"#fbbf24");

      // ── FOOTER ────────────────────────────────────────────────
      const FY=H-FOOTER_H;
      ctx.fillStyle="rgba(10,16,30,0.95)";
      ctx.fillRect(0,FY,W,FOOTER_H);
      ctx.strokeStyle="#334155";ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(0,FY);ctx.lineTo(W,FY);ctx.stroke();

      await new Promise(res=>{
        const img=new Image();
        img.onload=()=>{ctx.drawImage(img,PAD,FY+10,64,64);res();};
        img.onerror=res;img.src="/logo.png";
      });
      ctx.fillStyle="#CBD5E1";
      ctx.font="bold 24px Outfit,sans-serif";
      ctx.fillText("mystickerfolio.com",PAD+82,FY+38);
      ctx.fillStyle="#64748B";
      ctx.font="17px Outfit,sans-serif";
      ctx.fillText("Ücretsiz Panini FIFA WC 2026 Sticker Takip Uygulaması",PAD+82,FY+62);

      const dateStr=new Date().toLocaleDateString("tr-TR",{day:"2-digit",month:"long",year:"numeric"});
      ctx.fillStyle="#64748B";ctx.font="17px Outfit,sans-serif";
      const dw=ctx.measureText(dateStr).width;
      ctx.fillText(dateStr,W-PAD-dw,FY+48);

      // ── EXPORT ────────────────────────────────────────────────
      const blob=await new Promise(res=>canvas.toBlob(res,"image/png",1));
      const file=new File([blob],"mystickerfolio.png",{type:"image/png"});
      if(navigator.canShare&&navigator.canShare({files:[file]})){
        await navigator.share({files:[file],title:"MyStickerFolio - Sticker Koleksiyonum",text:"mystickerfolio.com"});
      } else {
        const a=document.createElement("a");
        a.href=URL.createObjectURL(blob);
        a.download=`mystickerfolio-${new Date().toISOString().slice(0,10)}.png`;
        a.click();
      }
    }catch(e){console.error(e);}
    setGenerating(false);
  };

  function rRect(ctx,x,y,w,h,r){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);
    ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);
    ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);
    ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);
    ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
  }

  return(
    <Modal onClose={onClose}>
      <ModalTitle>📤 {t.shareTitle}</ModalTitle>

      {/* Link share */}
      <div style={{marginBottom:16}}>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:12,color:th.textMuted,marginBottom:6,fontWeight:600}}>🔗 Koleksiyon Linki</div>
        <div style={{background:th.bg,borderRadius:10,padding:"10px 14px",fontFamily:"DM Mono,monospace",fontSize:10,wordBreak:"break-all",color:th.textSub,marginBottom:8,lineHeight:1.6,maxHeight:60,overflow:"auto",border:`1px solid ${th.border}`}}>{url}</div>
        <PrimaryBtn onClick={copy} active={copied}>{copied?`✓ ${t.copied}`:`📋 ${t.copyLink}`}</PrimaryBtn>
      </div>

      {/* Divider */}
      <div style={{height:1,background:th.border,margin:"16px 0"}}/>

      {/* Image share */}
      <div>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:12,color:th.textMuted,marginBottom:10,fontWeight:600}}>🖼️ Görsel Paylaş (Eksikler + Fazlalar)</div>
        <input
          value={userName} onChange={e=>setUserName(e.target.value)}
          placeholder="Koleksiyon sahibi adı (opsiyonel)"
          style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"Outfit,sans-serif",fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:12,background:th.bg,color:th.text}}
          onFocus={e=>e.target.style.borderColor="#6366F1"}
          onBlur={e=>e.target.style.borderColor=th.borderMid}
        />
        <PrimaryBtn onClick={generateImage} style={{background:"#6366F1"}}>
          {generating?"⏳ Oluşturuluyor...":"🖼️ Görsel Oluştur ve Paylaş"}
        </PrimaryBtn>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textFaint,marginTop:8,textAlign:"center"}}>
          Mobilde paylaşım menüsü açılır · Masaüstünde indirilir
        </div>
      </div>
    </Modal>
  );
}

// ─── TRADE MODAL ─────────────────────────────────────────────────────────────
function TradeModal({col,t,onClose}){
  const th=useTheme();
  const [url,setUrl]=useState("");
  const [result,setResult]=useState(null);
  const analyze=()=>{
    const hash=url.includes("#share=")?url.split("#share=")[1]:url.trim();
    const other=decode(hash);
    if(!Object.keys(other).length){setResult({err:true});return;}
    const give=[],get=[];
    Object.values(TEAMS).forEach(tm=>tm.stickers.forEach(s=>{
      const m=col[s]||0,o=other[s]||0;
      if(m>=2&&o===0)give.push(s);if(o>=2&&m===0)get.push(s);
    }));
    setResult({give,get,err:false});
  };
  return(
    <Modal onClose={onClose}>
      <ModalTitle>🔄 {t.tradeTitle}</ModalTitle>
      <p style={{fontFamily:"Outfit,sans-serif",fontSize:13,color:th.textSub,marginBottom:14,marginTop:-10}}>{t.tradeSub}</p>
      <input value={url} onChange={e=>setUrl(e.target.value)} placeholder={t.tradePlaceholder}
        style={{width:"100%",padding:"11px 14px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"Outfit,sans-serif",fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:12,color:th.text,background:th.bg}}
        onFocus={e=>e.target.style.borderColor="#6366F1"} onBlur={e=>e.target.style.borderColor=th.borderMid}
      />
      <PrimaryBtn onClick={analyze} style={{marginBottom:16}}>{t.tradeBtn}</PrimaryBtn>
      {result?.err&&<p style={{color:"#EF4444",fontSize:13,fontFamily:"Outfit,sans-serif"}}>{t.tradeInvalid}</p>}
      {result&&!result.err&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:4}}>
          {[
            {title:t.tradeGive,items:result.give,color:"#22C55E",sub:t.tradeGiveSub(result.give.length)},
            {title:t.tradeGet,items:result.get,color:"#6366F1",sub:t.tradeGetSub(result.get.length)},
          ].map(({title,items,color,sub})=>(
            <div key={title} style={{background:th.bg,borderRadius:12,padding:14,border:`1px solid ${th.border}`}}>
              <div style={{fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:14,color,marginBottom:2}}>{title}</div>
              <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textMuted,marginBottom:items.length?10:0}}>{sub}</div>
              {items.length===0?<div style={{fontSize:12,color:th.textFaint,fontFamily:"Outfit,sans-serif"}}>{t.tradeNone}</div>:
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {items.map(s=><span key={s} style={{background:color,color:"#fff",borderRadius:6,fontSize:10,padding:"3px 7px",fontFamily:"DM Mono,monospace",fontWeight:500}}>{s}</span>)}
                </div>}
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

// ─── OTP INPUT ───────────────────────────────────────────────────────────────
const TWO_LETTER_TEAMS=new Set(["ES","CC"]);

function OTPInput({boxes,setBoxes,refs,isTwoLetter}){
  const th=useTheme();
  const processInput=(idx,val)=>{
    const raw=val.slice(-1);if(!raw)return;
    if(idx<3&&/^[a-zA-Z]$/.test(raw)){
      const ch=raw.toUpperCase();const nb=[...boxes];nb[idx]=ch;setBoxes(nb);
      const nc=(nb[0]+nb[1]).toUpperCase();
      if(idx===1&&TWO_LETTER_TEAMS.has(nc)){nb[2]="";setBoxes([...nb]);setTimeout(()=>refs[3].current?.focus(),30);return;}
      if(idx<2)setTimeout(()=>refs[idx+1].current?.focus(),30);else setTimeout(()=>refs[3].current?.focus(),30);return;
    }
    if(idx>=3&&/^[0-9]$/.test(raw)){const nb=[...boxes];nb[idx]=raw;setBoxes(nb);if(idx===3)setTimeout(()=>refs[4].current?.focus(),30);return;}
    const nb=[...boxes];nb[idx]=boxes[idx];setBoxes([...nb]);
  };
  const handleKey=(idx,e)=>{
    if(e.key==="Backspace"){
      e.preventDefault();
      if(boxes[idx]!==""){const nb=[...boxes];nb[idx]="";setBoxes(nb);}
      else if(idx>0){const p=idx===3&&isTwoLetter?1:idx-1;const nb=[...boxes];nb[p]="";setBoxes(nb);refs[p].current?.focus();}
    }
  };
  const boxStyle=(i,skip=false)=>({
    width:skip?0:56,height:68,padding:skip?"0":"0 4px",overflow:"hidden",opacity:skip?0:1,
    border:skip?"none":`2px solid ${boxes[i]?"#6366F1":th.borderMid}`,borderRadius:12,
    fontFamily:"DM Mono,monospace",fontWeight:800,fontSize:24,textAlign:"center",color:th.text,
    background:boxes[i]?th.inputBgFocus:th.inputBg,outline:"none",cursor:"text",transition:"all 0.15s",caretColor:"transparent",WebkitAppearance:"none",
  });
  return(
    <div style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
      <div style={{display:"flex",gap:6}}>
        {[0,1,2].map(i=>{const skip=isTwoLetter&&i===2;return(
          <input key={i} ref={refs[i]} value={boxes[i]} type="text" inputMode={i<3?"text":"numeric"}
            autoComplete="off" autoCorrect="off" autoCapitalize="characters" spellCheck={false} maxLength={1}
            onChange={e=>!skip&&processInput(i,e.target.value)} onKeyDown={e=>!skip&&handleKey(i,e)}
            onFocus={e=>{if(!skip){e.target.select();e.target.style.borderColor="#6366F1";e.target.style.background=th.inputBgFocus;}}}
            onBlur={e=>{e.target.style.borderColor=boxes[i]?"#6366F1":th.borderMid;e.target.style.background=boxes[i]?th.inputBgFocus:th.inputBg;}}
            style={boxStyle(i,skip)}/>
        );})}
      </div>
      <div style={{fontFamily:"DM Mono,monospace",fontWeight:700,fontSize:20,color:th.textFaint,margin:"0 2px"}}>·</div>
      <div style={{display:"flex",gap:6}}>
        {[3,4].map(i=>(
          <input key={i} ref={refs[i]} value={boxes[i]} type="number" inputMode="numeric"
            autoComplete="off" autoCorrect="off" spellCheck={false} maxLength={1}
            onChange={e=>processInput(i,e.target.value)} onKeyDown={e=>handleKey(i,e)}
            onFocus={e=>{e.target.select();e.target.style.borderColor="#6366F1";e.target.style.background=th.inputBgFocus;}}
            onBlur={e=>{e.target.style.borderColor=boxes[i]?"#6366F1":th.borderMid;e.target.style.background=boxes[i]?th.inputBgFocus:th.inputBg;}}
            style={boxStyle(i)}/>
        ))}
      </div>
    </div>
  );
}

function useOTP(){
  const [boxes,setBoxes]=useState(["","","","",""]);
  const refs=[useRef(),useRef(),useRef(),useRef(),useRef()];
  const isTwoLetter=TWO_LETTER_TEAMS.has((boxes[0]+boxes[1]).toUpperCase())&&!!boxes[1];
  const reset=(focusFirst=true)=>{setBoxes(["","","","",""]);if(focusFirst)setTimeout(()=>refs[0].current?.focus(),50);};
  const {tKey,stickerKey,teamData}=useMemo(()=>{
    const c=(boxes[0]+boxes[1]+boxes[2]).toUpperCase();const numStr=boxes[3]+boxes[4];
    let tk=null;
    if(c.length===3&&TEAMS[c])tk=c;else if(c.length>=2&&TWO_LETTER_TEAMS.has(c.slice(0,2)))tk=c.slice(0,2);
    if(!tk)return{tKey:null,stickerKey:null,teamData:null};
    const td=TEAMS[tk];if(!numStr)return{tKey:tk,stickerKey:null,teamData:td};
    const candidates=[`${tk}${numStr}`,`${tk}${parseInt(numStr,10)}`];
    if(tk==="FWC"&&(numStr==="00"||parseInt(numStr,10)===0))candidates.push("00");
    const sk=td.stickers.find(s=>candidates.includes(s));
    return{tKey:tk,stickerKey:sk||null,teamData:td};
  },[boxes]);
  const isComplete=!!(boxes[3]&&boxes[4]);
  return{boxes,setBoxes,refs,isTwoLetter,reset,tKey,stickerKey,teamData,isComplete};
}

function TeamInfoBar({tKey,teamData,stickerKey,t,stateCfg,stateOf}){
  const th=useTheme();if(!tKey||!teamData)return null;
  return(
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,padding:"10px 14px",background:th.card,borderRadius:12,border:`1px solid ${th.border}`}}>
      <span style={{fontSize:24}}>{teamData.flag}</span>
      <div>
        <div style={{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:15,color:th.text}}>{tKey}</div>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textMuted}}>{t.names[tKey]}</div>
      </div>
      {stickerKey&&(()=>{const v=stateOf(stickerKey);const cfg=stateCfg(v);return(
        <div style={{marginLeft:"auto",background:cfg.bg,border:`1.5px solid ${cfg.border}`,borderRadius:8,padding:"4px 12px",fontFamily:"Outfit,sans-serif",fontSize:12,fontWeight:700,color:cfg.text}}>
          {cfg.label}{v>=2?` ×${v-1}`:""}
        </div>
      );})()}
    </div>
  );
}

// ─── QUICK SEARCH PAGE ───────────────────────────────────────────────────────
function QuickSearchPage({col,onToggle,t}){
  const th=useTheme();
  const [subTab,setSubTab]=useState("search");
  const searchOTP=useOTP();const addOTP=useOTP();
  const [lastAdded,setLastAdded]=useState(null);
  const stateOf=(s)=>col[s]||0;
  const stateCfg=(v)=>v===0?{bg:th.chipMissing.bg,border:th.chipMissing.border,text:th.chipMissing.text,label:t.s0}:
    v===1?{bg:th.chipHave.bg,border:th.chipHave.border,text:th.chipHave.text,label:t.s1}:
    {bg:th.chipSpare.bg,border:th.chipSpare.border,text:th.chipSpare.text,label:t.s2};
  const handleAdd=()=>{if(!addOTP.stickerKey)return;onToggle(addOTP.stickerKey);setLastAdded(addOTP.stickerKey);setTimeout(()=>addOTP.reset(true),200);};
  const searchFirstRef=searchOTP.refs[0],addFirstRef=addOTP.refs[0];
  useEffect(()=>{const target=subTab==="search"?searchFirstRef:addFirstRef;const id=setTimeout(()=>target.current?.focus(),100);return()=>clearTimeout(id);},[subTab,searchFirstRef,addFirstRef]);
  const ResetBtn=({otp})=>(
    <div style={{display:"flex",justifyContent:"center",marginBottom:20}}>
      <button onClick={()=>otp.reset()} style={{padding:"8px 20px",borderRadius:10,border:`2px solid ${th.borderMid}`,background:th.card,cursor:"pointer",fontSize:13,fontFamily:"Outfit,sans-serif",fontWeight:600,color:th.textSub,transition:"all 0.15s"}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="#EF4444";e.currentTarget.style.color="#EF4444";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor=th.borderMid;e.currentTarget.style.color=th.textSub;}}>↺ {t.quickReset}</button>
    </div>
  );
  return(
    <div style={{maxWidth:600,margin:"0 auto",padding:"20px 16px"}}>
      <div style={{marginBottom:20}}>
        <div style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:22,color:th.text,letterSpacing:-0.5}}>⚡ {t.navSearch}</div>
      </div>
      <div style={{display:"flex",background:th.tabBg,borderRadius:12,padding:4,gap:3,marginBottom:24}}>
        {[{id:"search",label:t.quickSearchTab},{id:"add",label:t.quickAddTab}].map(({id,label})=>(
          <button key={id} onClick={()=>setSubTab(id)} style={{flex:1,padding:"10px 0",borderRadius:9,border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:14,background:subTab===id?th.toggleActive:"transparent",color:subTab===id?th.toggleActiveText:th.tabInactiveText,boxShadow:subTab===id?"0 1px 4px rgba(0,0,0,0.12)":"none",transition:"all 0.15s"}}>{label}</button>
        ))}
      </div>
      {subTab==="search"&&(
        <div>
          <div style={{fontFamily:"Outfit,sans-serif",fontSize:12,color:th.textMuted,marginBottom:16,textAlign:"center"}}>{t.quickSearchHint}</div>
          <div style={{marginBottom:20}}><OTPInput boxes={searchOTP.boxes} setBoxes={searchOTP.setBoxes} refs={searchOTP.refs} isTwoLetter={searchOTP.isTwoLetter}/></div>
          <ResetBtn otp={searchOTP}/>
          <TeamInfoBar tKey={searchOTP.tKey} teamData={searchOTP.teamData} stickerKey={searchOTP.stickerKey} t={t} stateCfg={stateCfg} stateOf={stateOf}/>
          {searchOTP.boxes[0]&&!searchOTP.tKey&&<div style={{textAlign:"center",padding:32,color:th.textFaint,fontFamily:"Outfit,sans-serif",fontSize:15,fontWeight:600}}>{t.quickNotFound}</div>}
          {searchOTP.tKey&&searchOTP.teamData&&!searchOTP.boxes[3]&&(
            <div>
              <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textMuted,marginBottom:10,fontWeight:600}}>{searchOTP.teamData.stickers.filter(s=>stateOf(s)>=1).length} / {searchOTP.teamData.stickers.length}</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {searchOTP.teamData.stickers.map(s=>{const v=stateOf(s);const cfg=stateCfg(v);return(
                  <div key={s} style={{background:cfg.bg,color:cfg.text,border:`1.5px solid ${cfg.border}`,borderRadius:8,fontSize:11,fontFamily:"DM Mono,monospace",fontWeight:700,padding:"8px 6px",minWidth:46,textAlign:"center",position:"relative"}}>
                    {s.replace(searchOTP.tKey,"")||s}
                    {v>=2&&<span style={{position:"absolute",top:-5,right:-5,background:"#F59E0B",color:"#fff",fontSize:8,fontWeight:800,borderRadius:99,padding:"1px 4px",lineHeight:1}}>{v-1}x</span>}
                  </div>
                );})}
              </div>
            </div>
          )}
        </div>
      )}
      {subTab==="add"&&(
        <div>
          <div style={{fontFamily:"Outfit,sans-serif",fontSize:12,color:th.textMuted,marginBottom:16,textAlign:"center"}}>{t.quickAddHint}</div>
          <div style={{marginBottom:20}}><OTPInput boxes={addOTP.boxes} setBoxes={addOTP.setBoxes} refs={addOTP.refs} isTwoLetter={addOTP.isTwoLetter}/></div>
          <ResetBtn otp={addOTP}/>
          <TeamInfoBar tKey={addOTP.tKey} teamData={addOTP.teamData} stickerKey={addOTP.stickerKey} t={t} stateCfg={stateCfg} stateOf={stateOf}/>
          {addOTP.boxes[0]&&!addOTP.tKey&&<div style={{textAlign:"center",padding:32,color:th.textFaint,fontFamily:"Outfit,sans-serif",fontSize:15,fontWeight:600}}>{t.quickNotFound}</div>}
          {addOTP.stickerKey&&addOTP.isComplete&&(()=>{const v=stateOf(addOTP.stickerKey);const cfg=stateCfg(v);return(
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              <div style={{padding:16,background:cfg.bg,borderRadius:14,border:`2px solid ${cfg.border}`,textAlign:"center"}}>
                <div style={{fontFamily:"DM Mono,monospace",fontWeight:800,fontSize:22,color:cfg.text,marginBottom:4}}>{addOTP.stickerKey}</div>
                <div style={{fontFamily:"Outfit,sans-serif",fontSize:12,color:cfg.text,fontWeight:600}}>{cfg.label}{v>=2?` ×${v-1}`:""}</div>
              </div>
              <button onClick={handleAdd} style={{width:"100%",padding:"16px 0",borderRadius:14,border:"none",background:th.btnPrimary,color:th.btnPrimaryText,fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:16,cursor:"pointer",transition:"opacity 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                {v===0?`✓ ${t.quickAddBtn}`:v===1?`+1 ${t.quickAddSpare}`:`+1 ${t.quickAddSpare} (${v-1}x)`}
              </button>
            </div>
          );})()}
          {lastAdded&&(
            <div style={{marginTop:16,padding:"12px 16px",background:"#F0FDF4",borderRadius:12,border:"1px solid #BBF7D0",display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:18}}>✓</span>
              <div>
                <div style={{fontFamily:"DM Mono,monospace",fontWeight:700,fontSize:14,color:"#15803D"}}>{lastAdded}</div>
                <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:"#4ADE80"}}>{t[`s${Math.min(stateOf(lastAdded),2)}`]}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── DUPLICATES PAGE ─────────────────────────────────────────────────────────
function DuplicatesPage({col,onToggle,t}){
  const th=useTheme();const [search,setSearch]=useState("");
  const teams=useMemo(()=>Object.entries(TEAMS).filter(([k,d])=>{
    if(!d.stickers.some(s=>(col[s]||0)>=2))return false;
    if(search){const q=search.toLowerCase();return k.toLowerCase().includes(q)||(t.names[k]||"").toLowerCase().includes(q);}
    return true;
  }),[col,search,t]);
  const totalSpares=useMemo(()=>{let n=0;Object.values(TEAMS).forEach(d=>d.stickers.forEach(s=>{const v=col[s]||0;if(v>=2)n+=(v-1);}));return n;},[col]);
  return(
    <div style={{maxWidth:1240,margin:"0 auto",padding:"20px 20px"}}>
      <div style={{marginBottom:16}}>
        <div style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:22,color:th.text,letterSpacing:-0.5,marginBottom:2}}>🔁 {t.dupTitle}</div>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:13,color:th.textMuted}}>{totalSpares} {t.dupTotal}</div>
      </div>
      {totalSpares===0?<div style={{textAlign:"center",padding:80,color:th.textFaint,fontFamily:"Outfit,sans-serif",fontSize:15,fontWeight:600}}>{t.dupNone}</div>:(
        <>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchPlaceholder}
            style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"Outfit,sans-serif",fontSize:13,outline:"none",marginBottom:14,boxSizing:"border-box",background:th.card,color:th.text}}
            onFocus={e=>e.target.style.borderColor="#6366F1"} onBlur={e=>e.target.style.borderColor=th.borderMid}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:12}}>
            {teams.map(([k,d])=>{
              const dups=d.stickers.filter(s=>(col[s]||0)>=2);
              return(
                <div key={k} style={{background:th.card,borderRadius:16,overflow:"hidden",boxShadow:`0 1px 3px ${th.shadow}`,border:`1px solid ${th.border}`,borderTop:`3px solid ${d.color}`}}>
                  <div style={{padding:"12px 14px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                      <span style={{fontSize:20}}>{d.flag}</span>
                      <div>
                        <div style={{fontFamily:"Outfit,sans-serif",fontWeight:800,fontSize:13,color:th.text}}>{k}</div>
                        <div style={{fontFamily:"Outfit,sans-serif",fontSize:10,color:th.textMuted}}>{t.names[k]}</div>
                      </div>
                      <div style={{marginLeft:"auto",background:th.chipSpare.bg,color:th.chipSpare.text,borderRadius:8,padding:"3px 10px",fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:12}}>{dups.reduce((a,s)=>a+(col[s]-1),0)}x</div>
                    </div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                      {dups.map(s=>{const cnt=col[s]||0;return(
                        <div key={s} style={{display:"flex",alignItems:"center",gap:4,background:th.chipSpare.bg,borderRadius:8,padding:"4px 8px",border:`1.5px solid ${th.chipSpare.border}`}}>
                          <span style={{fontFamily:"DM Mono,monospace",fontSize:10,fontWeight:700,color:th.chipSpare.text}}>{s}</span>
                          <div style={{display:"flex",gap:2}}>
                            <button onClick={()=>onToggle(s,Math.max(1,cnt-1))} style={{width:18,height:18,borderRadius:5,border:`1px solid ${th.chipSpare.border}`,background:th.card,cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",color:th.chipSpare.text,fontWeight:700}}>−</button>
                            <span style={{fontFamily:"Outfit,sans-serif",fontSize:10,fontWeight:800,color:th.chipSpare.text,minWidth:16,textAlign:"center"}}>{cnt-1}x</span>
                            <button onClick={()=>onToggle(s,cnt+1)} style={{width:18,height:18,borderRadius:5,border:`1px solid ${th.chipSpare.border}`,background:th.card,cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",color:th.chipSpare.text,fontWeight:700}}>+</button>
                          </div>
                        </div>
                      );})}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── FAQ ITEM ─────────────────────────────────────────────────────────────────
function FAQItem({q,a}){
  const th=useTheme();const [open,setOpen]=useState(false);
  return(
    <div style={{borderRadius:12,border:`1px solid ${th.border}`,overflow:"hidden",marginBottom:8}}>
      <button onClick={()=>setOpen(o=>!o)} style={{width:"100%",padding:"14px 16px",background:th.card,border:"none",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,textAlign:"left"}}>
        <span style={{fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:13,color:th.text,lineHeight:1.4}}>{q}</span>
        <span style={{fontSize:16,color:th.textMuted,flexShrink:0,transition:"transform 0.2s",transform:open?"rotate(45deg)":"rotate(0deg)"}}>+</span>
      </button>
      {open&&<div style={{padding:"0 16px 14px",background:th.card,borderTop:`1px solid ${th.border}`}}>
        <p style={{fontFamily:"Outfit,sans-serif",fontSize:12,color:th.textSub,lineHeight:1.7,marginTop:12}}>{a}</p>
      </div>}
    </div>
  );
}

// ─── SETTINGS PAGE ───────────────────────────────────────────────────────────
function SettingsPage({lang,setLang,setCol,t,fileRef,backup,restore,darkMode,setDarkMode}){
  const th=useTheme();
  return(
    <div style={{maxWidth:600,margin:"0 auto",padding:"20px 20px"}}>
      <div style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:22,color:th.text,letterSpacing:-0.5,marginBottom:20}}>⚙️ {t.settingsTitle}</div>

      <SettingsSection title={darkMode?"Dark Mode":"Light Mode"}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span style={{fontFamily:"Outfit,sans-serif",fontSize:13,color:th.textSub}}>{darkMode?t.darkModeOn:t.darkModeOff}</span>
          <button onClick={()=>setDarkMode(d=>!d)} style={{width:52,height:28,borderRadius:99,border:"none",cursor:"pointer",background:darkMode?"#6366F1":"#E2E8F0",position:"relative",transition:"background 0.2s",flexShrink:0}}>
            <div style={{position:"absolute",top:3,left:darkMode?26:3,width:22,height:22,borderRadius:99,background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
          </button>
        </div>
      </SettingsSection>

      <SettingsSection title={t.settingsLang}>
        <LangSelector lang={lang} setLang={setLang}/>
      </SettingsSection>

      <SettingsSection title={`${t.settingsBackup} / ${t.settingsRestore}`}>
        <div style={{display:"flex",gap:10}}>
          <input type="file" accept=".json" ref={fileRef} onChange={restore} style={{display:"none"}}/>
          <GhostBtn onClick={()=>fileRef.current.click()}>⬆ {t.settingsRestore}</GhostBtn>
          <GhostBtn onClick={backup}>⬇ {t.settingsBackup}</GhostBtn>
        </div>
      </SettingsSection>

      <SettingsSection title={t.settingsReset}>
        <button onClick={()=>{if(window.confirm(t.resetConfirm))setCol({});}} style={{padding:"10px 20px",borderRadius:10,border:"1.5px solid #FEE2E2",background:"transparent",color:"#EF4444",fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>↺ {t.settingsReset}</button>
      </SettingsSection>

      <SettingsSection title={t.settingsAbout}>
        <div style={{fontFamily:"Outfit,sans-serif",fontSize:13,color:th.textSub,lineHeight:1.8}}>
          <div style={{fontWeight:800,color:th.text,fontSize:15,marginBottom:6}}>MyStickerFolio</div>
          <div style={{marginBottom:8}}>{t.aboutDesc}</div>
          <div style={{color:th.textMuted,fontSize:12,marginBottom:4}}>{t.aboutDev}</div>
          <div style={{fontWeight:700,color:th.text,marginBottom:4}}>Kaan Işık</div>
          <a href="https://github.com/kaantium" target="_blank" rel="noopener noreferrer" style={{color:"#6366F1",fontWeight:600,textDecoration:"none",fontSize:13}}>github.com/kaantium</a>
        </div>
      </SettingsSection>

      <SettingsSection title={t.settingsFaq}>
        <div>
          {t.faq.map((item,i)=><FAQItem key={i} q={item.q} a={item.a}/>)}
        </div>
      </SettingsSection>
    </div>
  );
}

function SettingsSection({title,children}){
  const th=useTheme();
  return(
    <div style={{background:th.card,borderRadius:14,padding:"16px 18px",marginBottom:12,border:`1px solid ${th.border}`}}>
      <div style={{fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:12,color:th.textMuted,letterSpacing:0.5,marginBottom:12,textTransform:"uppercase"}}>{title}</div>
      {children}
    </div>
  );
}

// ─── ALBUM PAGE ───────────────────────────────────────────────────────────────
function AlbumPage({col,onToggle,t,filter,setFilter,search,setSearch,readonly}){
  const th=useTheme();
  const teams=useMemo(()=>Object.entries(TEAMS).filter(([k,d])=>{
    if(search){const q=search.toLowerCase();return k.toLowerCase().includes(q)||(t.names[k]||"").toLowerCase().includes(q);}
    if(filter==="missing")return d.stickers.some(s=>!(col[s]));
    if(filter==="spare")return d.stickers.some(s=>(col[s]||0)>=2);
    return true;
  }),[search,filter,col,t]);
  const stats=useMemo(()=>getStats(col),[col]);
  const pct=Math.round(stats.have/stats.total*100);
  return(
    <div style={{maxWidth:1240,margin:"0 auto",padding:"20px 20px"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16}}>
        {[{label:t.statTotal,val:stats.total,color:"#6366F1",bg:th.statTotalBg},{label:t.statHave,val:stats.have,color:"#22C55E",bg:th.statHaveBg},{label:t.statMissing,val:stats.missing,color:"#EF4444",bg:th.statMissingBg},{label:t.statSpare,val:stats.spareCount,color:"#F59E0B",bg:th.statSpareBg}].map(({label,val,color,bg})=>(
          <div key={label} style={{background:bg,borderRadius:14,padding:"14px 16px",textAlign:"center"}}>
            <div style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:26,color,lineHeight:1}}>{val}</div>
            <div style={{fontFamily:"Outfit,sans-serif",fontSize:11,color,opacity:0.8,marginTop:4,fontWeight:600}}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{background:th.card,borderRadius:14,padding:"14px 18px",marginBottom:16,border:`1px solid ${th.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8}}>
          <span style={{fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:13,color:th.textSub}}>{t.progress}</span>
          <span style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:22,color:pct>80?"#22C55E":th.text}}>{pct}<span style={{fontSize:14,color:th.textMuted}}>%</span></span>
        </div>
        <div style={{height:8,background:th.progressBg,borderRadius:99,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,borderRadius:99,transition:"width 0.6s ease",background:"linear-gradient(90deg,#E63946 0%,#F77F00 25%,#FCBF49 50%,#2DC653 75%,#4361EE 100%)"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
          <span style={{fontFamily:"DM Mono,monospace",fontSize:10,color:th.textFaint}}>{stats.have}/{stats.total}</span>
          <span style={{fontFamily:"DM Mono,monospace",fontSize:10,color:th.textFaint}}>{stats.missing} {t.statMissing.toLowerCase()}</span>
        </div>
      </div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{display:"flex",gap:8,background:th.card,borderRadius:10,padding:"8px 12px",border:`1px solid ${th.border}`}}>
          {[[t.s0,th.chipMissing.bg,th.chipMissing.border],[t.s1,th.chipHave.bg,th.chipHave.border],[t.s2,th.chipSpare.bg,th.chipSpare.border]].map(([lbl,bg,c])=>(
            <div key={lbl} style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:14,height:14,borderRadius:4,background:bg,border:`1.5px solid ${c}`}}/>
              <span style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textSub,fontWeight:600}}>{lbl}</span>
            </div>
          ))}
        </div>
        <span style={{fontFamily:"Outfit,sans-serif",fontSize:11,color:th.textFaint}}>{t.hint}</span>
        <div style={{flex:1,minWidth:160,position:"relative"}}>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,pointerEvents:"none"}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchPlaceholder}
            style={{width:"100%",padding:"9px 12px 9px 36px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"Outfit,sans-serif",fontSize:13,outline:"none",background:th.card,color:th.text,boxSizing:"border-box"}}
            onFocus={e=>e.target.style.borderColor="#6366F1"} onBlur={e=>e.target.style.borderColor=th.borderMid}/>
        </div>
        <div style={{display:"flex",background:th.tabBg,borderRadius:10,padding:3,gap:2}}>
          {[{id:"all",l:t.fAll},{id:"missing",l:t.fMissing},{id:"spare",l:t.fSpare}].map(({id,l})=>(
            <TabBtn key={id} active={filter===id} onClick={()=>setFilter(id)}>{l}</TabBtn>
          ))}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}>
        {teams.map(([k,d])=><TeamCard key={k} tKey={k} data={d} col={col} onToggle={onToggle} filter={filter} t={t} readonly={readonly}/>)}
      </div>
      {teams.length===0&&<div style={{textAlign:"center",padding:"80px 0",color:th.textFaint,fontFamily:"Outfit,sans-serif",fontSize:16,fontWeight:600}}>{t.noResults}</div>}
      <div style={{height:48}}/>
    </div>
  );
}

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function PrimaryBtn({onClick,children,active,style={}}){
  const th=useTheme();
  return(<button onClick={onClick} style={{width:"100%",padding:"13px 0",borderRadius:12,border:"none",background:active?"#22C55E":th.btnPrimary,color:th.btnPrimaryText,fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:15,cursor:"pointer",transition:"background 0.2s",...style}} onMouseEnter={e=>e.currentTarget.style.opacity="0.9"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{children}</button>);
}
function TabBtn({active,onClick,children}){
  const th=useTheme();
  return(<button onClick={onClick} style={{padding:"8px 16px",borderRadius:9,border:"none",cursor:"pointer",fontFamily:"Outfit,sans-serif",fontWeight:600,fontSize:13,background:active?th.tabActive:"transparent",color:active?th.tabActiveText:th.tabInactiveText,transition:"all 0.15s"}}>{children}</button>);
}
function GhostBtn({onClick,children}){
  const th=useTheme();
  return(<button onClick={onClick} style={{padding:"8px 14px",borderRadius:10,border:`1.5px solid ${th.btnGhostBorder}`,background:th.card,color:th.btnGhostText,fontFamily:"Outfit,sans-serif",fontWeight:600,fontSize:13,cursor:"pointer",transition:"all 0.15s",whiteSpace:"nowrap"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=th.textMuted;e.currentTarget.style.color=th.text;}} onMouseLeave={e=>{e.currentTarget.style.borderColor=th.btnGhostBorder;e.currentTarget.style.color=th.btnGhostText;}}>{children}</button>);
}
function SolidBtn({onClick,children}){
  const th=useTheme();
  return(<button onClick={onClick} style={{padding:"8px 18px",borderRadius:10,border:"none",background:th.btnPrimary,color:th.btnPrimaryText,fontFamily:"Outfit,sans-serif",fontWeight:700,fontSize:13,cursor:"pointer",transition:"opacity 0.15s",whiteSpace:"nowrap"}} onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{children}</button>);
}
function Toast({msg,onDone}){
  const th=useTheme();
  useEffect(()=>{const id=setTimeout(onDone,2200);return()=>clearTimeout(id);},[onDone]);
  return(<div style={{position:"fixed",bottom:90,left:"50%",transform:"translateX(-50%)",background:th.btnPrimary,color:th.btnPrimaryText,padding:"12px 24px",borderRadius:12,fontFamily:"Outfit,sans-serif",fontWeight:600,fontSize:14,boxShadow:`0 8px 32px ${th.shadow}`,zIndex:600,animation:"slideUp 0.25s ease",whiteSpace:"nowrap"}}>✓ {msg}</div>);
}

// ─── LANG SELECTOR ───────────────────────────────────────────────────────────
function LangSelector({lang,setLang}){
  const th=useTheme();
  const [open,setOpen]=useState(false);
  const ref=useRef();
  const current=LANG_OPTIONS.find(l=>l.code===lang)||LANG_OPTIONS[0];

  useEffect(()=>{
    const fn=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);};
    document.addEventListener("mousedown",fn);return()=>document.removeEventListener("mousedown",fn);
  },[]);

  return(
    <div ref={ref} style={{position:"relative",minWidth:0}}>
      <button onClick={()=>setOpen(o=>!o)} style={{
        display:"flex",alignItems:"center",gap:6,padding:"6px 10px",
        borderRadius:10,border:`1.5px solid ${th.borderMid}`,background:th.card,
        cursor:"pointer",fontFamily:"Outfit,sans-serif",fontWeight:600,fontSize:12,
        color:th.text,transition:"all 0.15s",whiteSpace:"nowrap",
      }}>
        <span style={{maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{current.label}</span>
        <span style={{fontSize:10,color:th.textMuted,transition:"transform 0.2s",transform:open?"rotate(180deg)":"rotate(0deg)"}}>▼</span>
      </button>
      {open&&(
        <div style={{
          position:"absolute",top:"calc(100% + 6px)",right:0,
          background:th.card,border:`1.5px solid ${th.borderMid}`,borderRadius:12,
          boxShadow:`0 8px 32px ${th.shadow}`,zIndex:200,
          minWidth:200,maxHeight:320,overflowY:"auto",
          fontFamily:"Outfit,sans-serif",
        }}>
          {LANG_OPTIONS.map(opt=>{
            const isActive=opt.code===lang;
            const optRtl=opt.code==="ar";
            return(
              <button key={opt.code} onClick={()=>{setLang(opt.code);setOpen(false);}} style={{
                width:"100%",padding:"10px 14px",border:"none",background:isActive?th.tabBg:"transparent",
                cursor:"pointer",textAlign:optRtl?"right":"left",display:"block",
                fontFamily:opt.code==="ja"||opt.code==="ko"?"system-ui,Outfit,sans-serif":"Outfit,sans-serif",
                fontSize:13,fontWeight:isActive?700:500,
                color:isActive?th.text:th.textSub,
                direction:optRtl?"rtl":"ltr",
                transition:"background 0.1s",
              }}
              onMouseEnter={e=>e.currentTarget.style.background=th.tabBg}
              onMouseLeave={e=>e.currentTarget.style.background=isActive?th.tabBg:"transparent"}
              >{opt.label}</button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── BOTTOM NAV ──────────────────────────────────────────────────────────────
function BottomNav({tab,setTab,t,sparesCount}){
  const th=useTheme();
  const items=[{id:"album",icon:"📋",label:t.navAlbum},{id:"duplicates",icon:"🔁",label:t.navDup,badge:sparesCount>0?sparesCount:null},{id:"search",icon:"⚡",label:t.navSearch},{id:"settings",icon:"⚙️",label:t.navSettings}];
  return(
    <nav style={{position:"fixed",bottom:0,left:0,right:0,background:th.navBg,borderTop:`1.5px solid ${th.navBorder}`,zIndex:90,display:"flex",boxShadow:`0 -4px 24px ${th.shadow}`,paddingBottom:"env(safe-area-inset-bottom,0px)"}}>
      {items.map(({id,icon,label,badge})=>{const active=tab===id;return(
        <button key={id} onClick={()=>setTab(id)} style={{flex:1,padding:"8px 4px 10px",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,background:active?th.navActiveBg:"transparent",color:active?th.navActive:th.navInactive,transition:"all 0.15s",position:"relative",borderTop:`2px solid ${active?th.navActive:"transparent"}`}}>
          <span style={{fontSize:22,lineHeight:1,filter:active?"none":"grayscale(0.3) opacity(0.6)",transition:"filter 0.15s"}}>{icon}</span>
          <span style={{fontFamily:"Outfit,sans-serif",fontSize:11,fontWeight:active?800:500,letterSpacing:active?-0.3:0}}>{label}</span>
          {badge&&<div style={{position:"absolute",top:6,right:"calc(50% - 20px)",background:"#EF4444",color:"#fff",fontSize:8,fontWeight:800,borderRadius:99,padding:"1px 4px",fontFamily:"Outfit,sans-serif",lineHeight:1.4,minWidth:14,textAlign:"center"}}>{badge>99?"99+":badge}</div>}
        </button>
      );})}
    </nav>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
function getShareHash(){
  try{
    const h=window.location.hash||"";if(h.startsWith("#share="))return h.slice(7);
    const href=window.location.href;const idx=href.indexOf("#share=");if(idx!==-1)return href.slice(idx+7);
  }catch{/* malformed URL: treat as no share link */}return null;
}

export default function App(){
  const [col,setCol]=useState(()=>{try{const sh=getShareHash();if(sh)return decode(sh);const s=localStorage.getItem("msf2");return s?JSON.parse(s):{}}catch{return{};}});
  const [lang,setLang]=useState(()=>localStorage.getItem("msf_lang")||"tr");
  const [tab,setTab]=useState("album");
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");
  const [modal,setModal]=useState(null);
  const [toast,setToast]=useState(null);
  const fileRef=useRef();
  const [readonly,setReadonly]=useState(()=>!!getShareHash());
  const [darkMode,setDarkMode]=useState(()=>{const s=localStorage.getItem("msf_dark");if(s!==null)return s==="1";return window.matchMedia?.("(prefers-color-scheme: dark)").matches||false;});
  const th=darkMode?DARK:LIGHT;const t=T[lang];

  useEffect(()=>{localStorage.setItem("msf_dark",darkMode?"1":"0");document.documentElement.style.background=th.bg;document.body.style.background=th.bg;document.body.style.colorScheme=darkMode?"dark":"light";},[darkMode,th.bg]);
  useEffect(()=>{const mq=window.matchMedia?.("(prefers-color-scheme: dark)");if(!mq)return;const fn=e=>{if(localStorage.getItem("msf_dark")===null)setDarkMode(e.matches);};mq.addEventListener("change",fn);return()=>mq.removeEventListener("change",fn);},[]);
  useEffect(()=>{const fn=()=>{const sh=getShareHash();if(sh){setCol(decode(sh));setReadonly(true);}};window.addEventListener("hashchange",fn);const tm=setTimeout(fn,300);return()=>{window.removeEventListener("hashchange",fn);clearTimeout(tm);};},[]);
  useEffect(()=>{if(!readonly)try{localStorage.setItem("msf2",JSON.stringify(col));}catch{/* storage unavailable or full */}},[col,readonly]);
  useEffect(()=>{try{localStorage.setItem("msf_lang",lang);}catch{/* storage unavailable */}},[lang]);

  const albumToggle=useCallback((id,forceVal)=>{setCol(p=>{if(forceVal!==undefined){if(forceVal===0){const r={...p};delete r[id];return r;}return{...p,[id]:forceVal};}const c=p[id]||0;const next=(c+1)%3;if(next===0){const r={...p};delete r[id];return r;}return{...p,[id]:next};});},[]);
  const spareToggle=useCallback((id,val)=>{setCol(p=>{if(val<=0){const r={...p};delete r[id];return r;}return{...p,[id]:val};});},[]);
  const stats=useMemo(()=>getStats(col),[col]);

  const backup=()=>{const blob=new Blob([JSON.stringify(col,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`mystickerfolio-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();setToast(t.backupDone);};
  const restore=(e)=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=ev=>{try{setCol(JSON.parse(ev.target.result));setToast(t.restoreSuccess);}catch{setToast(t.restoreFail);}};r.readAsText(file);e.target.value="";};

  return(
    <ThemeCtx.Provider value={th}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:${th.bg};transition:background 0.2s;}
        @keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
        ::-webkit-scrollbar{width:6px;height:6px}
        ::-webkit-scrollbar-track{background:${th.scrollTrack}}
        ::-webkit-scrollbar-thumb{background:${th.scrollThumb};border-radius:99px}
        input::placeholder{color:${th.textMuted}}
        input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;}
      `}</style>
      <div style={{minHeight:"100vh",background:th.bg,fontFamily:lang==="ja"||lang==="ko"?"system-ui,Outfit,sans-serif":lang==="ar"?"Segoe UI,system-ui,Outfit,sans-serif":"Outfit,sans-serif",paddingBottom:72,transition:"background 0.2s",direction:lang==="ar"?"rtl":"ltr"}}>
        <header style={{background:th.card,borderBottom:`1.5px solid ${th.border}`,position:"sticky",top:0,zIndex:100,boxShadow:`0 1px 8px ${th.shadow}`}}>
          <div style={{height:3,background:"linear-gradient(90deg,#E63946,#F77F00,#FCBF49,#2DC653,#4361EE)"}}/>
          <div style={{maxWidth:1240,margin:"0 auto",padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
            <a href="https://www.mystickerfolio.com/" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
              <div style={{width:44,height:44,borderRadius:12,overflow:"hidden",flexShrink:0}}>
                <img src="/logo.png" alt="MyStickerFolio" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
              </div>
              <div>
                <div style={{fontFamily:"Outfit,sans-serif",fontWeight:900,fontSize:18,color:th.text,letterSpacing:-0.5}}>MyStickerFolio</div>
                <div style={{fontFamily:"Outfit,sans-serif",fontSize:10,color:th.textMuted,fontWeight:500}}>{t.tagline}</div>
              </div>
            </a>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <button onClick={()=>setDarkMode(d=>!d)} style={{width:36,height:36,borderRadius:10,border:`1.5px solid ${th.borderMid}`,background:th.card,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s",flexShrink:0}} title={darkMode?"Light mode":"Dark mode"}>{darkMode?"☀️":"🌙"}</button>
              {!readonly&&<>
                <input type="file" accept=".json" ref={fileRef} onChange={restore} style={{display:"none"}}/>
                <GhostBtn onClick={()=>setModal("trade")}>🔄 {t.btnTrade}</GhostBtn>
                <SolidBtn onClick={()=>setModal("share")}>📤 {t.btnShare}</SolidBtn>
              </>}
              {readonly&&<div style={{background:"#FEF3C7",color:"#92400E",borderRadius:8,padding:"6px 12px",fontSize:12,fontWeight:600,fontFamily:"Outfit,sans-serif"}}>👁 View only</div>}
            </div>
          </div>
        </header>
        {tab==="album"&&<AlbumPage col={col} onToggle={albumToggle} t={t} filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} readonly={readonly}/>}
        {tab==="duplicates"&&<DuplicatesPage col={col} onToggle={spareToggle} t={t}/>}
        {tab==="search"&&<QuickSearchPage col={col} onToggle={albumToggle} t={t}/>}
        {tab==="settings"&&<SettingsPage lang={lang} setLang={setLang} setCol={setCol} t={t} fileRef={fileRef} backup={backup} restore={restore} darkMode={darkMode} setDarkMode={setDarkMode}/>}
        {!readonly&&<BottomNav tab={tab} setTab={setTab} t={t} sparesCount={stats.spareCount}/>}
        {modal==="share"&&<ShareModal col={col} t={t} onClose={()=>setModal(null)}/>}
        {modal==="trade"&&<TradeModal col={col} t={t} onClose={()=>setModal(null)}/>}
        {toast&&<Toast msg={toast} onDone={()=>setToast(null)}/>}
      </div>
    </ThemeCtx.Provider>
  );
}
