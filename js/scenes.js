(() => {
const I='stroke="#140f1a" stroke-width="3" stroke-linejoin="round"';
const r=(x,y,w,h,f,q=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${I}/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${I}/>`;
const p=(d,f="none")=>`<path d="${d}" fill="${f}" ${I} stroke-linecap="round"/>`;
const man=f=>c(50,22,15,"#f1c29a")+p("M28 95V55Q50 30 72 55V95Z",f)+c(44,20,2,"#000")+c(56,20,2,"#000");
const ART={
 bed:r(4,30,14,60,"#7a4a2b")+r(14,52,80,28,"#5b6fd6")+r(20,42,26,16,"#fff",8)+p("M18 80v12M90 80v12"),
 door:r(22,6,56,90,"#8a5531")+r(30,16,40,30,"#a46a3f")+c(68,58,4,"#f5c542"),
 gun:p("M12 36h74v18H52l-8 34H24l6-34H12Z","#8b93a1")+p("M50 56q12 16-4 18"),
 mirror:`<ellipse cx="50" cy="46" rx="32" ry="42" fill="#bfe3ee" ${I}/>`+p("M36 26l14-10M34 42l26-20M50 88v10"),
 tv:r(8,22,84,56,"#2d2a36",8)+r(16,30,56,40,"#9fd8ff")+c(82,40,4,"#f66")+p("M30 22L18 4M58 22L74 4M24 78v14M76 78v14"),
 drawer:r(14,30,72,62,"#9a6a42")+p("M14 60h72")+r(38,40,24,8,"#f5c542")+r(38,70,24,8,"#f5c542"),
 toilet:r(56,12,30,40,"#eef2f5")+p("M14 50h66q-2 28-26 30l4 16H32l4-18Q16 70 14 50Z","#fff"),
 bag:p("M24 30l8-16 10 10 10-12 10 12 12-8 4 16 6 62H16Z","#c99a63"),
 plastic:p("M22 40q0-30 14-30v24h28V10q14 0 14 30l6 54H16Z","#d8eef7"),
 oven:r(10,14,80,80,"#b8bec9")+r(20,40,60,42,"#3a2a22")+c(26,26,5,"#333")+c(46,26,5,"#333"),
 micro:r(4,26,92,58,"#dfe3ea")+r(12,34,56,42,"#24303f")+c(82,44,5,"#4c4")+p("M76 62h12"),
 pill:`<g transform="rotate(-35 50 50)">${r(14,34,72,32,"#fff",16)}<path d="M50 34h20a16 16 0 010 32H50Z" fill="#e5484d" ${I}/></g>`,
 gas:p("M24 76Q4 74 12 56Q6 32 34 36Q42 12 64 30Q94 26 86 52Q100 74 72 76Q60 92 46 78Q34 88 24 76Z","#9ccc3c")+p("M34 58q8 8 16 0M58 50q6 6 12 0"),
 fire:p("M50 4Q86 40 76 70Q70 96 50 96Q22 96 22 68Q22 50 36 38Q36 56 46 58Q36 30 50 4Z","#ff7a1a")+p("M50 56q18 20 0 36q-18-16 0-36Z","#ffd23f"),
 nose:p("M46 8q4 40 24 62q4 18-18 14q-10 14-20 0q-20 0-8-22Z","#f1b48c")+p("M76 20q14 6 4 16t6 18"),
 food:`<ellipse cx="50" cy="72" rx="46" ry="18" fill="#fff" ${I}/>`+p("M20 68q6-34 30-30q28-2 30 30Z","#c9822f")+c(42,54,5,"#6a9a3a"),
 house:p("M10 46L50 10l40 36v48H10Z","#e8b25a")+r(40,62,20,32,"#7a4a2b"),
 build:r(16,16,68,78,"#eef2f5")+p("M50 26v24M38 38h24","#e5484d")+r(40,66,20,28,"#6aa9d8"),
 man:man("#3f7fd0"), police:man("#24408e")+r(34,2,32,10,"#24408e"), girl:p("M30 34Q24 2 50 4t20 30Z","#3b2416")+man("#c2457a"),
 ghost:p("M22 94V42Q24 6 50 6t28 36v52l-14-10-14 10-14-10Z","#17121f")+c(40,38,5,"#fff")+c(60,38,5,"#fff"),
 cloud:p("M22 74Q2 70 14 54Q14 34 36 40Q50 14 68 40Q96 38 88 60Q98 76 74 74Z","#fff"),
 brain:p("M50 24Q30 6 18 30Q2 48 20 64Q22 88 50 78Q78 88 80 64Q98 48 82 30Q70 6 50 24V78","#f29bb2"),
 soap:r(20,50,60,30,"#7fd6c2",14)+c(34,34,10,"#fff")+c(58,22,7,"#fff")+c(70,40,5,"#fff"),
 money:r(8,30,84,44,"#6fbf73")+c(50,52,13,"#d7f0c8"),
 foot:p("M36 8h24v52q34 6 30 30H34Z","#d9534f"),
 ice:p("M50 6l36 22v44L50 94 14 72V28Z","#a9e4f7")+p("M14 28l36 22 36-22M50 50v44"),
 zzz:p("M14 56h26L14 88h26M48 32h20L48 56h20M74 8h14L74 24h14"),
 cry:c(50,50,40,"#ffd35a")+p("M34 70q16-14 32 0M30 40h12M58 40h12")+p("M36 46q-10 18 0 20t0-20Z","#5bc0ff"),
 go:p("M8 38h46V16l40 34-40 34V62H8Z","#f5c542")
};
const PICK=[[/UYUMAYA|^UYU/,"zzz"],[/KALK/,"bed"],[/AYNA/,"mirror"],[/TEKLİF/,"girl"],[/SİLAH|KAPIŞ|^AL|^ALMA/,"gun"],[/TV/,"tv"],[/ÇEKMECE/,"drawer"],[/SALON|HASTANE|DOKTOR/,"build"],[/BANYO|TUVALET|KLOZET/,"toilet"],[/MUTFAK|SICAK|CEHENNEM|FIRIN/,"fire"],[/FIRIN/,"oven"],[/KORİDOR|GERİ|ÇIK|SAKLAN/,"door"],[/HAP|TEDAVİ|VİRÜS/,"pill"],[/MİKRO/,"micro"],[/KESE/,"bag"],[/PLASTİK|POŞET/,"plastic"],[/KOKLA|YETTİ/,"nose"],[/YE$|YEME|YEMEĞE/,"food"],[/OSUR|OSSUR|KÜF|HAVAYA|NORMAL|SAL$|DANS/,"gas"],[/^EVET/,"gas"],[/^EV(E |$)|OKUL/,"house"],[/AKIN|FUAT|ANIL|NARUTO|İTAÇHİ|ARKADAŞ|MAFYA/,"man"],[/POLİS|MAHKEME|KARANTİNA/,"police"],[/KIZ|TEKLİF|TELEFON/,"girl"],[/CENNET/,"cloud"],[/BEYİN/,"brain"],[/YIKA|SİL/,"soap"],[/KUMAR|HAYAT|^[1-4]$/,"money"],[/KOŞ|YÜRÜ|İT$|KAÇ|TEK GİT/,"foot"],[/SOĞUK|BUZ|ISIT/,"ice"],[/AĞLA|KORKU|SİNİR/,"cry"],[/ÖL|DUR|İNAT|YAKLAŞ/,"ghost"]];
const LINES={bed:"Yorganı yavaşça kenara ittin…",zzz:"Göz kapakların ağırlaştı…",mirror:"Yansıman senden bir an geç kıpırdadı…",gun:"Soğuk metal avucuna oturdu…",tv:"Ekran cızırdadı. Biri adını fısıldadı…",drawer:"Çekmece gıcırdayarak açıldı…",door:"Kapının kolu buz gibiydi…",toilet:"Fayanslar ayağının altında buz kesti…",fire:"Hava bir anda ısındı…",pill:"Yuttun. Dünya yana yattı…",micro:"Bip… bip… bip…",oven:"Fırının kapağını kapattın…",bag:"Kese kâğıdı hışırdadı…",plastic:"Poşet fazla ses çıkardı…",nose:"Derin bir nefes aldın. Hata mıydı?",food:"Çatalı ağzına götürdün…",gas:"Sessiz sandın. Değildi…",build:"Adımların boşlukta yankılandı…",house:"Tanıdık bir yol, tuhaf bir his…",man:"Göz göze geldiniz…",police:"Uzaktan bir siren sesi…",girl:"Zaman bir anlığına durdu…",cloud:"Her yer bembeyaz oldu…",brain:"Karnın değil, başka bir şeyin guruldadı…",soap:"Köpükler parmaklarının arasında…",money:"Kalbin hızlandı…",foot:"Arkana bakmadın…",ice:"Nefesin buhar oldu…",cry:"Boğazın düğümlendi…",ghost:"Karanlık bir adım yaklaştı…",go:"Devam ettin…"};
const ART_FOR=l=>{const t=l.replace(/^[A-D]\) |🚩\d/g,"").trim();if(t==="FIRIN")return"oven";return(PICK.find(x=>x[0].test(t))||[0,"go"])[1];};
const PLACE=[[/HASTAN|ODADAK|TEDAV|İYİLEŞ|DOKTOR/,"#cfe4e6","#8fb3b8"],[/CENNET/,"#bfe6ff","#ffffff"],[/CEHENNEM|YANGIN|FIRIN/,"#5a0f0a","#b23a16"],[/BANYO|TUVALET|KLOZET|AYNA|KAKA/,"#3f6f7a","#24444d"],[/HAPİS|POLİS|MAHKEME|TÜNEL|POSTER/,"#56565f","#33333a"],[/RESTORAN|KUMAR|YEME|SICAK/,"#7a2f45","#4a1c2a"],[/YOL|KOŞ|ZOMBİ|OKUL/,"#40527a","#2c2c34"],[/OSUR|KÜF|KOK|POŞET|HERKES/,"#59702a","#38461d"],[/./,"#2b2547","#1a1530"]];
const box_=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const floor=f=>box_("M0 420H800V600H0Z",f)+`<path d="M400 420V600M250 420L100 600M550 420L700 600M100 420L-200 600M700 420L1000 600" stroke="#0006" stroke-width="3" fill="none"/>`;
const BACK=[
 [/HASTAN|ODADAK|TEDAV|İYİLEŞ|DOKTOR/,box_("M90 130H270V300H90Z","#dff6ff",.35)+box_("M590 160h40v40h40v40h-40v40h-40v-40h-40v-40h40Z","#e5484d",.8)],
 [/CENNET|CEHENNEM|YANGIN|FIRIN/,box_("M0 420Q60 250 120 380Q180 180 260 390Q330 260 400 400Q480 190 560 390Q640 240 700 380Q760 260 800 400V420Z","#ffb020",.4)],
 [/BANYO|TUVALET|KLOZET|AYNA/,`<path d="${[...Array(9)].map((_,i)=>`M${i*100} 0V420M0 ${i*55}H800`).join("")}" stroke="#fff3" stroke-width="3"/>`],
 [/HAPİS|POLİS|MAHKEME|TÜNEL|POSTER/,box_([...Array(7)].map((_,i)=>`M${120+i*90} 60h16V420h-16Z`).join(""),"#111",.55)],
 [/YOL|KOŞ|ZOMBİ|OKUL/,box_("M0 420V250H90V310H150V180H250V300H330V230H420V330H520V160H610V280H690V220H800V420Z","#0d0b1c",.75)+box_("M640 60a45 45 0 1 0 .1 0Z","#fdf3b0")],
 [/./,box_("M80 100H260V290H80Z","#0b1030")+box_("M200 130a30 30 0 1 0 .1 0Z","#fdf3b0")+`<path d="M170 100V290M80 195H260M80 100H260V290H80Z" stroke="#c9a37a" stroke-width="9" fill="none"/>`+box_("M560 140H700V250H560Z","#c9a37a",.6)+box_("M375 0h50v60l45 60H330l45-60Z","#ffd66b",.55)]
];
let steps=0;
const veil=document.createElement("button");veil.className="veil";veil.hidden=true;document.body.append(veil);
let timer;
function cut(line,done){
 if(window.admin&&window.skipCuts){clearInterval(timer);veil.hidden=true;done();return;}
 clearInterval(timer);veil.hidden=false;veil.className="veil";veil.textContent="";let i=0;
 timer=setInterval(()=>{veil.textContent=line.slice(0,++i);if(i<line.length)return;clearInterval(timer);
  setTimeout(()=>{done();veil.classList.add("out");setTimeout(()=>veil.hidden=true,450);},900);},35);
}
const E=GameEngine;
E.render=function(){
 const node=this.currentGame.nodes[this.currentNode],box=document.getElementById("game-content");
 const [,wall,ground]=PLACE.find(x=>x[0].test(node.text));
 box.innerHTML=`<div class="stage" style="--wall:${wall};--floor:${ground}"><svg class="back" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${BACK.find(x=>x[0].test(node.text))[1]}${floor(ground)}</svg><div class="bar"><button class="quit">Ana menü</button><div class="meter">Koku seviyesi<div><i style="width:${Math.min(100,++steps*14)}%"></i></div></div><button class="hint">İsimleri göster</button></div><p class="say"></p><div class="things"></div></div>`;
 const stage=box.firstChild,things=stage.querySelector(".things");
 stage.querySelector(".say").textContent=node.text;
 stage.querySelector(".quit").onclick=()=>Navigation.showMenu();
 stage.querySelector(".hint").onclick=()=>stage.classList.toggle("named");
 if(node.action==="court"){this.showCourt(stage);return;}
 if(node.ending){things.innerHTML=`<span class="thing"><svg viewBox="0 0 100 100">${ART[/İYİ/.test(node.ending)?"money":/KOKU|OSUR/.test(node.text)?"gas":"ghost"]}</svg></span>`;this.showEnding(stage,node);
  const flag=node.ending.startsWith("🚩")&&this.currentGame===Games.kufluosuruk1&&!["hayir","hava"].includes(this.currentNode);
  if(flag){const b=stage.querySelector(".restart-button"),to=node.ending==="🚩2"?"mikrodalga":"poset",n=b.cloneNode();n.textContent="Kontrol noktasına dön";n.onclick=()=>this.goTo(to);b.replaceWith(n);}
  return;}
 node.choices.forEach(ch=>{
  const name=ch.label.replace(/^[A-D]\) |🚩\d/g,"").trim(),art=ART_FOR(ch.label),b=document.createElement("button");
  b.className="thing"+(/GİZLİ/.test(name)?" secret":"");b.setAttribute("aria-label",name);
  b.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${ART[art]}</svg><span></span>`;b.lastChild.textContent=name;
  b.onclick=()=>cut(LINES[art],()=>this.goTo(ch.next));
  if(!b.classList.contains("secret")){things.append(b);return;}
  setTimeout(()=>{if(!stage.isConnected)return;const use=[...things.children].find(x=>x.getAttribute("aria-label")==="KULLAN");if(!use)return;b.className="thing appear";b.querySelector("span").textContent="YAKLAŞ";b.setAttribute("aria-label","YAKLAŞ");use.replaceWith(b);},10000);
 });
};
const full=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.()?.catch(()=>{});};
window.ART=ART;
function lock(done){
 const d=document.createElement("div");d.className="lock";
 d.innerHTML=`<div class="card"><b>Admin girişi</b><p>Şifreyi gir</p><input type="password" inputmode="numeric" maxlength="4" aria-label="Şifre"><p class="err" role="alert"></p><button class="ok">Kilidi aç</button><button class="no">Vazgeç</button></div>`;
 document.body.append(d);const inp=d.querySelector("input");inp.focus();
 const tryIt=()=>{if(inp.value==="2048"){window.setAdmin(true);d.remove();full();done();}else{d.querySelector(".err").textContent="Yanlış şifre. Koku seni içeri almadı.";inp.value="";inp.focus();}};
 d.querySelector(".ok").onclick=tryIt;inp.onkeydown=e=>{if(e.key==="Enter")tryIt();};
 d.querySelector(".no").onclick=()=>{d.remove();Navigation.showMenu();};
}
const start=E.start;
E.start=function(id){
 const go=()=>(steps=0,cut("Gözlerin kapalı. Hikâye başlıyor…",()=>start.call(this,id)));
 if(id==="kufluosuruk4"&&!window.admin)return lock(go);
 full();go();
};
const root=document.documentElement;
if(root.requestFullscreen&&document.fullscreenEnabled){
 const g=document.createElement("button");g.className="fsgate";g.textContent="TAM EKRAN KULLAN";document.body.append(g);
 g.onclick=()=>root.requestFullscreen().catch(()=>{g.hidden=true;});
 const sync=()=>g.hidden=!!document.fullscreenElement;
 document.addEventListener("fullscreenchange",sync);sync();
}
})();
