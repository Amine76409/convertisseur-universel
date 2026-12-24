// Des choses connues, avec leur taille dans l'unité de base de la catégorie.
// Elles servent aux comparaisons ET aux scènes animées.
const REPERES = {
  longueur: [
    [1e-7, "🦠", "un virus", "viruses"], [5e-3, "🐜", "une fourmi", "ants"], [0.18, "🍌", "une banane", "bananas"],
    [1.75, "🧍", "une personne", "people"], [5.5, "🦒", "une girafe", "giraffes"], [30, "🐋", "une baleine bleue", "blue whales"],
    [330, "🗼", "la tour Eiffel", "Eiffel towers"], [8849, "🏔️", "l'Everest", "Mount Everests"],
    [1e6, "🗺️", "la France", "Frances"], [1.2742e7, "🌍", "la Terre", "Earths"], [3.844e8, "🌙", "la distance Terre-Lune", "trips to the Moon"],
    [1.496e11, "☀️", "la distance Terre-Soleil", "trips to the Sun"], [9.46e15, "✨", "une année-lumière", "light-years"],
  ],
  masse: [
    [5e-6, "🐜", "une fourmi", "ants"], [0.0075, "🪙", "une pièce de 1 €", "1 € coins"], [0.12, "🍌", "une banane", "bananas"],
    [4, "🐈", "un chat", "cats"], [70, "🧍", "une personne", "people"], [1300, "🚗", "une voiture", "cars"],
    [6000, "🐘", "un éléphant", "elephants"], [150000, "🐋", "une baleine bleue", "blue whales"], [1.01e7, "🗼", "la tour Eiffel", "Eiffel towers"],
  ],
  volume: [
    [0.005, "🥄", "une cuillère à café", "teaspoons"], [0.33, "🥤", "une canette", "cans"], [1.5, "🍾", "une grande bouteille", "large bottles"],
    [10, "🪣", "un seau", "buckets"], [150, "🛁", "une baignoire", "bathtubs"], [2.5e6, "🏊", "une piscine olympique", "Olympic pools"],
  ],
  surface: [
    [0.0623, "📄", "une feuille A4", "A4 sheets"], [9, "🛏️", "une petite chambre", "small bedrooms"], [261, "🎾", "un court de tennis", "tennis courts"],
    [7140, "⚽", "un terrain de foot", "football pitches"], [1.05e8, "🏙️", "Paris", "cities of Paris"], [6.44e11, "🗺️", "la France", "Frances"],
  ],
  vitesse: [
    [0.013, "🐌", "un escargot", "a snail"], [1.4, "🚶", "un piéton", "a walker"], [10.4, "🏃", "Usain Bolt", "Usain Bolt"],
    [30, "🐆", "un guépard", "a cheetah"], [89, "🚄", "un TGV", "a high-speed train"], [250, "✈️", "un avion de ligne", "an airliner"],
    [343, "🔊", "le son", "sound"], [7660, "🛰️", "la station spatiale", "the space station"], [299792458, "💡", "la lumière", "light"],
  ],
  temps: [
    [0.3, "👁️", "un clignement d'œil", "eye blinks"], [0.86, "❤️", "un battement de cœur", "heartbeats"], [210, "🎵", "une chanson", "songs"],
    [5400, "⚽", "un match de foot", "football matches"], [28800, "😴", "une nuit de sommeil", "nights of sleep"], [31556952, "🎂", "une année", "years"],
    [2.6e9, "👴", "une vie humaine", "human lifetimes"],
  ],
  donnees: [
    [3000, "📝", "une page de texte", "pages of text"], [1.44e6, "💾", "une disquette", "floppy disks"], [4e6, "📷", "une photo", "photos"],
    [7e8, "💿", "un CD", "CDs"], [4.7e9, "📀", "un DVD", "DVDs"], [1e12, "💽", "un disque de 1 To", "1 TB drives"],
  ],
  energie: [
    [4184, "🌡️", "chauffer 1 kg d'eau de 1 °C", "heating 1 kg of water by 1 °C"], [4.4e5, "🍌", "une banane", "bananas"],
    [5e4, "📱", "une charge de téléphone", "phone charges"], [2.2e6, "🍔", "un burger", "burgers"], [3.6e6, "⚡", "1 kWh d'électricité", "kWh of electricity"],
  ],
  puissance: [
    [10, "💡", "une ampoule LED", "LED bulbs"], [100, "🧍", "un corps au repos", "resting bodies"], [2000, "☕", "une bouilloire", "kettles"],
    [75000, "🚗", "une voiture", "cars"], [9e8, "☢️", "un réacteur nucléaire", "nuclear reactors"],
  ],
};

// Le meilleur repère : le plus gros qui tient au moins une fois dedans
function meilleurRepere(idCategorie, base) {
  const liste = [...(REPERES[idCategorie] || [])].sort((a, b) => a[0] - b[0]);
  const valeur = Math.abs(base);
  const dedans = liste.filter((r) => r[0] <= valeur * 1.05);
  return dedans.length ? dedans[dedans.length - 1] : liste[0];
}

function comparer(e) {
  if (!e || !e.base) return "";
  if (e.categorie.id === "temperature") {
    const c = e.base;
    const cas = [[-273.15, "🥶 Impossible : plus froid que le zéro absolu.", "🥶 Impossible: colder than absolute zero."],
      [-50, "🧊 Plus froid que l'Antarctique en hiver.", "🧊 Colder than an Antarctic winter."], [0, "❄️ L'eau gèle.", "❄️ Water freezes."],
      [18, "🧥 Il faut un pull.", "🧥 Sweater weather."], [28, "😎 Il fait bon.", "😎 Nice and warm."], [45, "🥵 Grosse chaleur.", "🥵 Very hot."],
      [100, "♨️ Ça brûle, mais l'eau ne bout pas encore.", "♨️ It burns, but water is not boiling yet."], [1000, "🔥 L'eau est devenue de la vapeur.", "🔥 Water has turned into steam."],
      [Infinity, "🌋 De quoi faire fondre de la roche.", "🌋 Hot enough to melt rock."]].find(([max]) => c < max);
    return tr(cas[1], cas[2]);
  }
  const repere = meilleurRepere(e.categorie.id, e.base);
  if (!repere) return "";
  const [taille, emoji, fr, en] = repere;
  const fois = Math.abs(e.base) / taille;
  const nombre = formater(Number(fois.toPrecision(3)));
  if (e.categorie.id === "vitesse") return `${emoji} ${nombre} × ${tr("la vitesse de : " + fr, "the speed of " + en)}`;
  return `${emoji} ${nombre} × ${tr(fr, en)}`;
}

ajouterModule({
  conversion(e) {
    document.getElementById("comparaison").textContent = comparer(e);
  },
});
