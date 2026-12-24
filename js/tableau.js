// Le même résultat dans toutes les unités d'un coup. Un clic choisit l'unité d'arrivée.
ajouterModule({
  langue() {
    document.getElementById("titre-tableau").textContent = tr("Dans toutes les unités", "In every unit");
  },
  demarrer() {
    this.langue();
  },
  conversion(e) {
    const zone = document.getElementById("tableau");
    document.getElementById("carte-tableau").hidden = !e;
    if (!e) return;
    const cases = e.categorie.unites.filter((u) => u !== e.de).map((unite) => {
      const valeur = convertirValeur(e.valeur, e.de, unite, e.categorie);
      const bouton = creer("button", { type: "button", className: "case" },
        creer("strong", { textContent: formater(valeur) + " " + unite.symbole }),
        creer("span", { textContent: nomDe(unite) }));
      bouton.setAttribute("aria-pressed", unite === e.vers);
      bouton.addEventListener("click", () => {
        listeVers.value = unite.id;
        convertir();
        ajouterHistorique();
      });
      return bouton;
    });
    zone.replaceChildren(...cases);
  },
});
