// Un lien qui rouvre exactement la même conversion : index.html#longueur|km|mi|5
ajouterModule({
  demarrer() {
    this.bouton = creer("button", { type: "button", className: "puce" });
    this.bouton.addEventListener("click", () => this.partager());
    document.getElementById("actions").append(this.bouton);
    this.langue();
    this.lire();
    addEventListener("hashchange", () => this.lire());
  },
  langue() {
    this.bouton.textContent = tr("Partager le lien", "Share link");
  },
  lire() {
    let morceaux;
    try {
      morceaux = decodeURIComponent(location.hash.slice(1)).split("|");
    } catch (erreur) {
      return;                                       // un lien abîmé : on l'ignore
    }
    if (morceaux.length !== 4) return;
    const valeur = lireNombre(morceaux[3]);
    if (!Number.isNaN(valeur)) choisir(morceaux[0], morceaux[1], morceaux[2], valeur);
  },
  async partager() {
    if (!etat) return;
    const suite = [etat.categorie.id, etat.de.id, etat.vers.id, etat.valeur].join("|");
    const lien = location.href.split("#")[0] + "#" + encodeURIComponent(suite);
    try {
      await navigator.clipboard.writeText(lien);
      this.bouton.textContent = tr("Lien copié !", "Link copied!");
      setTimeout(() => this.langue(), 1500);
    } catch (erreur) {
      prompt(tr("Copie ce lien :", "Copy this link:"), lien);
    }
  },
});
