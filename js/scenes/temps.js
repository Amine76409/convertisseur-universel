// Temps : un sablier qui se retourne, et ce qui se passe pendant ce temps-là.
SCENES.temps = (c, { w, h, e, t, texte, doux, vif, rose }) => {
  const x = Math.min(w * 0.27, 130), y = h / 2, demi = 62, haut = h / 2 - 34;
  const cycle = (t % 7) / 7;
  const coule = Math.min(1, cycle / 0.86), tourne = cycle > 0.86 ? (cycle - 0.86) / 0.14 : 0;
  c.save();
  c.translate(x, y);
  c.rotate(Math.PI * tourne * tourne * (3 - 2 * tourne));
  const forme = (sens, niveau) => {
    // Un triangle de sable : niveau = part remplie
    const l = demi * niveau;
    c.beginPath();
    c.moveTo(-l, sens * haut * niveau);
    c.lineTo(l, sens * haut * niveau);
    c.lineTo(0, 0);
    c.fill();
  };
  c.fillStyle = vif;
  forme(-1, Math.sqrt(1 - coule));                              // le haut se vide
  const tas = Math.sqrt(1 - coule);
  c.beginPath();                                                // le bas se remplit
  c.moveTo(-demi, haut);
  c.lineTo(-demi * tas, haut * tas);
  c.lineTo(demi * tas, haut * tas);
  c.lineTo(demi, haut);
  c.fill();
  if (coule < 1) c.fillRect(-1.5, 0, 3, haut * Math.max(0.1, tas));
  c.strokeStyle = doux;
  c.lineWidth = 4;
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(-demi, -haut);
  c.lineTo(demi, -haut);
  c.lineTo(-demi, haut);
  c.lineTo(demi, haut);
  c.closePath();
  c.stroke();
  c.restore();

  const s = Math.abs(e.base);
  const faits = [
    ["❤️", s / 0.86, "battements de cœur", "heartbeats"], ["🌬️", s / 4, "respirations", "breaths"], ["⚡", s * 100, "éclairs sur Terre", "lightning strikes on Earth"],
    ["👶", s * 4.2, "naissances dans le monde", "births worldwide"], ["💡", s * 299792.458, "km parcourus par la lumière", "km travelled by light"],
  ];
  const gauche = x + demi + 36;
  ecrire(c, tr("Pendant ce temps...", "Meanwhile..."), gauche, 34, { couleur: doux, sens: "left", taille: 14 });
  faits.forEach(([symbole, nombre, fr, en], k) => {
    const py = 76 + k * ((h - 100) / 5);
    const bat = k === 0 ? 1 + 0.18 * Math.max(0, Math.sin(t * 7.3)) ** 6 : 1;
    emoji(c, symbole, gauche + 12, py, 24 * bat);
    const nb = nombre >= 10 ? Math.round(Number(nombre.toPrecision(4))) : Number(nombre.toPrecision(2));
    ecrire(c, formater(nb), gauche + 36, py - 9, { couleur: k === 0 ? rose : texte, sens: "left", gras: true, taille: 17, large: w - gauche - 44 });
    ecrire(c, "≈ " + tr(fr, en), gauche + 36, py + 11, { couleur: doux, sens: "left", taille: 13, large: w - gauche - 44 });
  });
};
