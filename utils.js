const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const toast=s=>{$("m").insertAdjacentHTML("afterbegin",`<div class=c role=alert><b>${E(s)}</b></div>`);scrollTo(0,0)};
const tel=v=>/^\d{10}$/.test(v);
const wa=n=>`<a href="https://wa.me/225${n}" target="_blank">WhatsApp ${n}</a>`;
const isOpen=()=>{let h=new Date().toISOString().slice(11,16);return D.open<=D.close?h>=D.open&&h<D.close:h>=D.open||h<D.close};
let slide=0;
