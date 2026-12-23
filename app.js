function render(){
 const [p,id]=(location.hash.slice(1)||"accueil").split("-");
 $("n").innerHTML=[["accueil","Accueil"],["boutiques","Boutiques"],["compte","Mon compte"],["admin","Admin"]].map(([k,v])=>`<a href="#${k}" class="${k===p?"on":""}">${v}</a>`).join("");
 let h="";
 if(p==="accueil")h=(D.slides.length?`<img id=sl alt="Annonce" src="${E(D.slides[slide%D.slides.length])}">`:"")+order();
 if(p==="boutiques")h=D.shops.filter(active).map(s=>`<div class=c><a href="#b-${s.id}">${E(s.name)}</a> ${s.cert?"✅ Certifiée":""}</div>`).join("")||"<div class=c>Aucune boutique active pour le moment.</div>";
 if(p==="b"){const s=D.shops.find(x=>x.id===id);h=s&&active(s)?`<h2>${E(s.name)} ${s.cert?"✅":""}</h2>`+order(s):"<div class=c>Boutique indisponible.</div>"}
 if(p==="compte"){const s=mine();
  if(!D.me)h=`<div class=c><input id=lt inputmode=numeric placeholder="Numéro de téléphone"><input id=lp type=password placeholder="Mot de passe (6 min.)"><button onclick=login()>Entrer</button></div>`;
  else{h=`<div class=c>${D.me}<button onclick="D.me=null;save();render()">Me déconnecter</button></div>`;
   if(!s)h+=`<div class=c><b>Devenir revendeur</b><br>Loyer : 500 F pour 2 semaines<input id=sn maxlength=30 placeholder="Nom de ma boutique"><button onclick=create()>Créer ma boutique</button></div>`;
   else{const own=D.orders.filter(o=>o.shop===s.id);
    h+=`<div class=c><b>${E(s.name)}</b><br>${active(s)?"Active jusqu’au "+new Date(s.until).toLocaleDateString("fr"):"Inactive : payez 500 F à l’admin"}<br>Gains : <b>${own.filter(o=>o.st==="ok").reduce((a,o)=>a+P[o.f],0)} F</b><br><a href="#b-${s.id}">Mon lien public</a> (appui long pour copier)</div>`+own.map(o=>card(o,"revendeur")).join("")}
   h+="<h3>Mes commandes</h3>"+D.orders.filter(o=>o.by===D.me).map(o=>card(o)).join("")}}
 if(p==="admin")h=adminPage();
 $("m").innerHTML=h;dessine()}
onhashchange=render;render();
setInterval(()=>{slide++;const e=$("sl");if(e&&D.slides.length)e.src=D.slides[slide%D.slides.length]},5000);
