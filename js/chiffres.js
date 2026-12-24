// Le résultat défile jusqu'à sa valeur, comme un compteur.
ajouterModule({
  valeur: 0,
  conversion(e) {
    cancelAnimationFrame(this.image);
    if (!e) return;
    const depart = this.unite === e.vers && Number.isFinite(this.valeur) ? this.valeur : 0;
    this.unite = e.vers;
    const fin = zoneResultat.textContent;            // le texte exact, posé par script.js
    if (MOINS_ANIMATIONS || depart === e.resultat) {
      this.valeur = e.resultat;
      return;
    }
    const debut = performance.now();
    const avancer = (maintenant) => {
      const p = Math.min(1, (maintenant - debut) / 450);
      const doux = 1 - (1 - p) ** 3;
      this.valeur = depart + (e.resultat - depart) * doux;
      if (p < 1) {
        const chiffres = Number(this.valeur.toPrecision(5));
        zoneResultat.textContent = formater(e.valeur) + " " + e.de.symbole + " = " + formater(chiffres) + " " + e.vers.symbole;
        this.image = requestAnimationFrame(avancer);
      } else {
        this.valeur = e.resultat;
        zoneResultat.textContent = fin;              // toujours finir sur la valeur exacte
      }
    };
    this.image = requestAnimationFrame(avancer);
  },
});
