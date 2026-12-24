// Masse : une vraie balance qui penche, puis qui s'équilibre.
SCENES.masse = (c, { w, h, e, t, age, memoire, texte, doux, vif, violet }) => {
  const [taille, symbole, fr, en] = meilleurRepere("masse", e.base);
  const fois = Math.abs(e.base) / taille;
  const nombre = Math.min(12, Math.max(1, Math.round(fois)));
  const x = w / 2, haut = 70, bras = Math.min(w * 0.33, 210);
  // Les objets tombent un par un à droite : la balance penche de moins en moins
  const poses = Math.min(nombre, Math.floor(Math.max(0, age - 0.4) / (1.6 / nombre)));
  const but = 0.32 * (1 - poses / nombre);
  memoire.angle = memoire.angle ?? 0;
  memoire.vitesse = ((memoire.vitesse || 0) + (but - memoire.angle) * 0.02) * 0.93;     // un ressort
  memoire.angle += memoire.vitesse;
  const a = MOINS_ANIMATIONS ? 0 : memoire.angle;

  c.strokeStyle = doux;
  c.lineWidth = 6;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(x, haut);
  c.lineTo(x, h - 50);
  c.moveTo(x - 60, h - 48);
  c.lineTo(x + 60, h - 48);
  c.stroke();
  c.strokeStyle = violet;
  c.beginPath();
  c.moveTo(x - Math.cos(a) * bras, haut + Math.sin(a) * bras);
  c.lineTo(x + Math.cos(a) * bras, haut - Math.sin(a) * bras);
  c.stroke();

  for (const cote of [-1, 1]) {
    const px = x + cote * Math.cos(a) * bras, py = haut - cote * Math.sin(a) * bras, bas = py + 120;
    c.lineWidth = 1.5;
    c.strokeStyle = doux;
    c.beginPath();
    c.moveTo(px - 56, bas);
    c.lineTo(px, py);
    c.lineTo(px + 56, bas);
    c.stroke();
    c.fillStyle = violet;
    c.beginPath();
    c.ellipse(px, bas, 64, 10, 0, 0, Math.PI);
    c.fill();
    if (cote < 0) {
      c.fillStyle = vif;
      c.beginPath();
      c.roundRect(px - 36, bas - 52, 72, 52, 8);
      c.fill();
      ecrire(c, valeurEcrite(e), px, bas - 26, { couleur: "#0b1020", gras: true, taille: 15, large: 66 });
    } else {
      const gros = nombre > 6 ? 24 : nombre > 2 ? 32 : 46;
      const ligne = nombre > 6 ? 4 : 3;
      for (let k = 0; k < poses; k++) {
        const rang = Math.floor(k / ligne), dansLigne = Math.min(ligne, nombre - rang * ligne);
        emoji(c, symbole, px + ((k % ligne) - (dansLigne - 1) / 2) * gros * 0.95, bas - gros * 0.5 - rang * gros * 0.85, gros);
      }
    }
  }
  ecrire(c, `${formater(Number(fois.toPrecision(3)))} × ${tr(fr, en)}`, x, h - 18, { couleur: texte, taille: 15, large: w - 20 });
};
