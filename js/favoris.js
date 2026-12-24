// Les favoris : garde les conversions que tu fais souvent.
ajouterModule({
  demarrer() {
    const lus = relire("favoris", []);
    this.liste = Array.isArray(lus) ? lus.filter((f) => Array.isArray(f) && f.length === 3) : [];
    this.etoile = creer("button", { type: "button", className: "puce" });
    this.etoile.addEventListener("click", () => this.basculer());
    document.getElementById("actions").append(this.etoile);
    this.afficher();
  },
  langue() {
    this.afficher();
  },
  conversion() {
    if (this.etoile) this.afficher();
  },
  cle: (e) => [e.categorie.id, e.de.id, e.vers.id],
  place(e) {
    return this.liste.findIndex((f) => String(f) === String(this.cle(e)));
  },
  basculer() {
    if (!etat) return;
    const i = this.place(etat);
    if (i >= 0) this.liste.splice(i, 1);
    else this.liste = [this.cle(etat), ...this.liste].slice(0, 8);
    garder("favoris", this.liste);
    this.afficher();
  },
  afficher() {
    const deja = etat && this.place(etat) >= 0;
    this.etoile.hidden = !etat;
    this.etoile.setAttribute("aria-pressed", Boolean(deja));
    this.etoile.textContent = deja ? tr("★ Favori", "★ Saved") : tr("☆ Ajouter aux favoris", "☆ Save");
    const puces = this.liste.map(([idCategorie, idDe, idVers]) => {
      const categorie = categories.find((c) => c.id === idCategorie);
      const de = categorie && trouverUnite(categorie, idDe), vers = categorie && trouverUnite(categorie, idVers);
      if (!de || !vers) return "";
      const puce = creer("button", { type: "button", className: "puce", textContent: `★ ${de.symbole} → ${vers.symbole}` });
      puce.addEventListener("click", () => {
        if (!etat) champValeur.value = "1";
        choisir(idCategorie, idDe, idVers);
      });
      return puce;
    });
    document.getElementById("favoris").replaceChildren(...puces);
  },
});
