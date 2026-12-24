// Le voyage : un seul zoom, du proton jusqu'à l'univers entier.
// Chaque chose = [taille en mètres, emoji, nom, name, une info, a fact]
const CHOSES = [
  [1.7e-15, "⚛️", "Proton", "Proton", "Ses 3 quarks représentent 1 % de sa masse.", "Its 3 quarks make up 1% of its mass."],
  [1.06e-10, "🔵", "Atome d'hydrogène", "Hydrogen atom", "Presque entièrement du vide.", "Almost entirely empty."],
  [2.5e-9, "🧬", "Largeur de l'ADN", "Width of DNA", "Une cellule en contient 2 mètres.", "One cell holds 2 metres of it."],
  [1e-7, "🦠", "Virus", "Virus", "Trop petit pour un microscope normal.", "Too small for an ordinary microscope."],
  [8e-6, "🩸", "Globule rouge", "Red blood cell", "Tu en fabriques 2 millions par seconde.", "You make 2 million every second."],
  [8e-5, "💇", "Épaisseur d'un cheveu", "Width of a hair", "La limite de ce que voit l'œil.", "The limit of what the eye can see."],
  [5e-3, "🐜", "Fourmi", "Ant", "Elle porte plusieurs fois son poids.", "It carries many times its own weight."],
  [0.0233, "🪙", "Pièce de 1 €", "1 € coin", "23,25 mm de large.", "23.25 mm wide."],
  [0.46, "🐈", "Chat", "Cat", "Il dort plus de 12 heures par jour.", "It sleeps over 12 hours a day."],
  [1.75, "🧍", "Toi", "You", "Le milieu du voyage, ou presque.", "The middle of the journey, almost."],
  [5.5, "🦒", "Girafe", "Giraffe", "7 os dans le cou, comme toi.", "7 neck bones, just like you."],
  [30, "🐋", "Baleine bleue", "Blue whale", "Le plus gros animal de tous les temps.", "The largest animal ever."],
  [330, "🗼", "Tour Eiffel", "Eiffel Tower", "Elle grandit de quelques centimètres l'été.", "It grows a few centimetres in summer."],
  [8849, "🏔️", "Everest", "Mount Everest", "Il monte encore de quelques mm par an.", "Still rising a few mm a year."],
  [1e6, "🗺️", "France", "France", "Environ 1 000 km du nord au sud.", "About 1,000 km from north to south."],
  [3.474e6, "🌕", "Lune", "Moon", "Elle s'éloigne de 3,8 cm par an.", "It drifts away 3.8 cm a year."],
  [1.2742e7, "🌍", "Terre", "Earth", "Tous les humains de l'histoire y ont vécu.", "Every human in history lived here."],
  [1.4e8, "🪐", "Jupiter", "Jupiter", "Plus de 1 000 Terres tiendraient dedans.", "Over 1,000 Earths would fit inside."],
  [1.39e9, "☀️", "Soleil", "Sun", "99,8 % de la masse du système solaire.", "99.8% of the solar system's mass."],
  [2.99e11, "🌞", "Orbite de la Terre", "Earth's orbit", "Parcourue à 107 000 km/h.", "Travelled at 107,000 km/h."],
  [9e12, "🛸", "Orbite de Neptune", "Neptune's orbit", "Neptune met 165 ans pour en faire le tour.", "Neptune takes 165 years to go round."],
  [8e16, "🌟", "Jusqu'à l'étoile voisine", "To the next star", "Proxima est à 4,2 années-lumière.", "Proxima is 4.2 light-years away."],
  [9.5e20, "🌌", "Voie lactée", "Milky Way", "Au moins 100 milliards d'étoiles.", "At least 100 billion stars."],
  [4.8e22, "🌀", "Jusqu'à Andromède", "To Andromeda", "Sa lumière a 2,5 millions d'années.", "Its light is 2.5 million years old."],
  [8.8e26, "🎆", "Univers observable", "Observable universe", "La fin du voyage... pour l'instant.", "The end of the journey... for now."],
];

const voyage = {
  demarrer() {
    this.bouton = creer("button", { type: "button", id: "btn-voyage" });
    document.getElementById("carte-phrase").after(this.bouton);
    this.bouton.addEventListener("click", () => this.ouvrir());

    this.boite = creer("dialog", { id: "voyage" });
    this.toile = creer("canvas");
    this.echelle = creer("strong", { id: "voyage-echelle" });
    this.info = creer("p", { id: "voyage-info" });
    this.curseur = creer("input", { type: "range", min: -15.2, max: 27, step: 0.01 });
    this.auto = creer("button", { type: "button", className: "puce" });
    this.fermer = creer("button", { type: "button", className: "puce" });
    this.boite.append(this.toile, creer("div", { id: "voyage-haut" }, this.echelle, this.info),
      creer("div", { id: "voyage-bas" }, this.auto, this.curseur, this.fermer));
    document.body.append(this.boite);

    this.c = this.toile.getContext("2d");
    this.images = new Map();
    this.etoiles = Array.from({ length: 220 }, () => [Math.random() * 6.283, Math.random(), Math.random()]);
    this.fermer.addEventListener("click", () => this.boite.close());
    this.boite.addEventListener("close", () => cancelAnimationFrame(this.image));
    this.auto.addEventListener("click", () => this.piloter(!this.pilote));
    this.curseur.addEventListener("input", () => { this.piloter(false); this.but = Number(this.curseur.value); });
    this.boite.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.piloter(false);
      this.but = this.borner(this.but + e.deltaY * 0.0022);
    }, { passive: false });
    this.boite.addEventListener("keydown", (e) => {
      const pas = { ArrowUp: 0.5, ArrowDown: -0.5, PageUp: 3, PageDown: -3 }[e.key];
      if (!pas || e.target === this.curseur) return;
      this.piloter(false);
      this.but = this.borner(this.but + pas);
    });
    // Au téléphone : glisser le doigt vers le haut ou le bas
    this.toile.addEventListener("pointerdown", (e) => { this.doigt = e.clientY; this.toile.setPointerCapture(e.pointerId); });
    this.toile.addEventListener("pointermove", (e) => {
      if (this.doigt === undefined || !e.buttons) return;
      this.piloter(false);
      this.but = this.borner(this.but + (e.clientY - this.doigt) * 0.012);
      this.doigt = e.clientY;
    });
    this.langue();
  },

  langue() {
    this.bouton.replaceChildren(creer("span", { textContent: tr("Voyage à travers les échelles", "Journey through the scales") }),
      creer("small", { textContent: tr("du proton à l'univers, en un seul zoom", "from the proton to the universe, in a single zoom") }));
    this.fermer.textContent = tr("Fermer", "Close");
    this.curseur.setAttribute("aria-label", tr("Échelle", "Scale"));
    this.piloter(this.pilote);
  },

  borner: (n) => Math.min(27, Math.max(-15.2, n)),

  piloter(oui) {
    this.pilote = Boolean(oui);
    this.auto.textContent = this.pilote ? "⏸ Pause" : tr("▶ Voyage automatique", "▶ Autopilot");
  },

  ouvrir() {
    // Avec une longueur dans le convertisseur, on commence à cette taille
    this.moi = etat && etat.categorie.id === "longueur" && etat.base > 0 ? etat.base : null;
    this.zoom = this.moi ? this.borner(Math.log10(this.moi) + 1.5) : 1.2;
    this.but = this.moi ? this.borner(Math.log10(this.moi) + 0.35) : 0.55;
    this.piloter(false);
    this.boite.showModal();
    this.avant = performance.now();
    this.dessiner(this.avant);
  },

  // Un emoji géant coûte cher : on le dessine une fois, puis on l'agrandit
  dessin(symbole) {
    if (!this.images.has(symbole)) {
      const toile = document.createElement("canvas");
      toile.width = toile.height = 512;
      emoji(toile.getContext("2d"), symbole, 256, 275, 400);
      this.images.set(symbole, toile);
    }
    return this.images.get(symbole);
  },

  dessiner(maintenant) {
    const dt = Math.min(0.05, (maintenant - this.avant) / 1000);
    this.avant = maintenant;
    const dpr = Math.min(2, devicePixelRatio || 1), w = innerWidth, h = innerHeight, c = this.c;
    if (this.toile.width !== Math.round(w * dpr) || this.toile.height !== Math.round(h * dpr)) {
      this.toile.width = Math.round(w * dpr);
      this.toile.height = Math.round(h * dpr);
    }
    if (this.pilote) {
      this.but += dt * 1.1;
      if (this.but >= 27) { this.but = 27; this.piloter(false); }
    }
    const zoomAvant = this.zoom;
    this.zoom += (this.but - this.zoom) * (MOINS_ANIMATIONS ? 1 : Math.min(1, dt * 5));
    if (document.activeElement !== this.curseur) this.curseur.value = this.zoom;
    const vitesse = (this.zoom - zoomAvant) / Math.max(dt, 0.001);

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.fond(c, w, h, vitesse);

    // this.zoom = le nombre de zéros de la largeur visible
    const metre = (Math.min(w, h) * 0.8) / 10 ** this.zoom;       // pixels pour un mètre
    const cx = w / 2, cy = h * 0.5;
    let proche = null;
    for (let i = CHOSES.length - 1; i >= 0; i--) {
      const [taille, symbole, fr, en, infoFr, infoEn] = CHOSES[i];
      const d = taille * metre;
      if (d < 3 || d > Math.max(w, h) * 9) continue;
      // Chaque chose est posée à côté du centre : on passe entre elles en zoomant
      const cote = i % 2 ? 1 : -1;
      const x = cx + cote * d * 0.62, y = cy + d * 0.12 * (i % 3 - 1);
      const visible = Math.min(1, d / 26) * Math.max(0, Math.min(1, 2.4 - d / (Math.max(w, h) * 0.9)));
      if (visible <= 0) continue;
      c.globalAlpha = visible;
      const halo = c.createRadialGradient(x, y, d * 0.2, x, y, d * 0.62);
      halo.addColorStop(0, "rgba(124, 92, 255, 0.30)");
      halo.addColorStop(1, "rgba(33, 212, 197, 0)");
      c.fillStyle = halo;
      c.fillRect(x - d * 0.62, y - d * 0.62, d * 1.24, d * 1.24);
      const cadre = d * 1.12;
      c.drawImage(this.dessin(symbole), x - cadre / 2, y - cadre / 2, cadre, cadre);
      if (d > 44 && d < Math.max(w, h) * 1.1) {
        const police = Math.min(24, 11 + d * 0.035);
        const ty = Math.min(h - 120, y + d * 0.5 + police);
        const tx = Math.min(w - 90, Math.max(90, x));
        ecrire(c, tr(fr, en), tx, ty, { couleur: "#ffffff", gras: true, taille: police });
        ecrire(c, this.mesure(taille), tx, ty + police * 1.15, { couleur: "#9fb0cf", taille: police * 0.8 });
      }
      const ecart = Math.abs(Math.log10(d / (Math.min(w, h) * 0.42)));
      if (!proche || ecart < proche.ecart) proche = { ecart, texte: `${tr(fr, en)} — ${tr(infoFr, infoEn)}` };
    }
    c.globalAlpha = 1;
    if (this.moi) this.cercle(c, cx, cy, (this.moi * metre) / 2, maintenant / 1000);

    this.echelle.textContent = this.mesure(10 ** this.zoom);
    if (proche && this.info.textContent !== proche.texte) this.info.textContent = proche.texte;
    this.image = requestAnimationFrame((t) => this.dessiner(t));
  },

  // Le fond change de couleur : bleu pour l'infiniment petit, noir pour l'espace
  fond(c, w, h, vitesse) {
    const p = (this.zoom + 15) / 42;
    const ciel = Math.max(0, 1 - Math.abs(this.zoom - 2.5) / 5);
    c.fillStyle = `hsl(${255 - 45 * ciel - 40 * (1 - p)} ${55 + 15 * ciel}% ${5 + 17 * ciel}%)`;
    c.fillRect(0, 0, w, h);
    const large = Math.hypot(w, h) / 2;
    for (const e of this.etoiles) {
      // Les étoiles foncent vers nous quand on dézoome
      e[1] = (((e[1] - vitesse * 0.004 * (0.4 + e[2])) % 1) + 1) % 1;
      const r = e[1] ** 1.6 * large, trait = Math.min(60, Math.abs(vitesse) * 5 * (0.3 + e[1]));
      c.strokeStyle = `rgba(210, 225, 255, ${(0.15 + 0.6 * e[2]) * (1 - ciel * 0.75)})`;
      c.lineWidth = 0.8 + e[2] * 1.4;
      c.beginPath();
      c.moveTo(w / 2 + Math.cos(e[0]) * r, h / 2 + Math.sin(e[0]) * r);
      c.lineTo(w / 2 + Math.cos(e[0]) * (r + trait + 1), h / 2 + Math.sin(e[0]) * (r + trait + 1));
      c.stroke();
    }
  },

  // Ta mesure à toi, en cercle turquoise
  cercle(c, x, y, r, t) {
    if (r < 2 || r > 6000) return;
    c.strokeStyle = "#21d4c5";
    c.lineWidth = 3;
    c.setLineDash([12, 8]);
    c.lineDashOffset = -t * 20;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.stroke();
    c.setLineDash([]);
    if (r > 14 && r < innerHeight / 2) ecrire(c, valeurEcrite(etat), x, y - r - 16, { couleur: "#21d4c5", gras: true, taille: 16 });
  },

  // Choisit l'unité la plus lisible
  mesure(m) {
    const [facteur, symbole] = [[9.4607e15, tr("années-lumière", "light-years")], [1.496e11, tr("ua", "au")], [1000, "km"], [1, "m"], [0.01, "cm"],
      [0.001, "mm"], [1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"], [1e-15, "fm"]].find(([f]) => m >= f * 0.999) || [1e-15, "fm"];
    return formater(Number((m / facteur).toPrecision(3))) + " " + symbole;
  },
};
ajouterModule(voyage);
