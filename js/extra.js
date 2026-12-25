(() => {
const $=(t,c,h="")=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;return e;};
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d;}catch(e){return d;}};
// card title: [art, colour, game ids]
const CARDS={"Küflü Osuruk 1":["bag","#6d34a8",["kufluosuruk1"]],"Küflü Osuruk 2":["nose","#4f7a14",["kufluosuruk2"]],"Küflü Osuruk 3":["brain","#137565",["kufluosuruk3son1","kufluosuruk3son2"]],"Küflü Osuruk 4":["pill","#a3650f",["kufluosuruk4"]],"Creeped Out 1":["mirror","#8c1f3b",["creepedout1"]],"Creeped Out 2":["door","#6b1230",["creepedout2"]],"Osuruk: KILLER":["police","#2449a0",["killer"]],"Osuruk: LEGEND":["money","#8a6a12",["legend"]]};
const svg=a=>`<svg viewBox="0 0 100 100" aria-hidden="true">${ART[a]}</svg>`;
function decorate(){
 const found=read("sonlar",[]);
 document.querySelectorAll(".game-card").forEach(card=>{
  if(card.dataset.done)return;card.dataset.done=1;
  const name=card.querySelector("h3").textContent,info=CARDS[name];if(!info)return;
  const [art,col,ids]=info;card.style.setProperty("--c",col);
  if(name==="Küflü Osuruk 4")card.hidden=!window.admin;
  const total=ids.reduce((n,id)=>n+Object.values(Games[id].nodes).filter(x=>x.ending&&!x.ending.startsWith("🚩")).length,0);
  const got=found.filter(x=>ids.includes(x.split(":")[0])).length,pct=total?Math.min(100,got/total*100):0;
  card.prepend($("div","art",svg(art)));
  card.append($("div","prog",`<i style="width:${pct}%"></i>`),$("small","",total?`${Math.min(got,total)}/${total} son`:"Sürpriz sonlar"));
  card.onpointermove=e=>{if(e.pointerType==="touch")return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   card.style.transform=`perspective(700px) rotateY(${(x-.5)*-18}deg) rotateX(${(y-.5)*14}deg) translateY(-10px) scale(1.04)`;card.style.setProperty("--gx",x*100+"%");card.style.setProperty("--gy",y*100+"%");};
  card.onpointerleave=()=>card.style.transform="";
 });
}
new MutationObserver(decorate).observe(document.getElementById("game-list"),{childList:true});
const admin=$("button","admin");document.body.append(admin);
window.setAdmin=v=>{window.admin=v;try{sessionStorage.setItem("admin",v?"1":"");}catch(e){}
 admin.textContent=v?"Çıkış yap":"ADMIN LOGIN";admin.classList.toggle("out",v);
 window.renderGameMenu&&window.renderGameMenu();};
admin.onclick=()=>{if(window.admin)return setAdmin(false);
 const d=$("div","lock",`<div class="card"><b>Admin girişi</b><input type="password" inputmode="numeric" maxlength="4" aria-label="Şifre"><p role="alert"></p><button>Giriş yap</button><button>Vazgeç</button></div>`);
 document.body.append(d);const i=d.querySelector("input"),[ok,no]=d.querySelectorAll("button");i.focus();
 ok.onclick=()=>{if(i.value==="2048"){d.remove();setAdmin(true);SFX.win();}else{d.querySelector("p").textContent="Yanlış şifre.";i.value="";SFX.lose();}};
 i.onkeydown=e=>{if(e.key==="Enter")ok.click();};no.onclick=()=>d.remove();};
const modal=(title,body)=>{const d=$("div","lock",`<div class="card wide"><b>${title}</b>${body}<button class="close">Kapat</button></div>`);document.body.append(d);d.querySelector(".close").onclick=()=>d.remove();return d;};
const tools=$("div","tools");document.querySelector(".section-heading").append(tools);
const tool=(t,fn)=>{const b=$("button","game-exit",t);b.onclick=fn;tools.append(b);};
tool("Rastgele hikâye",()=>{const ids=Object.keys(Games).filter(i=>i!=="kufluosuruk4");Navigation.openGame(ids[Math.random()*ids.length|0]);});
tool("Son defteri",()=>{const l=read("sonlar",[]).map(x=>{const [g,n]=x.split(":"),node=Games[g]?.nodes[n];return node?`<li><strong>${node.ending}</strong> ${Games[g].title}</li>`:"";}).join("");modal("Son defteri",l?`<ul>${l}</ul>`:"<p>Henüz bir son bulmadın. Bir hikâye oyna.</p>");});
tool("Osuruk panosu",()=>{const d=modal("Osuruk panosu",`<div class="pads">${["Minik","Klasik","Uzun","Küflü","Trompet","Efsane"].map(n=>`<button class="pad">${n}</button>`).join("")}</div>`);d.querySelectorAll(".pad").forEach((b,i)=>b.onclick=()=>{for(let k=0;k<=i;k+=2)setTimeout(()=>SFX.gas(),k*180);});});
document.addEventListener("DOMContentLoaded",()=>setTimeout(()=>{let v=false;try{v=!!sessionStorage.getItem("admin");}catch(e){}setAdmin(v);decorate();}));
})();
(() => {
const VERSION="v5.0",E=GameEngine;
const el=(t,c,x="")=>{const e=document.createElement(t);e.className=c;e.textContent=x;return e;};
document.body.append(el("span","version",VERSION));
let trail=[];
const go=E.goTo,start=E.start;
E.goTo=function(id){trail.push(this.currentNode);go.call(this,id);};
E.start=function(id){trail=[];start.call(this,id);};
function scenes(){
 const d=el("div","lock"),card=el("div","card wide");card.append(el("b","","Sahne atla"));
 Object.entries(E.currentGame.nodes).forEach(([id,n],i)=>{const b=el("button","game-exit",`${i+1}. ${n.text}${n.ending?" (son)":""}`);b.onclick=()=>{d.remove();E.goTo(id);};card.append(b);});
 const x=el("button","close","Kapat");x.onclick=()=>d.remove();card.append(x);d.append(card);document.body.append(d);
}
function tools(){
 const stage=document.querySelector(".stage");if(!stage||stage.dataset.tools)return;stage.dataset.tools=1;
 const row=el("div","admin-row");
 const add=(t,fn)=>{const b=el("button","game-exit",t);b.onclick=()=>fn(b);row.append(b);};
 if(window.admin){
  add("⏭ Sahne atla",scenes);
  add(window.skipCuts?"Kara ekran: kapalı":"Kara ekran: açık",b=>{window.skipCuts=!window.skipCuts;b.textContent=window.skipCuts?"Kara ekran: kapalı":"Kara ekran: açık";});
  if(trail.length)add("↩ Geri al",()=>{const id=trail.pop();go.call(E,id);});
 }
 const end=stage.querySelector(".game-ending");
 if(end){const text=`${E.currentGame.title} oyununda "${E.currentGame.nodes[E.currentNode].ending}" buldum! 💨 ${location.href}`;
  add("Sonu paylaş",b=>{if(navigator.share)navigator.share({text}).catch(()=>{});else navigator.clipboard?.writeText(text).then(()=>b.textContent="Kopyalandı!",()=>b.textContent="Kopyalanamadı");});}
 stage.querySelector(".bar").after(row);
}
new MutationObserver(tools).observe(document.getElementById("game-content"),{childList:true,subtree:true});
})();
