// Montre le calcul, étape par étape : pratique pour comprendre et pour réviser.
function expliquer(e) {
  const n = (v) => formater(v);
  const { valeur, de, vers, categorie, resultat } = e;
  if (de === vers) return tr("C'est la même unité.", "Same unit.");
  if (categorie.type === "temperature") {
    const versC = { F: `(${n(valeur)} − 32) × 5 ÷ 9`, K: `${n(valeur)} − 273,15` }[de.id];
    const c = convertirValeur(valeur, de, { id: "C" }, categorie);
    const depuisC = { F: `${n(c)} × 9 ÷ 5 + 32`, K: `${n(c)} + 273,15` }[vers.id];
    return [versC && `${versC} = ${n(c)} °C`, depuisC && `${depuisC} = ${n(resultat)} ${vers.symbole}`].filter(Boolean).join("   →   ");
  }
  if (categorie.type === "inverse") {
    return tr("Consommer moins, c'est faire plus de km : le calcul est une division.", "Using less fuel means going further: this one is a division.");
  }
  const rapport = de.facteur / vers.facteur;
  return rapport >= 1
    ? `1 ${de.symbole} = ${n(rapport)} ${vers.symbole}   →   ${n(valeur)} × ${n(rapport)}`
    : `1 ${vers.symbole} = ${n(1 / rapport)} ${de.symbole}   →   ${n(valeur)} ÷ ${n(1 / rapport)}`;
}

ajouterModule({
  conversion(e) {
    document.getElementById("explication").textContent = e ? expliquer(e) : "";
  },
});
