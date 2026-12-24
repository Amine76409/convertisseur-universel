// La phrase magique : on écrit "180 cm en pieds" et tout se règle tout seul.
ajouterModule({
  demarrer() {
    this.champ = document.getElementById("phrase");
    this.aide = document.getElementById("phrase-aide");
    this.champ.addEventListener("input", () => this.lire());
    this.champ.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && this.lire()) ajouterHistorique();
    });
    this.langue();
  },

  langue() {
    document.getElementById("label-phrase").textContent = tr("Écris ta question", "Type your question");
    this.champ.placeholder = tr("180 cm en pieds", "5 miles in km");
    this.aide.textContent = "";
  },

  // Renvoie true si la phrase est comprise
  lire() {
    const texte = this.champ.value.trim();
    if (!texte) {
      this.aide.textContent = "";
      return false;
    }
    const compris = comprendrePhrase(texte, categories);
    if (!compris) {
      this.aide.textContent = /\d/.test(texte) ? tr("Unité inconnue pour l'instant...", "Unknown unit so far...") : "";
      return false;
    }
    const { categorie, de, valeur } = compris;
    const vers = compris.vers || categorie.unites.find((u) => u !== de);
    choisir(categorie.id, de.id, vers.id, valeur);
    this.aide.textContent = "✓ " + nomDe(categorie) + " : " + nomDe(de) + " → " + nomDe(vers);
    return true;
  },
});
