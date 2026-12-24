// Des exemples à cliquer sous la phrase magique. Ils changent à chaque visite.
const EXEMPLES = [
  ["1 année-lumière en km", "1 light-year in km"], ["350 °F en °C", "180 °C in °F"], ["26,2 miles en km", "42 km in miles"],
  ["1 Mach en km/h", "1 Mach in mph"], ["250 g en oz", "8 oz in g"], ["3*250 mL en cup", "3*2 cup in mL"],
  ["1 To en Go", "1 To in Go"], ["100 ch en kW", "200 hp in kW"], ["6 L/100 km en mpg", "35 mpg in L/100 km"],
  ["1 an en s", "1 year in seconds"], ["2 bar en psi", "32 psi in bar"], ["500 kcal en kWh", "1 kWh in kcal"],
];

ajouterModule({
  demarrer() {
    this.choisis = EXEMPLES.map((e) => [Math.random(), e]).sort((a, b) => a[0] - b[0]).slice(0, 4).map((x) => x[1]);
    this.langue();
  },
  langue() {
    const boutons = this.choisis.map(([fr, en]) => {
      const bouton = creer("button", { type: "button", className: "puce", textContent: tr(fr, en) });
      bouton.addEventListener("click", () => {
        const champ = document.getElementById("phrase");
        champ.value = bouton.textContent;
        champ.dispatchEvent(new Event("input"));
        ajouterHistorique();
      });
      return bouton;
    });
    document.getElementById("exemples").replaceChildren(...boutons);
  },
});
