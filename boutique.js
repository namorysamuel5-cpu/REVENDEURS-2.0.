const active=s=>!s.lock&&s.until>Date.now();
const mine=()=>D.shops.find(s=>s.owner===D.me);
function create(){const n=$("sn").value.trim();if(!n)return toast("Donnez un nom à la boutique.");D.shops.push({id:Date.now().toString(36),name:n,owner:D.me,tel:D.me,until:0});save();render()}
function shopSet(id,k){const s=D.shops.find(x=>x.id===id);if(k==="pay")s.until=Math.max(Date.now(),s.until)+14*864e5;else s[k]=!s[k];save();render()}
