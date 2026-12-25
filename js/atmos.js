(() => {
let ac, out, muted=false, amb=[];
const ctx=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.22;out.connect(ac.destination);}if(ac.state==="suspended")ac.resume();return ac;};
// tone(from, to, seconds, wave, volume, delay)
function tone(f,t,d,w="sine",v=.2,at=0){if(muted)return;const a=ctx(),s=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=w;o.frequency.setValueAtTime(f,s);o.frequency.exponentialRampToValueAtTime(t,s+d);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(out);o.start(s);o.stop(s+d);}
// noise(seconds, filter Hz, volume, delay, filter type)
function noise(d,hz,v=.3,at=0,type="lowpass"){if(muted)return;const a=ctx(),s=a.currentTime+at,b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const n=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();n.buffer=b;f.type=type;f.frequency.value=hz;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);n.connect(f).connect(g).connect(out);n.start(s);}
const many=(n,fn)=>{for(let i=0;i<n;i++)fn(i);};
const fart=()=>{const n=8+Math.random()*14|0,base=60+Math.random()*90;many(n,i=>tone(base+Math.random()*60,base*.6,.07,"sawtooth",.25,i*.045));noise(n*.045,400,.15);};
const S={
 gas:fart,
 gun:()=>{noise(.5,1800,.7);tone(140,30,.4,"square",.4);},
 door:()=>{tone(180,420,.6,"sawtooth",.07);noise(.15,300,.6,.65);},
 bed:()=>{noise(.35,900,.2);tone(300,180,.2,"triangle",.15,.2);},
 zzz:()=>many(2,i=>{noise(.7,300,.25,i);tone(90,70,.7,"sine",.15,i);}),
 mirror:()=>many(6,i=>tone(1800+i*370,900,.5,"sine",.07,i*.04)),
 tv:()=>{noise(.9,3000,.25,0,"highpass");tone(60,60,.9,"square",.08);},
 drawer:()=>{noise(.3,700,.35);noise(.1,2000,.3,.32);},
 toilet:()=>{noise(1.4,800,.35);tone(400,80,1.2,"sine",.1,.2);},
 fire:()=>{noise(1.2,500,.3);many(14,()=>noise(.03,3000,.4,Math.random()*1.1,"highpass"));},
 pill:()=>{tone(500,250,.15,"sine",.3);tone(900,100,1,"triangle",.12,.2);},
 micro:()=>many(3,i=>tone(1200,1200,.15,"square",.1,i*.3)),
 oven:()=>{noise(.12,1500,.5);tone(90,90,.8,"sawtooth",.08,.15);},
 bag:()=>many(12,i=>noise(.05,4000,.25,i*.05,"highpass")),
 plastic:()=>many(16,()=>noise(.03,6000,.3,Math.random()*.6,"highpass")),
 nose:()=>{noise(.5,1200,.3,0,"bandpass");noise(.3,1700,.3,.6,"bandpass");},
 food:()=>many(4,i=>noise(.08,900,.5,i*.22)),
 police:()=>many(4,i=>tone(i%2?900:650,i%2?650:900,.35,"square",.08,i*.35)),
 ghost:()=>{tone(70,55,2,"sawtooth",.15);tone(74,57,2,"sawtooth",.15);tone(1400,300,1.4,"sine",.05,.3);},
 cloud:()=>[523,659,784,1046].forEach((f,i)=>tone(f,f,1.4,"sine",.1,i*.12)),
 money:()=>many(5,i=>tone(1300+i*200,1300+i*200,.12,"square",.07,i*.08)),
 foot:()=>many(6,i=>noise(.09,250,.7,i*.18)),
 ice:()=>many(8,()=>tone(2000+Math.random()*2000,1500,.2,"sine",.08,Math.random()*.5)),
 cry:()=>many(3,i=>tone(600,300,.3,"triangle",.15,i*.35)),
 heart:()=>many(3,i=>{tone(70,40,.15,"sine",.6,i*.8);tone(60,35,.15,"sine",.4,i*.8+.22);}),
 win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>tone(f,f,.25,"square",.1,i*.13)),
 lose:()=>[392,370,349,220].forEach((f,i)=>tone(f,f*.95,.45,"sawtooth",.12,i*.32)),
 click:()=>tone(500,900,.08,"triangle",.2)
};
const KIND=[[/OSUR|OSSUR|KÜF|HAVAYA|NORMAL/,"gas"],[/SİLAH|^AL|KAPIŞ/,"gun"],[/AYNA/,"mirror"],[/^TV/,"tv"],[/ÇEKMECE/,"drawer"],[/BANYO|KLOZET|TUVALET|YIKA/,"toilet"],[/^UYU/,"zzz"],[/KALK/,"bed"],[/MİKRO/,"micro"],[/FIRIN/,"oven"],[/KESE/,"bag"],[/PLASTİK|POŞET/,"plastic"],[/KOKLA/,"nose"],[/YEME|^YE$/,"food"],[/POLİS|MAHKEME/,"police"],[/CENNET/,"cloud"],[/CEHENNEM|SICAK/,"fire"],[/SOĞUK|BUZ/,"ice"],[/HAP|VİRÜS|TEDAVİ/,"pill"],[/KOŞ|KAÇ|YÜRÜ/,"foot"],[/KUMAR|^\d$/,"money"],[/AĞLA/,"cry"],[/YAKLAŞ|DUR|İNAT|ÖL/,"ghost"],[/GERİ|SALON|KORİDOR|EV$/,"door"]];
document.addEventListener("click",e=>{const b=e.target.closest("button,a");if(!b)return;const l=b.getAttribute("aria-label");const k=l&&KIND.find(x=>x[0].test(l));S[k?k[1]:"click"]();},true);
document.addEventListener("pointerover",e=>{if(e.target.closest("button.thing,.game-card"))tone(700,1000,.05,"sine",.05);});

// [match, sky, ground, particle, extra scenery, ambient Hz]
const P=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const SC=[
 [/salon|tv\b|cekmece|SALON/i,"#4a2f3f","#3a2418","dust",P("M60 300h300v120H60Z M40 340h40v90H40Z M340 340h40v90h-40Z","#8c3b4a")+P("M520 180h180v110H520Z","#8fd8ff",.6)+P("M500 330h220v90H500Z","#5a3822"),90],
 [/koridor/i,"#1b1730","#2a1a12","dust",P("M0 0L300 170V330L0 500Z","#2d2748")+P("M800 0L500 170V330L800 500Z","#2d2748")+P("M360 190h80v140h-80Z","#000")+P("M90 170l80 45v200l-80 50Z M710 170l-80 45v200l80 50Z","#70472a"),55],
 [/mutfak|yangin|yemek|kuf|mikro|firin|isit/i,"#8a6a3a","#4a3020","steam",P("M0 40h800v100H0Z","#6b4424")+P("M0 300h800v120H0Z","#a9744a")+P("M0 290h800v18H0Z","#e8e0d0")+P("M130 40v100M330 40v100M530 40v100","#000"),120],
 [/restoran|RESTORAN|dondu|sicak/i,"#5a1f34","#2e1410","dust",P("M150 0v90l-40 50h80l-40-50ZM400 0v70l-40 50h80l-40-50ZM650 0v90l-40 50h80l-40-50Z","#ffcf6b",.8)+P("M60 340h220v14H60Zm100 14h20v80h-20ZM520 340h220v14H520Zm100 14h20v80h-20Z","#e9d7b0"),200],
 [/kumar|sans|zengin|kaybet|iflas/i,"#2a0f4a","#0f5c38","spark",[0,1,2].map(i=>P(`M${90+i*240} 90h150v220h-150Z`,"#d42a5a")+P(`M${105+i*240} 140h120v90h-120Z`,"#fff3b0")).join(""),330],
 [/hastan|doktor|travma|tedavi|HASTA/i,"#cfe4e6","#7fa5ab","dust",P("M60 250h260v60H60Zm0 60h16v110H60Zm244 0h16v110h-16Z","#fff")+P("M600 80h40v40h40v40h-40v40h-40v-40h-40v-40h40Z","#e5484d"),440],
 [/okul/i,"#c9b27a","#6d4a2c","dust",P("M140 70h520v220H140Z","#1f4a36")+P("M80 350h140v20H80Zm250 0h140v20H330Zm250 0h140v20H580Z","#7a4a2b"),150],
 [/cennet/i,"#8fd0ff","#fff","spark",P("M350 420V160q50-70 100 0v260h-20V175q-30-40-60 0v245Z","#ffd23f"),520],
 [/cehennem/i,"#3a0505","#801a08","ember",P("M0 420L120 180L220 420L400 120L560 420L690 200L800 420Z","#c2350f"),45],
 [/banyo|tuvalet|klozet|ayna|kiyafet|sil|elini/i,"#3f7f8a","#24505a","drop",`<path d="${[...Array(9)].map((_,i)=>`M${i*100} 0V420M0 ${i*55}H800`).join("")}" stroke="#fff3" stroke-width="3"/>`+P("M500 300h240q0 110-60 110H560q-60 0-60-110Z","#eef6f8"),900],
 [/hapis|polis|mahkeme|kacis|poster/i,"#4a4a55","#2b2b30","dust",P([...Array(8)].map((_,i)=>`M${60+i*100} 0h18v420h-18Z`).join(""),"#111",.7),70],
 [/yol|kos|zombi|suikast|kadin|disari/i,"#26386a","#22222a","rain",P("M0 420V230h90v80h90V150h110v150h90v-90h120v100h90V170h120v140h90V220h0v200Z","#0b0a18")+P("M660 40a45 45 0 1 0 .1 0Z","#fdf3b0"),600],
 [/osur|poset|kese|hava|kokla|HERKES/i,"#566f22","#2f3b14","gas",P("M100 130q-60 70 20 90q90 50 130-30q10-90-80-60q-30-50-70 0ZM560 110q-60 70 20 90q90 50 130-30q10-90-80-60q-30-50-70 0Z","#b8e02a",.35),100],
 [/./,"#2b2350","#1a1230","dust",P("M80 90h190v200H80Z","#0b1030")+P("M200 120a28 28 0 1 0 .1 0Z","#fdf3b0")+P("M170 90h8v200h-8ZM80 185h190v8H80Z","#c9a37a")+P("M500 270h240v90H500Zm0-60h20v200h-20Z","#5560b8")+P("M520 250h70v30h-70Z","#fff"),60]
];
function ambient(hz){amb.forEach(n=>n.stop());amb=[];if(muted||!hz)return;const a=ctx();[hz,hz*1.01].forEach(f=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.025;o.connect(g).connect(out);o.start();amb.push(o);});}
window.SFX=S;
const E=GameEngine,render=E.render;
E.render=function(){
 render.call(this);
 const stage=document.querySelector(".stage"),node=this.currentGame.nodes[this.currentNode];if(!stage)return;
 const key=this.currentNode+" "+node.text;
 let s=SC.find(x=>x[0].test(key))||SC[SC.length-1];
 const horror=this.currentGame.title.startsWith("Creeped");
 stage.style.background=s[1];
 stage.querySelector(".back").innerHTML=s[4]+P("M0 420h800v180H0Z",s[2])+`<path d="M400 420v180M250 420L100 600M550 420L700 600M100 420L-200 600M700 420L1000 600" stroke="#0005" stroke-width="3"/>`;
 const fx=document.createElement("div");fx.className="fx "+s[3];
 for(let i=0;i<28;i++){const p=document.createElement("i");p.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:-${Math.random()*6}s`;fx.append(p);}
 stage.append(fx);
 if(horror){stage.classList.add("dark");stage.onpointermove=stage.onpointerdown=e=>{stage.style.setProperty("--x",e.clientX+"px");stage.style.setProperty("--y",e.clientY+"px");};S.heart();}
 ambient(s[5]);
 const say=stage.querySelector(".say");
 if(node.ending){
  const plain=t=>t.replace(/[^A-ZÇĞİÖŞÜ0-9]/g,"");
  if(plain(say.textContent)===plain(node.ending))say.hidden=true;
  const good=/İYİ|AĞIZSIZ/.test(node.ending);(good?S.win:S.lose)();if(!good)stage.classList.add("shake");
  if(!node.ending.startsWith("🚩")){let got=[];try{got=JSON.parse(localStorage.getItem("sonlar"))||[];}catch(e){}
   const id=Navigation.getCurrentGameId()+":"+this.currentNode;if(!got.includes(id))got.push(id);try{localStorage.setItem("sonlar",JSON.stringify(got));}catch(e){}
   const n=document.createElement("p");n.textContent=`📖 Son defteri: ${got.length} farklı son buldun`;stage.querySelector(".game-ending").prepend(n);}
 }
};
const menu=Navigation.showMenu;Navigation.showMenu=function(){ambient(0);menu.call(this);};
new MutationObserver(()=>{const v=document.querySelector(".veil");if(v&&!v.hidden&&v.textContent.length%3===1)tone(1500,1200,.02,"square",.03);}).observe(document.querySelector(".veil"),{childList:true,characterData:true,subtree:true});
const m=document.createElement("button");m.className="mute";m.textContent="🔊";m.setAttribute("aria-label","Sesi aç veya kapat");m.onclick=()=>{muted=!muted;m.textContent=muted?"🔇":"🔊";if(muted)ambient(0);};document.body.append(m);
document.querySelectorAll('a[href="privacy.html"],a[href="terms.html"]').forEach(a=>a.onclick=e=>{e.preventDefault();const d=document.createElement("div");d.className="sheet";d.innerHTML=`<button class="game-exit">Kapat</button><iframe src="${a.getAttribute("href")}" title="${a.textContent}"></iframe>`;d.firstChild.onclick=()=>d.remove();document.body.append(d);});
})();
