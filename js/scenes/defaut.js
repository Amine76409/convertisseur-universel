// Les autres catégories : l'énergie passe d'une unité à l'autre.
SCENES.defaut = (c, { w, h, e, t, age, texte, doux, vif, violet, rose }) => {
  const rayon = Math.min(78, w * 0.15), y = h * 0.44, gauche = rayon + 30, droite = w - rayon - 30;
  // Un ruban de particules en double hélice
  for (let k = 0; k < 90; k++) {
    const p = (k / 90 + t * 0.12) % 1;
    const brin = k % 2 ? 1 : -1;
    const x = gauche + p * (droite - gauche);
    const onde = Math.sin(p * 11 - t * 2) * 34 * Math.sin(p * Math.PI) * brin;
    c.globalAlpha = 0.25 + 0.75 * Math.sin(p * Math.PI);
    c.fillStyle = p < 0.5 ? vif : violet;
    c.beginPath();
    c.arc(x, y + onde, 2.5 + 2 * Math.cos(p * 11 - t * 2) * brin, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
  const boules = [[gauche, vif, valeurEcrite(e), nomDe(e.de)], [droite, violet, formater(e.resultat) + " " + e.vers.symbole, nomDe(e.vers)]];
  boules.forEach(([x, couleur, valeur, nom], k) => {
    const r = Math.max(1, rayon * rebond(age * 1.5 - k * 0.25) + Math.sin(t * 2 + k * 2) * 2);
    const fond = c.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
    fond.addColorStop(0, "#ffffff");
    fond.addColorStop(0.25, couleur);
    fond.addColorStop(1, couleur + "99");
    c.shadowColor = couleur;
    c.shadowBlur = 40;
    c.fillStyle = fond;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
    c.shadowBlur = 0;
    ecrire(c, valeur, x, y, { couleur: "#0b1020", gras: true, taille: 17, large: rayon * 1.8 });
    ecrire(c, nom, x, y + rayon + 28, { couleur: texte, taille: 14, large: rayon * 2 + 50 });
  });
  ecrire(c, comparer(e), w / 2, h - 24, { couleur: texte, taille: 15, large: w - 20 });
};
