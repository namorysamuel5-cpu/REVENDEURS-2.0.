function card(o,who){
 const s=D.shops.find(x=>x.id==o.shop),left=Math.ceil((o.id+12e5-Date.now())/6e4),wait=who&&o.st===who;
 const contact=who==="admin"&&s?`Revendeur ${E(s.name)} : ${wa(s.tel)}`:wa(o.cw);
 return`<div class=c><b>Forfait ${o.f} F</b>, Moov ${o.moov}<br>Statut : ${{revendeur:"chez le revendeur",admin:"chez l’admin",ok:"validée",non:"refusée"}[o.st]}${["ok","non"].includes(o.st)?"":left>0?` (${left} min)`:" (délai dépassé)"}
 ${who?`<p>${contact}</p><img src="${o.cap}" alt="Capture du dépôt"><br>`:""}${wait?`<button onclick="act(${o.id},'${who==="admin"?"ok":"admin"}')">Valider</button><button class=no onclick="act(${o.id},'non')">Refuser</button>`:""}</div>`}
function act(id,st){D.orders.find(o=>o.id===id).st=st;save();render()}
