// Vitesse : une vraie course contre des concurrents connus.
SCENES.vitesse = (c, { w, h, e, t, dt, memoire, texte, doux, vif }) => {
  const valeur = Math.abs(e.base);
  const liste = REPERES.vitesse;
  let i = liste.findIndex((r) => r[0] > valeur);
  if (i < 0) i = liste.length;
  const debut = Math.max(0, Math.min(liste.length - 3, i - 2));
  const coureurs = [...liste.slice(debut, debut + 3).map(([v, s, fr, en]) => ({ v, s, nom: tr(fr, en) })),
    { v: valeur, s: "🚀", nom: tr("Toi", "You"), moi: true }].sort((a, b) => b.v - a.v);
  const max = coureurs[0].v || 1;
  const couloir = (h - 20) / coureurs.length;
  memoire.places = memoire.places || {};
  coureurs.forEach((x, k) => {
    const y = 10 + couloir * (k + 0.5), arrivee = w - 20, depart = 20;
    const cle = x.moi ? "moi" : x.s;
    // Le plus rapide traverse en 2,5 secondes. Les autres gardent la bonne proportion.
    memoire.places[cle] = ((memoire.places[cle] || 0) + (x.v / max) * (dt / 2.5)) % 1.12;
    const p = Math.min(1, memoire.places[cle]);
    const px = depart + p * (arrivee - depart);
    c.strokeStyle = doux + "44";
    c.lineWidth = 1;
    c.setLineDash([10, 10]);
    c.beginPath();
    c.moveTo(0, y + couloir / 2);
    c.lineTo(w, y + couloir / 2);
    c.stroke();
    c.setLineDash([]);
    // La traînée : plus on va vite, plus elle est longue
    const longueur = Math.min(px - depart, (x.v / max) * 170);
    const trace = c.createLinearGradient(px - longueur, 0, px, 0);
    trace.addColorStop(0, "transparent");
    trace.addColorStop(1, x.moi ? vif : doux + "aa");
    c.strokeStyle = trace;
    c.lineWidth = x.moi ? 9 : 5;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(px - longueur, y + 8);
    c.lineTo(px, y + 8);
    c.stroke();
    c.save();
    c.translate(px, y + 6);
    if (x.moi) c.rotate(Math.PI / 4);                          // la fusée est dessinée de travers
    else if (!"✈️🔊💡🛰️".includes(x.s)) c.scale(-1, 1);        // les animaux regardent à gauche
    emoji(c, x.s, 0, 0, 30);
    c.restore();
    const kmh = formater(Number((x.v * 3.6).toPrecision(3)));
    ecrire(c, `${x.nom}   ${kmh} km/h`, 14, y - couloir * 0.3, { couleur: x.moi ? vif : texte, gras: x.moi, sens: "left", taille: 14 });
  });
};
