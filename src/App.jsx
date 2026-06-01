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
      {q:"Paylaşım linki neden bu kadar uzun?",a:"Uygulama üyelik sistemi kullanmaz. Koleksiyonunun tamamı linkin içine gömülüdür. Sunucuda hiçbir kişisel veri saklanmaz. Link uzun görünse de WhatsApp, Telegram ve tarayıcılarda sorunsuz çalışır."},
      {q:"Koleksiyonumu başka bir tarayıcıda veya cihazda nasıl açarım?",a:"Paylaş butonuna basıp linki kopyala. O linki istediğin cihazda açtığında koleksiyonun aynı şekilde görünür. Düzenlemek istiyorsan Ayarlar > Yedekle ile JSON dosyası indir, yeni cihazda Yükle ile aç."},
      {q:"Verilerim kaybolur mu?",a:"Veriler tarayıcının yerel belleğine (localStorage) kaydedilir. Tarayıcı geçmişini veya site verilerini temizlersen kaybolabilir. Güvenli tutmak için Ayarlar > Yedekle ile düzenli yedek al."},
      {q:"Takas nasıl çalışır?",a:"Önce kendi koleksiyonunu Paylaş ile linkle. Takas yapacağın kişiden de paylaşım linkini al. Takas butonuna bas, karşı tarafın linkini yapıştır ve Analiz Et'e bas. Uygulama senin fazlalarından onun eksiklerini, onun fazlalarından senin eksiklerini otomatik eşleştirir."},
      {q:"Sticker eklerken veya çıkarırken hata yaptım, geri alabilir miyim?",a:"Stickera tekrar tıklayarak durumu değiştirebilirsin: Eksik → Var → Fazla → Eksik şeklinde döngü yapar. Bir takımın tüm stickerlarını sıfırlamak için kart üzerindeki ⋯ butonuna bas."},
      {q:"Uygulama internet olmadan çalışır mı?",a:"İlk açılışta internet gerekir. Sonrasında çoğu özellik çevrimdışı da çalışır. Paylaşım linklerini açmak ve göndermek için internet bağlantısı gereklidir."},
      {q:"Telefonu değiştirirsem ne olur?",a:"Ayarlar > Yedekle ile JSON dosyasını indir ve bulut depolama alanına (Drive, iCloud vb.) kaydet. Yeni telefonda siteyi aç, Ayarlar > Yükle ile dosyayı seç. Koleksiyonun eksiksiz geri yüklenecektir."},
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
      {q:"Why is the share link so long?",a:"The app has no account system. Your entire collection is embedded directly in the link — no personal data is stored on any server. The link may look long but works perfectly in WhatsApp, Telegram, and any browser."},
      {q:"How do I open my collection on another device or browser?",a:"Tap Share and copy the link. Open it on any device and your collection appears exactly as you left it. To edit it there, go to Settings > Backup to download a JSON file, then load it on the new device via Settings > Restore."},
      {q:"Can I lose my data?",a:"Data is saved in your browser's local storage. It may be lost if you clear your browser history or site data. To keep it safe, regularly back up via Settings > Backup."},
      {q:"How does trading work?",a:"Share your collection link with the other person and get their link in return. Tap the Trade button, paste their link, and hit Analyze. The app automatically matches your spares with their missing stickers, and vice versa."},
      {q:"I made a mistake marking a sticker — can I undo it?",a:"Just tap the sticker again to cycle through states: Missing → Have → Spare → Missing. To reset an entire team, tap the ⋯ button on its card."},
      {q:"Does the app work offline?",a:"The first load requires an internet connection. After that, most features work offline. You need a connection to share or open share links."},
      {q:"What happens if I get a new phone?",a:"Go to Settings > Backup and download the JSON file to cloud storage (Drive, iCloud, etc.). On your new phone, open the site, go to Settings > Restore, and select the file. Your collection will be fully restored."},
      {q:"Can I add the app to my home screen?",a:"Yes. In Safari, tap the Share icon and select 'Add to Home Screen'. In Chrome, use the browser menu to do the same. It will open like a native app."},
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

// ─── DATA ────────────────────────────────────────────────────────────────────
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
      borderRadius:8,fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:500,
      padding:"7px 6px",cursor:readonly?"default":"pointer",
      minWidth:44,textAlign:"center",transition:"all 0.12s",lineHeight:1,userSelect:"none",position:"relative",
    }}
    onMouseEnter={e=>{if(!readonly){e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow=`0 3px 8px ${cfg.border}55`;}}}
    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="none";}}
    >
      {id}
      {spareCount>0&&<span style={{position:"absolute",top:-5,right:-5,background:"#F59E0B",color:"#fff",fontSize:8,fontFamily:"'Outfit',sans-serif",fontWeight:800,borderRadius:99,padding:"1px 4px",lineHeight:1,minWidth:14,textAlign:"center"}}>{spareCount}x</span>}
    </button>
  );
}

// ─── SECTION MENU ────────────────────────────────────────────────────────────
function SectionMenu({tKey,data,col,onToggle,t,onClose}){
  const th=useTheme();
  const completeAll=()=>{data.stickers.forEach(s=>onToggle(s,1));onClose();};
  const resetAll=()=>{data.stickers.forEach(s=>onToggle(s,0));onClose();};
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.6)",zIndex:400,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:th.card,borderRadius:20,padding:24,maxWidth:320,width:"100%",boxShadow:`0 24px 60px ${th.shadow}`,border:`1px solid ${th.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>
          <span style={{fontSize:28}}>{data.flag}</span>
          <div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:16,color:th.text}}>{tKey}</div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textMuted}}>{t.names[tKey]}</div>
          </div>
        </div>
        <button onClick={completeAll} style={{width:"100%",padding:"13px 0",borderRadius:12,border:"none",background:"#22C55E",color:"#fff",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",marginBottom:10}}>✓ {t.completeSection}</button>
        <button onClick={resetAll} style={{width:"100%",padding:"13px 0",borderRadius:12,border:"1.5px solid #FEE2E2",background:"transparent",color:"#EF4444",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer"}}>↺ {t.resetSection}</button>
      </div>
    </div>
  );
}

// ─── TEAM CARD ───────────────────────────────────────────────────────────────
function TeamCard({tKey,data,col,onToggle,filter,t,readonly}){
  const th=useTheme();
  const [menuOpen,setMenuOpen]=useState(false);
  const stickers=data.stickers;
  const visible=filter==="all"?stickers:filter==="missing"?stickers.filter(s=>!(col[s])):stickers.filter(s=>(col[s]||0)>=2);
  if(!visible.length)return null;
  const have=stickers.filter(s=>(col[s]||0)>=1).length;
  const pct=Math.round(have/stickers.length*100);
  const done=pct===100;
  const handleToggle=(id,forceVal)=>{if(forceVal!==undefined){onToggle(id,forceVal);return;}onToggle(id);};
  return(
    <>
      <div style={{background:th.card,borderRadius:16,overflow:"hidden",boxShadow:`0 1px 3px ${th.shadow},0 4px 16px ${th.shadow}`,border:`1px solid ${th.border}`,transition:"box-shadow 0.2s"}}
        onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 4px 20px ${th.shadowMid}`}
        onMouseLeave={e=>e.currentTarget.style.boxShadow=`0 1px 3px ${th.shadow},0 4px 16px ${th.shadow}`}>
        <div style={{height:4,background:done?"#22C55E":data.color,transition:"background 0.3s"}}/>
        <div style={{padding:"12px 14px 14px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:22,lineHeight:1}}>{data.flag}</span>
              <div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:14,color:th.text,letterSpacing:-0.3}}>{tKey}</div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textMuted,marginTop:1}}>{t.names[tKey]}</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{textAlign:"right"}}>
                <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:15,color:done?"#22C55E":th.text}}>{pct}<span style={{fontSize:10,fontWeight:600,color:th.textMuted}}>%</span></div>
                <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:th.textFaint}}>{have}/{stickers.length}</div>
              </div>
              {!readonly&&<button onClick={()=>setMenuOpen(true)} style={{width:28,height:28,borderRadius:8,border:`1.5px solid ${th.borderMid}`,background:th.bg,cursor:"pointer",fontSize:14,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:th.textSub}}>⋯</button>}
            </div>
          </div>
          <div style={{height:4,background:th.progressBg,borderRadius:99,marginBottom:12,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${pct}%`,background:done?"#22C55E":data.color,borderRadius:99,transition:"width 0.4s ease"}}/>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
            {visible.map(s=><Chip key={s} id={s} state={col[s]||0} onToggle={handleToggle} readonly={readonly}/>)}
          </div>
        </div>
      </div>
      {menuOpen&&<SectionMenu tKey={tKey} data={data} col={col} onToggle={handleToggle} t={t} onClose={()=>setMenuOpen(false)}/>}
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
  return(<div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:20,color:th.text,marginBottom:18,letterSpacing:-0.5}}>{children}</div>);
}

// ─── SHARE MODAL ─────────────────────────────────────────────────────────────
function ShareModal({col,t,onClose}){
  const th=useTheme();
  const [copied,setCopied]=useState(false);
  const encoded=useMemo(()=>encode(col),[col]);
  const url=`https://mystickerfolio.com/#share=${encoded}`;
  const copy=()=>{navigator.clipboard.writeText(url);setCopied(true);setTimeout(()=>setCopied(false),2500);};
  return(
    <Modal onClose={onClose}>
      <ModalTitle>🔗 {t.shareTitle}</ModalTitle>
      <div style={{background:th.bg,borderRadius:10,padding:"10px 14px",fontFamily:"'DM Mono',monospace",fontSize:10,wordBreak:"break-all",color:th.textSub,marginBottom:16,lineHeight:1.6,maxHeight:80,overflow:"auto",border:`1px solid ${th.border}`}}>{url}</div>
      <PrimaryBtn onClick={copy} active={copied}>{copied?`✓ ${t.copied}`:`📋 ${t.copyLink}`}</PrimaryBtn>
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
      <p style={{fontFamily:"'Outfit',sans-serif",fontSize:13,color:th.textSub,marginBottom:14,marginTop:-10}}>{t.tradeSub}</p>
      <input value={url} onChange={e=>setUrl(e.target.value)} placeholder={t.tradePlaceholder}
        style={{width:"100%",padding:"11px 14px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"'Outfit',sans-serif",fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:12,color:th.text,background:th.bg}}
        onFocus={e=>e.target.style.borderColor="#6366F1"} onBlur={e=>e.target.style.borderColor=th.borderMid}
      />
      <PrimaryBtn onClick={analyze} style={{marginBottom:16}}>{t.tradeBtn}</PrimaryBtn>
      {result?.err&&<p style={{color:"#EF4444",fontSize:13,fontFamily:"'Outfit',sans-serif"}}>{t.tradeInvalid}</p>}
      {result&&!result.err&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:4}}>
          {[
            {title:t.tradeGive,items:result.give,color:"#22C55E",sub:t.tradeGiveSub(result.give.length)},
            {title:t.tradeGet,items:result.get,color:"#6366F1",sub:t.tradeGetSub(result.get.length)},
          ].map(({title,items,color,sub})=>(
            <div key={title} style={{background:th.bg,borderRadius:12,padding:14,border:`1px solid ${th.border}`}}>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:14,color,marginBottom:2}}>{title}</div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textMuted,marginBottom:items.length?10:0}}>{sub}</div>
              {items.length===0?<div style={{fontSize:12,color:th.textFaint,fontFamily:"'Outfit',sans-serif"}}>{t.tradeNone}</div>:
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {items.map(s=><span key={s} style={{background:color,color:"#fff",borderRadius:6,fontSize:10,padding:"3px 7px",fontFamily:"'DM Mono',monospace",fontWeight:500}}>{s}</span>)}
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
    fontFamily:"'DM Mono',monospace",fontWeight:800,fontSize:24,textAlign:"center",color:th.text,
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
      <div style={{fontFamily:"'DM Mono',monospace",fontWeight:700,fontSize:20,color:th.textFaint,margin:"0 2px"}}>·</div>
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

function TeamInfoBar({tKey,teamData,stickerKey,col,t,stateCfg,stateOf}){
  const th=useTheme();if(!tKey||!teamData)return null;
  return(
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16,padding:"10px 14px",background:th.card,borderRadius:12,border:`1px solid ${th.border}`}}>
      <span style={{fontSize:24}}>{teamData.flag}</span>
      <div>
        <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:15,color:th.text}}>{tKey}</div>
        <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textMuted}}>{t.names[tKey]}</div>
      </div>
      {stickerKey&&(()=>{const v=stateOf(stickerKey);const cfg=stateCfg(v);return(
        <div style={{marginLeft:"auto",background:cfg.bg,border:`1.5px solid ${cfg.border}`,borderRadius:8,padding:"4px 12px",fontFamily:"'Outfit',sans-serif",fontSize:12,fontWeight:700,color:cfg.text}}>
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
  useEffect(()=>{if(subTab==="search")setTimeout(()=>searchOTP.refs[0].current?.focus(),100);else setTimeout(()=>addOTP.refs[0].current?.focus(),100);},[subTab]);
  const ResetBtn=({otp})=>(
    <div style={{display:"flex",justifyContent:"center",marginBottom:20}}>
      <button onClick={()=>otp.reset()} style={{padding:"8px 20px",borderRadius:10,border:`2px solid ${th.borderMid}`,background:th.card,cursor:"pointer",fontSize:13,fontFamily:"'Outfit',sans-serif",fontWeight:600,color:th.textSub,transition:"all 0.15s"}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="#EF4444";e.currentTarget.style.color="#EF4444";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor=th.borderMid;e.currentTarget.style.color=th.textSub;}}>↺ {t.quickReset}</button>
    </div>
  );
  return(
    <div style={{maxWidth:600,margin:"0 auto",padding:"20px 16px"}}>
      <div style={{marginBottom:20}}>
        <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:22,color:th.text,letterSpacing:-0.5}}>⚡ {t.navSearch}</div>
      </div>
      <div style={{display:"flex",background:th.tabBg,borderRadius:12,padding:4,gap:3,marginBottom:24}}>
        {[{id:"search",label:t.quickSearchTab},{id:"add",label:t.quickAddTab}].map(({id,label})=>(
          <button key={id} onClick={()=>setSubTab(id)} style={{flex:1,padding:"10px 0",borderRadius:9,border:"none",cursor:"pointer",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:14,background:subTab===id?th.toggleActive:"transparent",color:subTab===id?th.toggleActiveText:th.tabInactiveText,boxShadow:subTab===id?"0 1px 4px rgba(0,0,0,0.12)":"none",transition:"all 0.15s"}}>{label}</button>
        ))}
      </div>
      {subTab==="search"&&(
        <div>
          <div style={{fontFamily:"'Outfit',sans-serif",fontSize:12,color:th.textMuted,marginBottom:16,textAlign:"center"}}>{t.quickSearchHint}</div>
          <div style={{marginBottom:20}}><OTPInput boxes={searchOTP.boxes} setBoxes={searchOTP.setBoxes} refs={searchOTP.refs} isTwoLetter={searchOTP.isTwoLetter}/></div>
          <ResetBtn otp={searchOTP}/>
          <TeamInfoBar tKey={searchOTP.tKey} teamData={searchOTP.teamData} stickerKey={searchOTP.stickerKey} col={col} t={t} stateCfg={stateCfg} stateOf={stateOf}/>
          {searchOTP.boxes[0]&&!searchOTP.tKey&&<div style={{textAlign:"center",padding:32,color:th.textFaint,fontFamily:"'Outfit',sans-serif",fontSize:15,fontWeight:600}}>{t.quickNotFound}</div>}
          {searchOTP.tKey&&searchOTP.teamData&&!searchOTP.boxes[3]&&(
            <div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textMuted,marginBottom:10,fontWeight:600}}>{searchOTP.teamData.stickers.filter(s=>stateOf(s)>=1).length} / {searchOTP.teamData.stickers.length}</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {searchOTP.teamData.stickers.map(s=>{const v=stateOf(s);const cfg=stateCfg(v);return(
                  <div key={s} style={{background:cfg.bg,color:cfg.text,border:`1.5px solid ${cfg.border}`,borderRadius:8,fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:700,padding:"8px 6px",minWidth:46,textAlign:"center",position:"relative"}}>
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
          <div style={{fontFamily:"'Outfit',sans-serif",fontSize:12,color:th.textMuted,marginBottom:16,textAlign:"center"}}>{t.quickAddHint}</div>
          <div style={{marginBottom:20}}><OTPInput boxes={addOTP.boxes} setBoxes={addOTP.setBoxes} refs={addOTP.refs} isTwoLetter={addOTP.isTwoLetter}/></div>
          <ResetBtn otp={addOTP}/>
          <TeamInfoBar tKey={addOTP.tKey} teamData={addOTP.teamData} stickerKey={addOTP.stickerKey} col={col} t={t} stateCfg={stateCfg} stateOf={stateOf}/>
          {addOTP.boxes[0]&&!addOTP.tKey&&<div style={{textAlign:"center",padding:32,color:th.textFaint,fontFamily:"'Outfit',sans-serif",fontSize:15,fontWeight:600}}>{t.quickNotFound}</div>}
          {addOTP.stickerKey&&addOTP.isComplete&&(()=>{const v=stateOf(addOTP.stickerKey);const cfg=stateCfg(v);return(
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              <div style={{padding:16,background:cfg.bg,borderRadius:14,border:`2px solid ${cfg.border}`,textAlign:"center"}}>
                <div style={{fontFamily:"'DM Mono',monospace",fontWeight:800,fontSize:22,color:cfg.text,marginBottom:4}}>{addOTP.stickerKey}</div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:12,color:cfg.text,fontWeight:600}}>{cfg.label}{v>=2?` ×${v-1}`:""}</div>
              </div>
              <button onClick={handleAdd} style={{width:"100%",padding:"16px 0",borderRadius:14,border:"none",background:th.btnPrimary,color:th.btnPrimaryText,fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:16,cursor:"pointer",transition:"opacity 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
                {v===0?`✓ ${t.quickAddBtn}`:v===1?`+1 ${t.quickAddSpare}`:`+1 ${t.quickAddSpare} (${v-1}x)`}
              </button>
            </div>
          );})()}
          {lastAdded&&(
            <div style={{marginTop:16,padding:"12px 16px",background:"#F0FDF4",borderRadius:12,border:"1px solid #BBF7D0",display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:18}}>✓</span>
              <div>
                <div style={{fontFamily:"'DM Mono',monospace",fontWeight:700,fontSize:14,color:"#15803D"}}>{lastAdded}</div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:"#4ADE80"}}>{t[`s${Math.min(stateOf(lastAdded),2)}`]}</div>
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
        <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:22,color:th.text,letterSpacing:-0.5,marginBottom:2}}>🔁 {t.dupTitle}</div>
        <div style={{fontFamily:"'Outfit',sans-serif",fontSize:13,color:th.textMuted}}>{totalSpares} {t.dupTotal}</div>
      </div>
      {totalSpares===0?<div style={{textAlign:"center",padding:80,color:th.textFaint,fontFamily:"'Outfit',sans-serif",fontSize:15,fontWeight:600}}>{t.dupNone}</div>:(
        <>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchPlaceholder}
            style={{width:"100%",padding:"10px 14px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"'Outfit',sans-serif",fontSize:13,outline:"none",marginBottom:14,boxSizing:"border-box",background:th.card,color:th.text}}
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
                        <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:13,color:th.text}}>{k}</div>
                        <div style={{fontFamily:"'Outfit',sans-serif",fontSize:10,color:th.textMuted}}>{t.names[k]}</div>
                      </div>
                      <div style={{marginLeft:"auto",background:th.chipSpare.bg,color:th.chipSpare.text,borderRadius:8,padding:"3px 10px",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:12}}>{dups.reduce((a,s)=>a+(col[s]-1),0)}x</div>
                    </div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                      {dups.map(s=>{const cnt=col[s]||0;return(
                        <div key={s} style={{display:"flex",alignItems:"center",gap:4,background:th.chipSpare.bg,borderRadius:8,padding:"4px 8px",border:`1.5px solid ${th.chipSpare.border}`}}>
                          <span style={{fontFamily:"'DM Mono',monospace",fontSize:10,fontWeight:700,color:th.chipSpare.text}}>{s}</span>
                          <div style={{display:"flex",gap:2}}>
                            <button onClick={()=>onToggle(s,Math.max(1,cnt-1))} style={{width:18,height:18,borderRadius:5,border:`1px solid ${th.chipSpare.border}`,background:th.card,cursor:"pointer",fontSize:11,display:"flex",alignItems:"center",justifyContent:"center",color:th.chipSpare.text,fontWeight:700}}>−</button>
                            <span style={{fontFamily:"'Outfit',sans-serif",fontSize:10,fontWeight:800,color:th.chipSpare.text,minWidth:16,textAlign:"center"}}>{cnt-1}x</span>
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
        <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13,color:th.text,lineHeight:1.4}}>{q}</span>
        <span style={{fontSize:16,color:th.textMuted,flexShrink:0,transition:"transform 0.2s",transform:open?"rotate(45deg)":"rotate(0deg)"}}>+</span>
      </button>
      {open&&<div style={{padding:"0 16px 14px",background:th.card,borderTop:`1px solid ${th.border}`}}>
        <p style={{fontFamily:"'Outfit',sans-serif",fontSize:12,color:th.textSub,lineHeight:1.7,marginTop:12}}>{a}</p>
      </div>}
    </div>
  );
}

// ─── SETTINGS PAGE ───────────────────────────────────────────────────────────
function SettingsPage({lang,setLang,col,setCol,t,fileRef,backup,restore,darkMode,setDarkMode}){
  const th=useTheme();
  return(
    <div style={{maxWidth:600,margin:"0 auto",padding:"20px 20px"}}>
      <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:22,color:th.text,letterSpacing:-0.5,marginBottom:20}}>⚙️ {t.settingsTitle}</div>

      <SettingsSection title={darkMode?"Dark Mode":"Light Mode"}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span style={{fontFamily:"'Outfit',sans-serif",fontSize:13,color:th.textSub}}>{darkMode?t.darkModeOn:t.darkModeOff}</span>
          <button onClick={()=>setDarkMode(d=>!d)} style={{width:52,height:28,borderRadius:99,border:"none",cursor:"pointer",background:darkMode?"#6366F1":"#E2E8F0",position:"relative",transition:"background 0.2s",flexShrink:0}}>
            <div style={{position:"absolute",top:3,left:darkMode?26:3,width:22,height:22,borderRadius:99,background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
          </button>
        </div>
      </SettingsSection>

      <SettingsSection title={t.settingsLang}>
        <div style={{display:"flex",background:th.toggleBg,borderRadius:10,padding:3,gap:2,width:"fit-content"}}>
          {["tr","en"].map(l=>(
            <button key={l} onClick={()=>setLang(l)} style={{padding:"8px 20px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13,letterSpacing:0.5,background:lang===l?th.toggleActive:"transparent",color:lang===l?th.toggleActiveText:th.toggleInactiveText,boxShadow:lang===l?"0 1px 3px rgba(0,0,0,0.15)":"none",transition:"all 0.15s"}}>{l.toUpperCase()}</button>
          ))}
        </div>
      </SettingsSection>

      <SettingsSection title={`${t.settingsBackup} / ${t.settingsRestore}`}>
        <div style={{display:"flex",gap:10}}>
          <input type="file" accept=".json" ref={fileRef} onChange={restore} style={{display:"none"}}/>
          <GhostBtn onClick={()=>fileRef.current.click()}>⬆ {t.settingsRestore}</GhostBtn>
          <GhostBtn onClick={backup}>⬇ {t.settingsBackup}</GhostBtn>
        </div>
      </SettingsSection>

      <SettingsSection title={t.settingsReset}>
        <button onClick={()=>{if(window.confirm(t.resetConfirm))setCol({});}} style={{padding:"10px 20px",borderRadius:10,border:"1.5px solid #FEE2E2",background:"transparent",color:"#EF4444",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13,cursor:"pointer"}}>↺ {t.settingsReset}</button>
      </SettingsSection>

      <SettingsSection title={t.settingsAbout}>
        <div style={{fontFamily:"'Outfit',sans-serif",fontSize:13,color:th.textSub,lineHeight:1.8}}>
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
      <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:12,color:th.textMuted,letterSpacing:0.5,marginBottom:12,textTransform:"uppercase"}}>{title}</div>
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
            <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:26,color,lineHeight:1}}>{val}</div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color,opacity:0.8,marginTop:4,fontWeight:600}}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{background:th.card,borderRadius:14,padding:"14px 18px",marginBottom:16,border:`1px solid ${th.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8}}>
          <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13,color:th.textSub}}>{t.progress}</span>
          <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:22,color:pct>80?"#22C55E":th.text}}>{pct}<span style={{fontSize:14,color:th.textMuted}}>%</span></span>
        </div>
        <div style={{height:8,background:th.progressBg,borderRadius:99,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,borderRadius:99,transition:"width 0.6s ease",background:"linear-gradient(90deg,#E63946 0%,#F77F00 25%,#FCBF49 50%,#2DC653 75%,#4361EE 100%)"}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
          <span style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:th.textFaint}}>{stats.have}/{stats.total}</span>
          <span style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:th.textFaint}}>{stats.missing} {t.statMissing.toLowerCase()}</span>
        </div>
      </div>
      <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
        <div style={{display:"flex",gap:8,background:th.card,borderRadius:10,padding:"8px 12px",border:`1px solid ${th.border}`}}>
          {[[t.s0,th.chipMissing.bg,th.chipMissing.border],[t.s1,th.chipHave.bg,th.chipHave.border],[t.s2,th.chipSpare.bg,th.chipSpare.border]].map(([lbl,bg,c])=>(
            <div key={lbl} style={{display:"flex",alignItems:"center",gap:5}}>
              <div style={{width:14,height:14,borderRadius:4,background:bg,border:`1.5px solid ${c}`}}/>
              <span style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textSub,fontWeight:600}}>{lbl}</span>
            </div>
          ))}
        </div>
        <span style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:th.textFaint}}>{t.hint}</span>
        <div style={{flex:1,minWidth:160,position:"relative"}}>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,pointerEvents:"none"}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchPlaceholder}
            style={{width:"100%",padding:"9px 12px 9px 36px",borderRadius:10,border:`1.5px solid ${th.borderMid}`,fontFamily:"'Outfit',sans-serif",fontSize:13,outline:"none",background:th.card,color:th.text,boxSizing:"border-box"}}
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
      {teams.length===0&&<div style={{textAlign:"center",padding:"80px 0",color:th.textFaint,fontFamily:"'Outfit',sans-serif",fontSize:16,fontWeight:600}}>{t.noResults}</div>}
      <div style={{height:48}}/>
    </div>
  );
}

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function PrimaryBtn({onClick,children,active,style={}}){
  const th=useTheme();
  return(<button onClick={onClick} style={{width:"100%",padding:"13px 0",borderRadius:12,border:"none",background:active?"#22C55E":th.btnPrimary,color:th.btnPrimaryText,fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:15,cursor:"pointer",transition:"background 0.2s",...style}} onMouseEnter={e=>e.currentTarget.style.opacity="0.9"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{children}</button>);
}
function TabBtn({active,onClick,children}){
  const th=useTheme();
  return(<button onClick={onClick} style={{padding:"8px 16px",borderRadius:9,border:"none",cursor:"pointer",fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:13,background:active?th.tabActive:"transparent",color:active?th.tabActiveText:th.tabInactiveText,transition:"all 0.15s"}}>{children}</button>);
}
function GhostBtn({onClick,children}){
  const th=useTheme();
  return(<button onClick={onClick} style={{padding:"8px 14px",borderRadius:10,border:`1.5px solid ${th.btnGhostBorder}`,background:th.card,color:th.btnGhostText,fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer",transition:"all 0.15s",whiteSpace:"nowrap"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=th.textMuted;e.currentTarget.style.color=th.text;}} onMouseLeave={e=>{e.currentTarget.style.borderColor=th.btnGhostBorder;e.currentTarget.style.color=th.btnGhostText;}}>{children}</button>);
}
function SolidBtn({onClick,children}){
  const th=useTheme();
  return(<button onClick={onClick} style={{padding:"8px 18px",borderRadius:10,border:"none",background:th.btnPrimary,color:th.btnPrimaryText,fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13,cursor:"pointer",transition:"opacity 0.15s",whiteSpace:"nowrap"}} onMouseEnter={e=>e.currentTarget.style.opacity="0.85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>{children}</button>);
}
function Toast({msg,onDone}){
  const th=useTheme();
  useEffect(()=>{const id=setTimeout(onDone,2200);return()=>clearTimeout(id);},[onDone]);
  return(<div style={{position:"fixed",bottom:90,left:"50%",transform:"translateX(-50%)",background:th.btnPrimary,color:th.btnPrimaryText,padding:"12px 24px",borderRadius:12,fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:14,boxShadow:`0 8px 32px ${th.shadow}`,zIndex:600,animation:"slideUp 0.25s ease",whiteSpace:"nowrap"}}>✓ {msg}</div>);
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
          <span style={{fontFamily:"'Outfit',sans-serif",fontSize:11,fontWeight:active?800:500,letterSpacing:active?-0.3:0}}>{label}</span>
          {badge&&<div style={{position:"absolute",top:6,right:"calc(50% - 20px)",background:"#EF4444",color:"#fff",fontSize:8,fontWeight:800,borderRadius:99,padding:"1px 4px",fontFamily:"'Outfit',sans-serif",lineHeight:1.4,minWidth:14,textAlign:"center"}}>{badge>99?"99+":badge}</div>}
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
  }catch{}return null;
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
  useEffect(()=>{if(!readonly)try{localStorage.setItem("msf2",JSON.stringify(col));}catch{};},[col,readonly]);
  useEffect(()=>{try{localStorage.setItem("msf_lang",lang);}catch{};},[lang]);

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
      <div style={{minHeight:"100vh",background:th.bg,fontFamily:"'Outfit',sans-serif",paddingBottom:72,transition:"background 0.2s"}}>
        <header style={{background:th.card,borderBottom:`1.5px solid ${th.border}`,position:"sticky",top:0,zIndex:100,boxShadow:`0 1px 8px ${th.shadow}`}}>
          <div style={{height:3,background:"linear-gradient(90deg,#E63946,#F77F00,#FCBF49,#2DC653,#4361EE)"}}/>
          <div style={{maxWidth:1240,margin:"0 auto",padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,flexWrap:"wrap"}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div style={{width:38,height:38,borderRadius:12,background:"linear-gradient(135deg,#E63946,#4361EE)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,boxShadow:"0 2px 8px rgba(99,102,241,0.3)"}}>⚽</div>
              <div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:18,color:th.text,letterSpacing:-0.5}}>MyStickerFolio</div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:10,color:th.textMuted,fontWeight:500}}>{t.tagline}</div>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              <button onClick={()=>setDarkMode(d=>!d)} style={{width:36,height:36,borderRadius:10,border:`1.5px solid ${th.borderMid}`,background:th.card,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s",flexShrink:0}} title={darkMode?"Light mode":"Dark mode"}>{darkMode?"☀️":"🌙"}</button>
              <div style={{display:"flex",background:th.toggleBg,borderRadius:10,padding:3,gap:2}}>
                {["tr","en"].map(l=>(
                  <button key={l} onClick={()=>setLang(l)} style={{padding:"5px 12px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:12,letterSpacing:0.5,background:lang===l?th.toggleActive:"transparent",color:lang===l?th.toggleActiveText:th.toggleInactiveText,boxShadow:lang===l?"0 1px 3px rgba(0,0,0,0.15)":"none",transition:"all 0.15s"}}>{l.toUpperCase()}</button>
                ))}
              </div>
              {!readonly&&<>
                <input type="file" accept=".json" ref={fileRef} onChange={restore} style={{display:"none"}}/>
                <GhostBtn onClick={()=>setModal("trade")}>🔄 {t.btnTrade}</GhostBtn>
                <SolidBtn onClick={()=>setModal("share")}>📤 {t.btnShare}</SolidBtn>
              </>}
              {readonly&&<div style={{background:"#FEF3C7",color:"#92400E",borderRadius:8,padding:"6px 12px",fontSize:12,fontWeight:600,fontFamily:"'Outfit',sans-serif"}}>👁 View only</div>}
            </div>
          </div>
        </header>
        {tab==="album"&&<AlbumPage col={col} onToggle={albumToggle} t={t} filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} readonly={readonly}/>}
        {tab==="duplicates"&&<DuplicatesPage col={col} onToggle={spareToggle} t={t}/>}
        {tab==="search"&&<QuickSearchPage col={col} onToggle={albumToggle} t={t}/>}
        {tab==="settings"&&<SettingsPage lang={lang} setLang={setLang} col={col} setCol={setCol} t={t} fileRef={fileRef} backup={backup} restore={restore} darkMode={darkMode} setDarkMode={setDarkMode}/>}
        {!readonly&&<BottomNav tab={tab} setTab={setTab} t={t} sparesCount={stats.spareCount}/>}
        {modal==="share"&&<ShareModal col={col} t={t} onClose={()=>setModal(null)}/>}
        {modal==="trade"&&<TradeModal col={col} t={t} onClose={()=>setModal(null)}/>}
        {toast&&<Toast msg={toast} onDone={()=>setToast(null)}/>}
      </div>
    </ThemeCtx.Provider>
  );
}
