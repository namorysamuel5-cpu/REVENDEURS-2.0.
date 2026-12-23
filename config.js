// Modifiez ici vos forfaits, gains et numéro de dépôt
const FORFAITS=[{prix:500,gain:200},{prix:1000,gain:400},{prix:2000,gain:600},{prix:4000,gain:1000}];
const P=Object.fromEntries(FORFAITS.map(f=>[f.prix,f.gain]));
const DEPOT="0100967875";
