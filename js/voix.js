// Parle au convertisseur, et il te répond à voix haute.
// La lecture est faite par le PC. L'écoute dépend du navigateur : Chrome et Edge
// envoient la voix à leur service en ligne, donc le micro ne s'allume qu'au clic.
const Ecoute = window.SpeechRecognition || window.webkitSpeechRecognition;

ajouterModule({
  demarrer() {
    if ("speechSynthesis" in window) {
      this.lire = creer("button", { type: "button", className: "puce" });
      this.lire.addEventListener("click", () => this.dire());
      document.getElementById("actions").append(this.lire);
    }
    if (Ecoute) {
      this.micro = creer("button", { type: "button", className: "puce", id: "btn-micro" });
      this.micro.addEventListener("click", () => this.ecouter());
      document.getElementById("exemples").before(this.micro);
    }
    this.langue();
  },
  langue() {
    if (this.lire) this.lire.textContent = tr("Écouter", "Listen");
    if (this.micro) this.micro.textContent = tr("🎤 Parler", "🎤 Speak");
  },
  dire() {
    if (!etat) return;
    const texte = `${formater(etat.valeur)} ${nomDe(etat.de)}, ${tr("ça fait", "is")} ${formater(Number(etat.resultat.toPrecision(5)))} ${nomDe(etat.vers)}`;
    const phrase = new SpeechSynthesisUtterance(texte);
    phrase.lang = tr("fr-FR", "en-US");
    speechSynthesis.cancel();
    speechSynthesis.speak(phrase);
  },
  ecouter() {
    const oreille = new Ecoute();
    oreille.lang = tr("fr-FR", "en-US");
    this.micro.textContent = tr("🔴 Je t'écoute...", "🔴 Listening...");
    oreille.onresult = (e) => {
      const champ = document.getElementById("phrase");
      champ.value = e.results[0][0].transcript;
      champ.dispatchEvent(new Event("input"));
      ajouterHistorique();
    };
    oreille.onerror = () => {
      document.getElementById("phrase-aide").textContent = tr("Je n'ai pas entendu.", "I didn't hear that.");
    };
    oreille.onend = () => this.langue();
    oreille.start();
  },
});
