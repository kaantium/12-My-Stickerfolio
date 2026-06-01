import { useState, useEffect, useCallback, useMemo, useRef } from "react";

// ─── i18n ────────────────────────────────────────────────────────────────────
const T = {
  tr: {
    tagline: "FIFA World Cup 2026",
    statTotal:"Toplam", statHave:"Elimde Var", statMissing:"Eksik", statSpare:"Fazlam",
    progress:"Tamamlanma",
    s0:"Eksik", s1:"Var", s2:"Fazla",
    hint:"Tek tık: Eksik → Var → Fazla",
    searchPlaceholder:"Takım ara…  BRA · Türkiye · Germany",
    fAll:"Tümü", fMissing:"Eksikler", fSpare:"Fazlalar",
    btnTrade:"Takas", btnShare:"Paylaş",
    btnBackup:"Yedekle", btnRestore:"Yükle",
    resetConfirm:"Tüm koleksiyonu sıfırla?",
    noResults:"Sonuç bulunamadı",
    shareTitle:"Koleksiyonu Paylaş",
    shareAll:"Tümü", shareMissing:"Eksiklerim", shareSpare:"Fazlalarım",
    copyLink:"Linki Kopyala", copied:"Kopyalandı!",
    tradeTitle:"Takas Analizi",
    tradeSub:"Karşı tarafın paylaşım linkini yapıştır",
    tradeBtn:"Analiz Et", tradeInvalid:"Geçersiz link.",
    tradeGive:"Ben verebilirim", tradeGet:"O verebilir",
    tradeGiveSub:n=>`Bende fazla, onda eksik — ${n} sticker`,
    tradeGetSub:n=>`Onda fazla, bende eksik — ${n} sticker`,
    tradeNone:"Eşleşme yok",
    tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Yedek indirildi!",
    restoreSuccess:"Koleksiyon yüklendi!",
    restoreFail:"Dosya okunamadı.",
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
    statTotal:"Total", statHave:"I Have", statMissing:"Missing", statSpare:"Spares",
    progress:"Completion",
    s0:"Missing", s1:"Have", s2:"Spare",
    hint:"One tap: Missing → Have → Spare",
    searchPlaceholder:"Search team…  BRA · Turkey · Germany",
    fAll:"All", fMissing:"Missing", fSpare:"Spares",
    btnTrade:"Trade", btnShare:"Share",
    btnBackup:"Backup", btnRestore:"Restore",
    resetConfirm:"Reset entire collection?",
    noResults:"No results found",
    shareTitle:"Share Collection",
    shareAll:"All", shareMissing:"My Missing", shareSpare:"My Spares",
    copyLink:"Copy Link", copied:"Copied!",
    tradeTitle:"Trade Analysis",
    tradeSub:"Paste the other person's share link",
    tradeBtn:"Analyze", tradeInvalid:"Invalid link.",
    tradeGive:"I can give", tradeGet:"They can give",
    tradeGiveSub:n=>`My spares, their missing — ${n} stickers`,
    tradeGetSub:n=>`Their spares, my missing — ${n} stickers`,
    tradeNone:"No matches",
    tradePlaceholder:"https://mystickerfolio.com/#share=…",
    backupDone:"Backup downloaded!",
    restoreSuccess:"Collection loaded!",
    restoreFail:"Could not read file.",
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
const n20 = (prefix) => Array.from({length:20},(_,i)=>`${prefix}${i+1}`);
const TEAMS = {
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

// ─── ENCODE/DECODE ───────────────────────────────────────────────────────────
const ALL_STICKERS = Object.values(TEAMS).flatMap(t=>t.stickers);
function encode(col){
  const bits=ALL_STICKERS.map(s=>col[s]||0);
  const bytes=[];
  for(let i=0;i<bits.length;i+=4){let b=0;for(let j=0;j<4;j++)b|=((bits[i+j]||0)&3)<<(j*2);bytes.push(b);}
  return btoa(String.fromCharCode(...bytes)).replace(/=/g,"").replace(/\+/g,"-").replace(/\//g,"_");
}
function decode(enc){
  try{
    const bytes=atob(enc.replace(/-/g,"+").replace(/_/g,"/")).split("").map(c=>c.charCodeAt(0));
    const bits=[];bytes.forEach(b=>{for(let j=0;j<4;j++)bits.push((b>>(j*2))&3);});
    const col={};ALL_STICKERS.forEach((s,i)=>{if(bits[i]!==undefined)col[s]=bits[i];});return col;
  }catch{return{};}
}
function getStats(col){
  let total=0,have=0,dup=0;
  Object.values(TEAMS).forEach(t=>t.stickers.forEach(s=>{total++;if(col[s]===1)have++;if(col[s]===2)dup++;}));
  return{total,have,dup,missing:total-have-dup};
}

// ─── STICKER CHIP ────────────────────────────────────────────────────────────
function Chip({id,state,onToggle,readonly}){
  const cfg=[
    {bg:"#F1F5F9",border:"#CBD5E1",text:"#94A3B8"},
    {bg:"#DCFCE7",border:"#22C55E",text:"#15803D"},
    {bg:"#FEF3C7",border:"#F59E0B",text:"#92400E"},
  ][state||0];
  return(
    <button
      onClick={()=>!readonly&&onToggle(id)}
      style={{
        background:cfg.bg,color:cfg.text,border:`1.5px solid ${cfg.border}`,
        borderRadius:8,fontSize:11,fontFamily:"'DM Mono',monospace",fontWeight:500,
        padding:"7px 6px",cursor:readonly?"default":"pointer",
        minWidth:44,textAlign:"center",
        transition:"all 0.12s",lineHeight:1,userSelect:"none",
        boxShadow:state?`0 0 0 0px ${cfg.border}`:"none",
        position:"relative",
      }}
      onMouseEnter={e=>{if(!readonly){e.currentTarget.style.transform="translateY(-1px)";e.currentTarget.style.boxShadow=`0 3px 8px ${cfg.border}55`;}}}
      onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=state?`0 0 0 0px ${cfg.border}`:"none";}}
    >
      {id}
      {state===2&&<span style={{position:"absolute",top:-4,right:-4,background:"#F59E0B",color:"#fff",fontSize:7,fontFamily:"'Outfit',sans-serif",fontWeight:800,borderRadius:99,padding:"1px 3px",lineHeight:1}}>2×</span>}
    </button>
  );
}

// ─── TEAM CARD ───────────────────────────────────────────────────────────────
function TeamCard({tKey,data,col,onToggle,filter,t,readonly}){
  const stickers=data.stickers;
  const visible=filter==="all"?stickers:filter==="missing"?stickers.filter(s=>!(col[s])):stickers.filter(s=>col[s]===2);
  if(!visible.length)return null;
  const have=stickers.filter(s=>col[s]>=1).length;
  const pct=Math.round(have/stickers.length*100);
  const done=pct===100;
  return(
    <div style={{
      background:"#fff",borderRadius:16,overflow:"hidden",
      boxShadow:"0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
      border:"1px solid #F1F5F9",
      transition:"box-shadow 0.2s",
    }}
    onMouseEnter={e=>e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.1)"}
    onMouseLeave={e=>e.currentTarget.style.boxShadow="0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)"}
    >
      {/* card header strip */}
      <div style={{height:4,background:done?"#22C55E":data.color,transition:"background 0.3s"}}/>
      <div style={{padding:"12px 14px 14px"}}>
        {/* team info row */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:22,lineHeight:1}}>{data.flag}</span>
            <div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:14,color:"#0F172A",letterSpacing:-0.3}}>{tKey}</div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:"#94A3B8",marginTop:1}}>{t.names[tKey]}</div>
            </div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:15,color:done?"#22C55E":"#0F172A"}}>{pct}<span style={{fontSize:10,fontWeight:600,color:"#94A3B8"}}>%</span></div>
            <div style={{fontFamily:"'DM Mono',monospace",fontSize:9,color:"#CBD5E1"}}>{have}/{stickers.length}</div>
          </div>
        </div>
        {/* progress bar */}
        <div style={{height:4,background:"#F1F5F9",borderRadius:99,marginBottom:12,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:done?"#22C55E":data.color,borderRadius:99,transition:"width 0.4s ease"}}/>
        </div>
        {/* chips */}
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
          {visible.map(s=><Chip key={s} id={s} state={col[s]||0} onToggle={onToggle} readonly={readonly}/>)}
        </div>
      </div>
    </div>
  );
}

// ─── MODAL WRAPPER ───────────────────────────────────────────────────────────
function Modal({onClose,children}){
  useEffect(()=>{
    const h=(e)=>{if(e.key==="Escape")onClose();};
    document.addEventListener("keydown",h);return()=>document.removeEventListener("keydown",h);
  },[onClose]);
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.6)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",padding:16,backdropFilter:"blur(4px)"}}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:28,maxWidth:440,width:"100%",boxShadow:"0 32px 80px rgba(0,0,0,0.25)",maxHeight:"90vh",overflowY:"auto"}}>
        {children}
      </div>
    </div>
  );
}

function ModalTitle({children}){
  return <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:20,color:"#0F172A",marginBottom:18,letterSpacing:-0.5}}>{children}</div>;
}

// ─── SHARE MODAL ─────────────────────────────────────────────────────────────
function ShareModal({col,t,onClose}){
  const [copied,setCopied]=useState(false);
  const encoded=useMemo(()=>encode(col),[col]);
  const url=`https://mystickerfolio.com/#share=${encoded}`;
  const copy=()=>{navigator.clipboard.writeText(url);setCopied(true);setTimeout(()=>setCopied(false),2500);};
  return(
    <Modal onClose={onClose}>
      <ModalTitle>🔗 {t.shareTitle}</ModalTitle>
      <div style={{background:"#F8FAFC",borderRadius:10,padding:"10px 14px",fontFamily:"'DM Mono',monospace",fontSize:10,wordBreak:"break-all",color:"#475569",marginBottom:16,lineHeight:1.6,maxHeight:80,overflow:"auto",border:"1px solid #E2E8F0"}}>{url}</div>
      <PrimaryBtn onClick={copy} active={copied}>{copied?`✓ ${t.copied}`:`📋 ${t.copyLink}`}</PrimaryBtn>
    </Modal>
  );
}

// ─── TRADE MODAL ─────────────────────────────────────────────────────────────
function TradeModal({col,t,onClose}){
  const [url,setUrl]=useState("");
  const [result,setResult]=useState(null);
  const analyze=()=>{
    const hash=url.includes("#share=")?url.split("#share=")[1]:url.trim();
    const other=decode(hash);
    if(!Object.keys(other).length){setResult({err:true});return;}
    const give=[],get=[];
    Object.values(TEAMS).forEach(tm=>tm.stickers.forEach(s=>{
      const m=col[s]||0,o=other[s]||0;
      if(m===2&&o===0)give.push(s);
      if(o===2&&m===0)get.push(s);
    }));
    setResult({give,get,err:false});
  };
  return(
    <Modal onClose={onClose}>
      <ModalTitle>🔄 {t.tradeTitle}</ModalTitle>
      <p style={{fontFamily:"'Outfit',sans-serif",fontSize:13,color:"#64748B",marginBottom:14,marginTop:-10}}>{t.tradeSub}</p>
      <input value={url} onChange={e=>setUrl(e.target.value)} placeholder={t.tradePlaceholder}
        style={{width:"100%",padding:"11px 14px",borderRadius:10,border:"1.5px solid #E2E8F0",fontFamily:"'Outfit',sans-serif",fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:12,color:"#0F172A"}}
        onFocus={e=>e.target.style.borderColor="#6366F1"} onBlur={e=>e.target.style.borderColor="#E2E8F0"}
      />
      <PrimaryBtn onClick={analyze} style={{marginBottom:16}}>{t.tradeBtn}</PrimaryBtn>
      {result?.err&&<p style={{color:"#EF4444",fontSize:13,fontFamily:"'Outfit',sans-serif"}}>{t.tradeInvalid}</p>}
      {result&&!result.err&&(
        <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:4}}>
          {[
            {title:t.tradeGive,items:result.give,color:"#22C55E",sub:t.tradeGiveSub(result.give.length)},
            {title:t.tradeGet,items:result.get,color:"#6366F1",sub:t.tradeGetSub(result.get.length)},
          ].map(({title,items,color,sub})=>(
            <div key={title} style={{background:"#F8FAFC",borderRadius:12,padding:14,border:"1px solid #F1F5F9"}}>
              <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:14,color,marginBottom:2}}>{title}</div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:"#94A3B8",marginBottom:items.length?10:0}}>{sub}</div>
              {items.length===0?<div style={{fontSize:12,color:"#CBD5E1",fontFamily:"'Outfit',sans-serif"}}>{t.tradeNone}</div>:
                <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                  {items.map(s=><span key={s} style={{background:color,color:"#fff",borderRadius:6,fontSize:10,padding:"3px 7px",fontFamily:"'DM Mono',monospace",fontWeight:500}}>{s}</span>)}
                </div>
              }
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}

// ─── SHARED UTILS ────────────────────────────────────────────────────────────
function PrimaryBtn({onClick,children,active,style={}}){
  return(
    <button onClick={onClick} style={{
      width:"100%",padding:"13px 0",borderRadius:12,border:"none",
      background:active?"#22C55E":"#0F172A",color:"#fff",
      fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:15,
      cursor:"pointer",transition:"background 0.2s, transform 0.1s",...style
    }}
    onMouseEnter={e=>{e.currentTarget.style.opacity="0.9"}}
    onMouseLeave={e=>{e.currentTarget.style.opacity="1"}}
    >{children}</button>
  );
}

function TabBtn({active,onClick,children}){
  return(
    <button onClick={onClick} style={{
      padding:"8px 16px",borderRadius:9,border:"none",cursor:"pointer",
      fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:13,
      background:active?"#0F172A":"transparent",
      color:active?"#fff":"#64748B",
      transition:"all 0.15s",
    }}>{children}</button>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────────────────
function Toast({msg,onDone}){
  useEffect(()=>{const id=setTimeout(onDone,2200);return()=>clearTimeout(id);},[onDone]);
  return(
    <div style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",
      background:"#0F172A",color:"#fff",padding:"12px 24px",borderRadius:12,
      fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:14,
      boxShadow:"0 8px 32px rgba(0,0,0,0.25)",zIndex:600,
      animation:"slideUp 0.25s ease",
    }}>
      ✓ {msg}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App(){
  const [col,setCol]=useState(()=>{
    try{
      const hash=window.location.hash;
      if(hash.startsWith("#share="))return decode(hash.slice(7));
      const s=localStorage.getItem("msf2");return s?JSON.parse(s):{};
    }catch{return{};}
  });
  const [lang,setLang]=useState(()=>localStorage.getItem("msf_lang")||"tr");
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");
  const [modal,setModal]=useState(null);
  const [toast,setToast]=useState(null);
  const fileRef=useRef();
  const readonly=window.location.hash.startsWith("#share=");
  const t=T[lang];

  useEffect(()=>{if(!readonly)try{localStorage.setItem("msf2",JSON.stringify(col));}catch{};},[col,readonly]);
  useEffect(()=>{try{localStorage.setItem("msf_lang",lang);}catch{};},[lang]);

  const toggle=useCallback((id)=>{
    setCol(p=>{const c=p[id]||0;return{...p,[id]:(c+1)%3};});
  },[]);

  const stats=useMemo(()=>getStats(col),[col]);
  const pct=Math.round(stats.have/stats.total*100);

  const teams=useMemo(()=>Object.entries(TEAMS).filter(([k,d])=>{
    if(search){const q=search.toLowerCase();return k.toLowerCase().includes(q)||(t.names[k]||"").toLowerCase().includes(q);}
    if(filter==="missing")return d.stickers.some(s=>!col[s]);
    if(filter==="spare")return d.stickers.some(s=>col[s]===2);
    return true;
  }),[search,filter,col,t]);

  const backup=()=>{
    const blob=new Blob([JSON.stringify(col,null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download=`mystickerfolio-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();setToast(t.backupDone);
  };
  const restore=(e)=>{
    const file=e.target.files[0];if(!file)return;
    const reader=new FileReader();
    reader.onload=(ev)=>{
      try{const data=JSON.parse(ev.target.result);setCol(data);setToast(t.restoreSuccess);}
      catch{setToast(t.restoreFail);}
    };
    reader.readAsText(file);e.target.value="";
  };

  return(
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:#F8FAFC;}
        @keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
        ::-webkit-scrollbar{width:6px;height:6px}
        ::-webkit-scrollbar-track{background:#F1F5F9}
        ::-webkit-scrollbar-thumb{background:#CBD5E1;border-radius:99px}
        input::placeholder{color:#94A3B8}
      `}</style>

      <div style={{minHeight:"100vh",background:"#F8FAFC",fontFamily:"'Outfit',sans-serif"}}>

        {/* ── HEADER ── */}
        <header style={{
          background:"#fff",
          borderBottom:"1px solid #F1F5F9",
          position:"sticky",top:0,zIndex:100,
        }}>
          {/* rainbow strip */}
          <div style={{height:3,background:"linear-gradient(90deg,#E63946,#F77F00,#FCBF49,#2DC653,#4361EE)"}}/>
          <div style={{maxWidth:1240,margin:"0 auto",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
            {/* logo */}
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{
                width:40,height:40,borderRadius:12,
                background:"linear-gradient(135deg,#E63946,#4361EE)",
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:20,boxShadow:"0 2px 8px rgba(99,102,241,0.3)"
              }}>⚽</div>
              <div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:18,color:"#0F172A",letterSpacing:-0.5}}>MyStickerFolio</div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:10,color:"#94A3B8",fontWeight:500}}>{t.tagline}</div>
              </div>
            </div>
            {/* actions */}
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
              {/* lang toggle */}
              <div style={{display:"flex",background:"#F1F5F9",borderRadius:10,padding:3,gap:2}}>
                {["tr","en"].map(l=>(
                  <button key={l} onClick={()=>setLang(l)} style={{
                    padding:"5px 12px",borderRadius:8,border:"none",cursor:"pointer",
                    fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:12,letterSpacing:0.5,
                    background:lang===l?"#fff":"transparent",
                    color:lang===l?"#0F172A":"#94A3B8",
                    boxShadow:lang===l?"0 1px 3px rgba(0,0,0,0.1)":"none",
                    transition:"all 0.15s"
                  }}>{l.toUpperCase()}</button>
                ))}
              </div>
              {!readonly&&<>
                <input type="file" accept=".json" ref={fileRef} onChange={restore} style={{display:"none"}}/>
                <GhostBtn onClick={()=>fileRef.current.click()}>⬆ {t.btnRestore}</GhostBtn>
                <GhostBtn onClick={backup}>⬇ {t.btnBackup}</GhostBtn>
                <GhostBtn onClick={()=>setModal("trade")}>🔄 {t.btnTrade}</GhostBtn>
                <SolidBtn onClick={()=>setModal("share")}>📤 {t.btnShare}</SolidBtn>
              </>}
              {readonly&&<div style={{background:"#FEF3C7",color:"#92400E",borderRadius:8,padding:"6px 12px",fontSize:12,fontWeight:600,fontFamily:"'Outfit',sans-serif"}}>👁 View only</div>}
            </div>
          </div>
        </header>

        <div style={{maxWidth:1240,margin:"0 auto",padding:"20px 20px"}}>

          {/* ── STAT ROW ── */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16}}>
            {[
              {label:t.statTotal,val:stats.total,color:"#6366F1",bg:"#EEF2FF"},
              {label:t.statHave,val:stats.have,color:"#22C55E",bg:"#F0FDF4"},
              {label:t.statMissing,val:stats.missing,color:"#EF4444",bg:"#FEF2F2"},
              {label:t.statSpare,val:stats.dup,color:"#F59E0B",bg:"#FFFBEB"},
            ].map(({label,val,color,bg})=>(
              <div key={label} style={{background:bg,borderRadius:14,padding:"14px 16px",textAlign:"center"}}>
                <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:26,color,lineHeight:1}}>{val}</div>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color,opacity:0.7,marginTop:4,fontWeight:600}}>{label}</div>
              </div>
            ))}
          </div>

          {/* ── PROGRESS ── */}
          <div style={{background:"#fff",borderRadius:14,padding:"14px 18px",marginBottom:16,border:"1px solid #F1F5F9"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8}}>
              <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:13,color:"#64748B"}}>{t.progress}</span>
              <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:900,fontSize:22,color:pct>80?"#22C55E":"#0F172A"}}>{pct}<span style={{fontSize:14,color:"#94A3B8"}}>%</span></span>
            </div>
            <div style={{height:8,background:"#F1F5F9",borderRadius:99,overflow:"hidden"}}>
              <div style={{height:"100%",width:`${pct}%`,borderRadius:99,transition:"width 0.6s ease",
                background:"linear-gradient(90deg,#E63946 0%,#F77F00 25%,#FCBF49 50%,#2DC653 75%,#4361EE 100%)"
              }}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
              <span style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:"#CBD5E1"}}>{stats.have}/{stats.total}</span>
              <span style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:"#CBD5E1"}}>{stats.missing} {t.statMissing.toLowerCase()}</span>
            </div>
          </div>

          {/* ── LEGEND + CONTROLS ── */}
          <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"center"}}>
            {/* legend */}
            <div style={{display:"flex",gap:8,background:"#fff",borderRadius:10,padding:"8px 12px",border:"1px solid #F1F5F9"}}>
              {[[t.s0,"#F1F5F9","#94A3B8"],[t.s1,"#DCFCE7","#22C55E"],[t.s2,"#FEF3C7","#F59E0B"]].map(([lbl,bg,c])=>(
                <div key={lbl} style={{display:"flex",alignItems:"center",gap:5}}>
                  <div style={{width:14,height:14,borderRadius:4,background:bg,border:`1.5px solid ${c}`}}/>
                  <span style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:"#64748B",fontWeight:600}}>{lbl}</span>
                </div>
              ))}
            </div>
            <span style={{fontFamily:"'Outfit',sans-serif",fontSize:11,color:"#CBD5E1"}}>{t.hint}</span>
            {/* search */}
            <div style={{flex:1,minWidth:200,position:"relative"}}>
              <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,pointerEvents:"none"}}>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.searchPlaceholder}
                style={{width:"100%",padding:"9px 12px 9px 36px",borderRadius:10,border:"1.5px solid #E2E8F0",fontFamily:"'Outfit',sans-serif",fontSize:13,outline:"none",background:"#fff",color:"#0F172A"}}
                onFocus={e=>e.target.style.borderColor="#6366F1"} onBlur={e=>e.target.style.borderColor="#E2E8F0"}
              />
            </div>
            {/* filter tabs */}
            <div style={{display:"flex",background:"#F1F5F9",borderRadius:10,padding:3,gap:2}}>
              {[{id:"all",l:t.fAll},{id:"missing",l:t.fMissing},{id:"spare",l:t.fSpare}].map(({id,l})=>(
                <TabBtn key={id} active={filter===id} onClick={()=>setFilter(id)}>{l}</TabBtn>
              ))}
            </div>
            {!readonly&&<button onClick={()=>{if(window.confirm(t.resetConfirm))setCol({});}} style={{
              padding:"9px 12px",borderRadius:10,border:"1.5px solid #FEE2E2",
              background:"#fff",color:"#EF4444",fontFamily:"'Outfit',sans-serif",
              fontWeight:600,fontSize:13,cursor:"pointer"
            }}>↺</button>}
          </div>

          {/* ── GRID ── */}
          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",
            gap:14
          }}>
            {teams.map(([k,d])=>(
              <TeamCard key={k} tKey={k} data={d} col={col} onToggle={toggle} filter={filter} t={t} readonly={readonly}/>
            ))}
          </div>
          {teams.length===0&&(
            <div style={{textAlign:"center",padding:"80px 0",color:"#CBD5E1",fontFamily:"'Outfit',sans-serif",fontSize:16,fontWeight:600}}>{t.noResults}</div>
          )}
          <div style={{height:48}}/>
        </div>

        {modal==="share"&&<ShareModal col={col} t={t} onClose={()=>setModal(null)}/>}
        {modal==="trade"&&<TradeModal col={col} t={t} onClose={()=>setModal(null)}/>}
        {toast&&<Toast msg={toast} onDone={()=>setToast(null)}/>}
      </div>
    </>
  );
}

function GhostBtn({onClick,children}){
  return(
    <button onClick={onClick} style={{
      padding:"8px 14px",borderRadius:10,border:"1.5px solid #E2E8F0",
      background:"#fff",color:"#475569",fontFamily:"'Outfit',sans-serif",
      fontWeight:600,fontSize:13,cursor:"pointer",transition:"all 0.15s",whiteSpace:"nowrap"
    }}
    onMouseEnter={e=>{e.currentTarget.style.borderColor="#94A3B8";e.currentTarget.style.color="#0F172A";}}
    onMouseLeave={e=>{e.currentTarget.style.borderColor="#E2E8F0";e.currentTarget.style.color="#475569";}}
    >{children}</button>
  );
}
function SolidBtn({onClick,children}){
  return(
    <button onClick={onClick} style={{
      padding:"8px 18px",borderRadius:10,border:"none",
      background:"#0F172A",color:"#fff",fontFamily:"'Outfit',sans-serif",
      fontWeight:700,fontSize:13,cursor:"pointer",transition:"opacity 0.15s",whiteSpace:"nowrap"
    }}
    onMouseEnter={e=>e.currentTarget.style.opacity="0.85"}
    onMouseLeave={e=>e.currentTarget.style.opacity="1"}
    >{children}</button>
  );
}
