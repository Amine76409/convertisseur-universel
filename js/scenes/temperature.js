// Température : un thermomètre, et de la neige, de la pluie, du soleil ou du feu.
SCENES.temperature = (c, { w, h, e, t, dt, memoire, texte, doux }) => {
  const but = Math.max(-60, Math.min(160, e.base));
  memoire.temp = MOINS_ANIMATIONS ? but : (memoire.temp ?? 0) + (but - (memoire.temp ?? 0)) * Math.min(1, dt * 4);
  const temp = memoire.temp;
  const teinte = temp < 0 ? 205 : temp < 40 ? 205 - (temp / 40) * 165 : Math.max(0, 40 - (temp - 40) * 0.6);
  const couleur = `hsl(${teinte} 95% 60%)`;

  // Les particules : flocons, gouttes ou flammes
  const sorte = temp <= 0 ? "❄" : temp < 18 ? "💧" : temp < 45 ? "☀" : "🔥";
  memoire.points = memoire.points || Array.from({ length: 34 }, () => [Math.random(), Math.random(), 0.4 + Math.random()]);
  for (const p of memoire.points) {
    p[1] += (temp > 18 ? -0.16 : temp > 0 ? 0.5 : 0.1) * p[2] * dt;
    p[0] += Math.sin(t * 2 + p[2] * 9) * 0.02 * dt;
    p[1] = (p[1] + 1) % 1;
    c.globalAlpha = 0.25 + 0.5 * p[2] * 0.6;
    if (sorte === "❄" || sorte === "☀") ecrire(c, sorte, p[0] * w, p[1] * h, { couleur, taille: 12 + 12 * p[2] });
    else emoji(c, sorte, p[0] * w, p[1] * h, 12 + 12 * p[2]);
  }
  c.globalAlpha = 1;

  const x = w * 0.36, haut = 26, bas = h - 62;
  const y = (degres) => bas - ((degres + 60) / 220) * (bas - haut);
  c.lineCap = "round";
  c.strokeStyle = doux + "66";
  c.lineWidth = 34;
  c.beginPath();
  c.moveTo(x, haut);
  c.lineTo(x, bas);
  c.stroke();
  c.strokeStyle = couleur;
  c.lineWidth = 18;
  c.shadowColor = couleur;
  c.shadowBlur = 24;
  c.beginPath();
  c.moveTo(x, bas + 10);
  c.lineTo(x, y(temp));
  c.stroke();
  c.fillStyle = couleur;
  c.beginPath();
  c.arc(x, bas + 14, 27 + Math.sin(t * 3), 0, 7);
  c.fill();
  c.shadowBlur = 0;

  for (const [degres, fr, en] of [[-18, "congélateur", "freezer"], [0, "l'eau gèle", "water freezes"], [20, "chambre", "room"],
    [37, "corps humain", "human body"], [58, "désert", "desert"], [100, "l'eau bout", "water boils"]]) {
    ecrire(c, "—  " + formater(degres) + " °C   " + tr(fr, en), x + 26, y(degres), { couleur: texte, taille: 13, sens: "left", large: w - x - 30 });
  }
  ecrire(c, valeurEcrite(e), x - 34, y(temp), { couleur, gras: true, taille: 18, sens: "right", large: x - 40 });
};
