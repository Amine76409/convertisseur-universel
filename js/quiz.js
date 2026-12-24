// Le quiz : devine la conversion. Les questions sont fabriquées au hasard.
const QUIZ = [ // catégorie, de, vers, valeurs possibles
  ["longueur", "mi", "km", [1, 5, 10, 26.2, 100]], ["longueur", "ft", "m", [6, 10, 100, 1000]], ["longueur", "in", "cm", [6, 15, 24, 65]],
  ["masse", "lb", "kg", [10, 150, 200]], ["masse", "oz", "g", [1, 8, 16]], ["temperature", "F", "C", [0, 32, 70, 100, 350]],
  ["temperature", "C", "F", [20, 37, 100, 180]], ["volume", "gal", "L", [1, 5, 15]], ["volume", "cup", "mL", [1, 2, 3]],
  ["vitesse", "mph", "kmh", [30, 55, 70, 200]], ["surface", "ac", "m2", [1, 5]], ["temps", "j", "h", [3, 7, 30]],
  ["donnees", "Go", "bit", [1]], ["energie", "kWh", "kcal", [1, 2]], ["puissance", "ch", "kW", [100, 300]], ["vitesse", "mach", "kmh", [1, 2]],
];

function fabriquerQuestion(categories, hasard = Math.random) {
  const [idCategorie, idDe, idVers, valeurs] = QUIZ[Math.floor(hasard() * QUIZ.length)];
  const categorie = categories.find((c) => c.id === idCategorie);
  const de = categorie.unites.find((u) => u.id === idDe), vers = categorie.unites.find((u) => u.id === idVers);
  const valeur = valeurs[Math.floor(hasard() * valeurs.length)];
  const arrondi = (n) => Number(n.toPrecision(3));
  const bonne = arrondi(convertirValeur(valeur, de, vers, categorie));
  const choix = new Set([bonne]);
  // De mauvaises réponses crédibles : un peu trop, un peu moins...
  for (const k of [0.6, 1.45, 0.8, 1.8, 0.35, 2.5].sort(() => hasard() - 0.5)) {
    if (choix.size < 4) choix.add(arrondi(bonne === 0 ? k * 20 : bonne * k));
  }
  return { categorie, de, vers, valeur, bonne, choix: [...choix].sort((a, b) => a - b) };
}

if (typeof module !== "undefined") {
  module.exports = { fabriquerQuestion };
} else {
  ajouterModule({
    demarrer() {
      this.zone = document.getElementById("quiz");
      this.serie = 0;
      this.record = Number(relire("record-quiz", 0)) || 0;
      this.nouvelle();
    },
    langue() {
      this.afficher();
    },
    nouvelle() {
      this.q = fabriquerQuestion(categories);
      this.reponse = null;
      this.afficher();
    },
    repondre(choix) {
      this.reponse = choix;
      this.serie = choix === this.q.bonne ? this.serie + 1 : 0;
      if (this.serie > this.record) {
        this.record = this.serie;
        garder("record-quiz", this.record);
      }
      this.afficher();
    },
    afficher() {
      const { de, vers, valeur, bonne, choix, categorie } = this.q;
      const fini = this.reponse !== null;
      document.getElementById("titre-quiz").textContent = tr("Quiz : devine la conversion", "Quiz: guess the conversion");
      const question = creer("p", { className: "quiz-question",
        textContent: `${formater(valeur)} ${de.symbole} = ${tr("combien de", "how many")} ${vers.symbole} ?` });
      const boutons = creer("div", { className: "quiz-choix" }, ...choix.map((x) => {
        const b = creer("button", { type: "button", className: "case", textContent: formater(x) + " " + vers.symbole, disabled: fini });
        if (fini && x === bonne) b.classList.add("juste");
        else if (fini && x === this.reponse) b.classList.add("faux");
        b.addEventListener("click", () => this.repondre(x));
        return b;
      }));
      const score = creer("p", { className: "quiz-score", textContent: `${tr("Série", "Streak")} : ${this.serie}   ·   ${tr("Record", "Best")} : ${this.record}` });
      score.setAttribute("aria-live", "polite");
      this.zone.replaceChildren(question, boutons, score);
      if (fini) {
        const suite = creer("button", { type: "button", className: "puce", textContent: tr("Question suivante", "Next question") });
        suite.addEventListener("click", () => this.nouvelle());
        const voir = creer("button", { type: "button", className: "puce", textContent: tr("Voir dans le convertisseur", "See in the converter") });
        voir.addEventListener("click", () => {
          choisir(categorie.id, de.id, vers.id, valeur);
          scrollTo({ top: 0, behavior: MOINS_ANIMATIONS ? "auto" : "smooth" });
        });
        this.zone.append(creer("div", { className: "quiz-suite" }, suite, voir));
        suite.focus({ preventScroll: true });
      }
    },
  });
}
