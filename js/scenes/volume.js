// Volume : un récipient connu qui se remplit, avec des vagues.
const RECIPIENTS = [[0.005, "Cuillère à café", "Teaspoon"], [0.25, "Verre", "Glass"], [1.5, "Bouteille", "Bottle"], [10, "Seau", "Bucket"], [150, "Baignoire", "Bathtub"],
  [30000, "Camion-citerne", "Tanker truck"], [2.5e6, "Piscine olympique", "Olympic pool"], [1.7e9, "Stade de France", "Stade de France"], [8.9e13, "Lac Léman", "Lake Geneva"]];

SCENES.volume = (c, { w, h, e, t, age, texte, doux, vif }) => {
  const valeur = Math.abs(e.base);
  const [taille, fr, en] = RECIPIENTS.find((r) => r[0] >= valeur * 0.999) || RECIPIENTS[RECIPIENTS.length - 1];
  const plein = Math.min(1, valeur / taille);
  const large = Math.min(w * 0.62, 330), x = (w - large) / 2, haut = 24, bas = h - 58, coin = 26;
  const niveau = bas - (bas - haut) * plein * Math.min(1, 1 - (1 - Math.min(1, age / 1.6)) ** 3);

  c.save();
  c.beginPath();
  c.roundRect(x, haut, large, bas - haut, [4, 4, coin, coin]);
  c.clip();
  for (const [force, vitesse, transparence] of [[7, 1.6, 0.35], [5, -2.2, 0.8]]) {
    c.fillStyle = vif;
    c.globalAlpha = transparence;
    c.beginPath();
    c.moveTo(x, bas);
    for (let k = 0; k <= large; k += 6) c.lineTo(x + k, niveau + Math.sin(k * 0.03 + t * vitesse) * force * Math.min(1, plein * 8));
    c.lineTo(x + large, bas);
    c.fill();
  }
  // Des bulles
  c.fillStyle = "#fff";
  c.globalAlpha = 0.4;
  for (let k = 0; k < 14; k++) {
    const monte = (t * (0.15 + (k % 5) * 0.05) + k * 0.37) % 1;
    const y = bas - monte * (bas - haut);
    if (y > niveau + 8) {
      c.beginPath();
      c.arc(x + ((k * 73) % 97) / 97 * large, y, 2 + (k % 3) * 1.5, 0, 7);
      c.fill();
    }
  }
  c.restore();

  c.strokeStyle = doux;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(x, haut);
  c.lineTo(x, bas - coin);
  c.arcTo(x, bas, x + coin, bas, coin);
  c.lineTo(x + large - coin, bas);
  c.arcTo(x + large, bas, x + large, bas - coin, coin);
  c.lineTo(x + large, haut);
  c.stroke();
  const pourcent = formater(Number((valeur / taille * 100).toPrecision(3)));
  ecrire(c, pourcent + " %", w / 2, (haut + bas) / 2, { couleur: texte, gras: true, taille: 38 });
  ecrire(c, `${tr(fr, en)} (${formater(taille)} L)`, w / 2, h - 24, { couleur: texte, taille: 15 });
};
