function adminPage(){let h;
h=`<h3>Commandes</h3>${D.orders.filter(o=>o.st!=="revendeur").map(o=>card(o,"admin")).join("")||"<div class=c>Aucune commande à traiter.</div>"}
 <h3>Taxes des boutiques</h3>${D.shops.map(s=>`<div class=c><b>${E(s.name)}</b> ${wa(s.tel)}<br>${active(s)?"À jour":s.lock?"Verrouillée":"Impayée"}<button onclick="shopSet('${s.id}','pay')">500 F reçus (+14 jours)</button><button class=no onclick="shopSet('${s.id}','lock')">${s.lock?"Déverrouiller":"Verrouiller"}</button><button onclick="shopSet('${s.id}','cert')">${s.cert?"Retirer la certification":"Certifier"}</button></div>`).join("")}
 <div class=c>Ouverture<input type=time value=${D.open} onchange="D.open=this.value;save()">Fermeture<input type=time value=${D.close} onchange="D.close=this.value;save()">Image d’accueil<input id=su placeholder="https://..."><button onclick="addSlide($('su').value)">Ajouter l’image</button><button class=no onclick="D.slides=[];save();render()">Retirer les images</button></div>`;
return h}
function addSlide(u){if(!/^https:\/\//.test(u))return toast("Collez un lien d’image en https.");D.slides.push(u);save();render()}
