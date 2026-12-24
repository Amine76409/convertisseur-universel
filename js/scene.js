// Le petit théâtre : une scène animée différente pour chaque catégorie.
// Une scène = une fonction (dessin, infos) appelée à chaque image.
const SCENES = {};

const theatre = {
  demarrer() {
    this.toile = document.getElementById("scene");
    this.c = this.toile.getContext("2d");
    this.visible = true;
    this.memoire = {};
    new ResizeObserver(() => this.taille()).observe(this.toile);
    new IntersectionObserver(([vue]) => {
      this.visible = vue.isIntersecting;
      if (this.visible) this.relancer();
    }).observe(this.toile);
    this.langue();
    this.taille();
  },
  langue() {
    document.getElementById("titre-scene").textContent = tr("En image", "Picture it");
  },
  taille() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    this.w = this.toile.clientWidth;
    this.h = this.toile.clientHeight;
    this.toile.width = this.w * dpr;
    this.toile.height = this.h * dpr;
    this.c.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.relancer();
  },
  conversion(e) {
    document.getElementById("carte-scene").hidden = !e;
    if (!e || this.categorie !== e.categorie.id) this.memoire = {};    // nouvelle scène : on repart de zéro
    this.categorie = e && e.categorie.id;
    this.toile.setAttribute("aria-label", comparer(e));
    this.debut = performance.now();
    this.relancer();
  },
  relancer() {
    cancelAnimationFrame(this.image);
    this.avant = performance.now();
    this.image = requestAnimationFrame((t) => this.dessiner(t));
  },
  dessiner(maintenant) {
    if (!etat || !this.w || !this.visible || document.hidden) return;
    const style = getComputedStyle(document.body);
    const couleur = (nom) => style.getPropertyValue(nom).trim();
    const infos = {
      w: this.w, h: this.h, e: etat, memoire: this.memoire,
      t: maintenant / 1000,
      age: MOINS_ANIMATIONS ? 9 : (maintenant - (this.debut || 0)) / 1000,
      dt: Math.min(0.05, (maintenant - this.avant) / 1000),
      texte: couleur("--texte"), doux: couleur("--texte-doux"), vif: couleur("--turquoise"), violet: couleur("--violet"), rose: couleur("--rose"),
    };
    this.avant = maintenant;
    this.c.clearRect(0, 0, this.w, this.h);
    this.c.save();
    (SCENES[etat.categorie.id] || SCENES.defaut || (() => {}))(this.c, infos);
    this.c.restore();
    if (!MOINS_ANIMATIONS) this.image = requestAnimationFrame((t) => this.dessiner(t));
  },
};
ajouterModule(theatre);
document.addEventListener("visibilitychange", () => theatre.toile && theatre.relancer());

// ----- Outils de dessin -----
function ecrire(c, texte, x, y, { taille = 14, couleur, gras = false, sens = "center", large } = {}) {
  c.font = `${gras ? 700 : 500} ${taille}px "Space Grotesk", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = sens;
  c.textBaseline = "middle";
  c.fillStyle = couleur;
  c.fillText(texte, x, y, large);
}

function emoji(c, symbole, x, y, taille) {
  c.font = `${taille}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#fff";
  c.fillText(symbole, x, y);
}

function rebond(p) {
  // Arrive un peu trop loin, puis revient
  p = Math.min(1, Math.max(0, p));
  return 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2;
}

function valeurEcrite(e) {
  return formater(e.valeur) + " " + e.de.symbole;
}

// ----- Longueur : ta mesure à côté de choses connues, à la bonne échelle -----
SCENES.longueur = (c, { w, h, e, age, texte, doux, vif, violet }) => {
  const valeur = Math.abs(e.base);
  const liste = REPERES.longueur;
  let i = liste.findIndex((r) => r[0] > valeur);
  if (i < 0) i = liste.length;
  const voisins = liste.slice(Math.max(0, i - 2), Math.max(0, i - 2) + 3);
  const colonnes = [...voisins.map(([taille, symbole, fr, en]) => ({ taille, symbole, nom: tr(fr, en) })),
    { taille: valeur, moi: true, nom: valeurEcrite(e) }].sort((a, b) => a.taille - b.taille);
  const max = Math.max(...colonnes.map((x) => x.taille)) || 1;
  const sol = h - 46, place = w / colonnes.length;
  c.strokeStyle = doux;
  c.globalAlpha = 0.4;
  c.beginPath();
  c.moveTo(0, sol + 0.5);
  c.lineTo(w, sol + 0.5);
  c.stroke();
  c.globalAlpha = 1;
  colonnes.forEach((x, k) => {
    const haut = Math.max(2, (x.taille / max) * (sol - 62) * rebond(age * 1.6 - k * 0.15));
    const milieu = place * (k + 0.5), large = Math.min(64, place * 0.5);
    const fond = c.createLinearGradient(0, sol - haut, 0, sol);
    fond.addColorStop(0, x.moi ? vif : violet);
    fond.addColorStop(1, x.moi ? vif + "55" : violet + "33");
    c.fillStyle = fond;
    c.beginPath();
    c.roundRect(milieu - large / 2, sol - haut, large, haut, [8, 8, 0, 0]);
    c.fill();
    if (x.moi) ecrire(c, "▼", milieu, sol - haut - 16, { couleur: vif, taille: 18 });
    else emoji(c, x.symbole, milieu, sol - haut - 24, 30);
    ecrire(c, x.nom, milieu, sol + 18, { couleur: x.moi ? vif : texte, gras: x.moi, taille: 13, large: place - 8 });
  });
};
