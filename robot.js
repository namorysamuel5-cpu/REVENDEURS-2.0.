let R;
const liste=()=>"Bonjour 👋 Tapez le numéro du forfait :\n"+FORFAITS.map((f,i)=>`${i+1}. Forfait ${f.prix} F`).join("\n");
function order(shop){
 if(!isOpen())return`<div class=c>Fermé. Ouverture de ${D.open} à ${D.close}.</div>`;
 const id=shop?shop.id:"";
 if(!R||R.shop!==id)R={shop:id,step:0,msgs:[[0,liste()]]};
 return`<div class=c><b>🤖 Robot commercial</b> <small id=et></small><div id=chat></div><div id=saisie></div></div>`}
function dessine(){
 if(!$("chat"))return;
 $("et").textContent=`Étape ${R.step+1} sur 5`;
 $("chat").innerHTML=R.msgs.map(([moi,t])=>`<p class="bulle ${moi?"moi":""}">${E(t)}</p>`).join("");
 $("saisie").innerHTML=R.step===3?`<input type=file accept="image/*" onchange="capture(this.files[0])" aria-label="Capture du paiement">`:
 `<input id=rep inputmode=numeric placeholder="Votre réponse" onkeydown="if(event.key==='Enter')repondre()"><button onclick=repondre()>Envoyer</button>`;
 $("chat").scrollTop=1e6}
const dit=(t,moi=0)=>R.msgs.push([moi,t]);
function repondre(){
 const v=$("rep").value.replace(/\s/g,"");if(!v)return;dit(v,1);
 if(R.step===0){const f=FORFAITS[v-1];if(f){R.f=f.prix;R.step=1;dit(`Forfait ${f.prix} F choisi. Quel numéro Moov faut-il recharger ? (10 chiffres)`)}else dit(liste())}
 else if(R.step===1){if(tel(v)){R.moov=v;R.step=2;dit("Quel est votre numéro WhatsApp ? (10 chiffres)")}else dit("Il faut 10 chiffres. Réessayez.")}
 else if(R.step===2){if(tel(v)){R.cw=v;R.step=3;const s=D.shops.find(x=>x.id===R.shop);dit(`Faites le dépôt de ${R.f} F au ${s?s.tel:DEPOT}, puis envoyez la capture d’écran.`)}else dit("Il faut 10 chiffres. Réessayez.")}
 else if(R.step===4){if(v==="1")return enregistre();if(v==="2"){R=null;return render()}dit("Tapez 1 pour confirmer ou 2 pour recommencer.")}
 dessine()}
function capture(file){
 if(!file)return;const i=new Image();i.onerror=()=>{dit("Image illisible. Envoyez-en une autre.");dessine()};
 i.onload=()=>{const k=Math.min(1,500/i.width),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);
 R.cap=c.toDataURL("image/jpeg",.6);R.step=4;dit("Capture envoyée",1);dit(`Vérifiez :\nForfait : ${R.f} F\nMoov : ${R.moov}\nWhatsApp : ${R.cw}\n1. Confirmer\n2. Recommencer`);dessine()};
 i.src=URL.createObjectURL(file)}
function enregistre(){
 if(!isOpen())return render();
 D.orders.unshift({id:Date.now(),f:R.f,moov:R.moov,cw:R.cw,cap:R.cap,shop:R.shop,by:D.me,st:R.shop?"revendeur":"admin"});
 save();R=null;render();toast("Commande enregistrée. Patientez jusqu’à 20 minutes.")}
