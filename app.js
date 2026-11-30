const START_COINS=475,PRICE=0;
const rarities=[["Commun",50,"#a5a5a5"],["Rare",25,"#58a9ed"],["Épique",15,"#bd70ee"],["Légendaire",8,"#e8ad42"],["Mythique",2,"#ee5c71"]];
const roster=[
 ["GTA","Franklin","F",["Commun","Rare","Épique"]],["GTA","Michael","M",["Commun","Rare","Légendaire"]],["Fortnite","Jonesy","J",["Commun","Rare"]],["Fortnite","Midas","M",["Épique","Légendaire","Mythique"]],
 ["Call of Duty","Ghost","G",["Rare","Épique","Légendaire"]],["Minecraft","Steve","S",["Commun","Rare"]],["Minecraft","Enderman","E",["Épique","Légendaire"]],["Dragon Ball","Goku","悟",["Commun","Rare","Épique","Légendaire"]],["Dragon Ball","Beerus","B",["Épique","Légendaire","Mythique"]],
 ["Pokémon","Pikachu","ピ",["Commun","Rare","Épique"]],["Pokémon","Dracaufeu","D",["Épique","Légendaire","Mythique"]],["Brawl Stars","Spike","✦",["Épique","Légendaire"]],["EA FC","Icône du football","★",["Légendaire","Mythique"]]
];
const $=s=>document.querySelector(s);let coins=Number(localStorage.getItem("zubraCoins")??START_COINS),collection=JSON.parse(localStorage.getItem("zubraCollection")||"[]"),pending=[],revealed=new Set(),dailyUsed=localStorage.getItem("zubraDaily")==new Date().toDateString();
function save(){localStorage.setItem("zubraCoins",coins);localStorage.setItem("zubraCollection",JSON.stringify(collection));}
function update(){ $("#coinBalance").textContent=coins.toLocaleString("fr-FR");$("#goldCount").textContent=collection.filter(c=>c.rarity==="Légendaire").length;$("#mythicCount").textContent=collection.filter(c=>c.rarity==="Mythique").length;$("#freeCount").textContent=dailyUsed?"0/10":"1/10";$("#dailyPack").textContent=dailyUsed?"Pack du jour déjà ouvert":"Ouvrir le pack du jour";$("#dailyPack").disabled=dailyUsed;renderCollection();}
function rarity(){let n=Math.random()*100;for(const r of rarities){n-=r[1];if(n<0)return r;}return rarities[0];}
function makeCard(){let r=rarity(),pool=roster.filter(x=>x[3].includes(r[0])),c=pool[Math.floor(Math.random()*pool.length)];return {game:c[0],name:c[1],symbol:c[2],rarity:r[0],color:r[2],id:Date.now()+Math.random()};}
function toast(t){let el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function startPack(){pending=Array.from({length:5},makeCard);revealed.clear();$("#revealGrid").innerHTML=pending.map((c,i)=>`<button class="reveal-card" data-i="${i}">箱</button>`).join("");$("#revealGrid").querySelectorAll("button").forEach(b=>b.onclick=()=>reveal(+b.dataset.i,b));$("#revealHelp").textContent="Révèle les 5 cartes une par une.";$("#collectCards").classList.add("hidden");$("#revealModal").classList.remove("hidden");}
function reveal(i,b){if(revealed.has(i))return;revealed.add(i);let c=pending[i];b.classList.add("revealed");b.style.borderColor=c.color;b.style.setProperty("--rarity",c.color);b.innerHTML=`<div class="symbol">${c.symbol}</div><b>${c.name}</b><small>${c.game} • ${c.rarity}</small>`;$("#revealHelp").textContent=`${revealed.size}/5 cartes révélées`;if(revealed.size===5){$("#revealHelp").textContent="Tes 5 cartes sont révélées !";$("#collectCards").classList.remove("hidden");}}
function collect(){collection.push(...pending);save();$("#revealModal").classList.add("hidden");update();toast("Tes 5 cartes ont rejoint ta collection !");}
function renderCollection(){let el=$("#collectionPreview");if(!collection.length){el.innerHTML='<div class="empty-collection">Ouvre ton premier pack pour remplir ta collection.</div>';return;}el.innerHTML=collection.slice(-3).reverse().map(c=>`<div class="reveal-card revealed" style="border-color:${c.color}"><div class="symbol" style="--rarity:${c.color}">${c.symbol}</div><b>${c.name}</b><small>${c.game} • ${c.rarity}</small></div>`).join("");}
$("#dailyPack").onclick=()=>{if(dailyUsed)return;dailyUsed=true;localStorage.setItem("zubraDaily",new Date().toDateString());startPack();update();};
$("#openMain").onclick=()=>{startPack();};
$("#collectCards").onclick=collect;
$("#closeModal").onclick=()=>{if(revealed.size===5)$("#revealModal").classList.add("hidden");else toast("Révèle les 5 cartes avant de fermer.");};
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{let tab=b.dataset.tab;if(tab==="collection")$("#collection").scrollIntoView({behavior:"smooth"});else toast(tab==="accueil"?"Tu es déjà sur l’accueil.": "Cette rubrique arrive bientôt !");});
$("#viewCollection").onclick=()=>$("#collection").scrollIntoView({behavior:"smooth"});
let secs=333;setInterval(()=>{if(secs>0)secs--;let h=String(Math.floor(secs/3600)).padStart(2,"0"),m=String(Math.floor(secs%3600/60)).padStart(2,"0"),s=String(secs%60).padStart(2,"0");$("#timer").textContent=`${h}:${m}:${s}`;},1000);
update();if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
