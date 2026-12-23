let D={shops:[],orders:[],me:null,slides:[],open:"00:00",close:"23:59"};
try{D=Object.assign(D,JSON.parse(localStorage.r2||"{}"))}catch(e){}
const save=()=>{try{localStorage.r2=JSON.stringify(D)}catch(e){toast("Mémoire pleine")}};
