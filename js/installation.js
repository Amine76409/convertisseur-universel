// Le site marche sans Internet une fois visité, et il a des raccourcis clavier.
ajouterModule({
  demarrer() {
    // Seulement sur un vrai site : en local, le cache gênerait pendant qu'on code
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
    addEventListener("keydown", (e) => {
      const ecrit = /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName);
      if (document.querySelector("dialog[open]")) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" || (e.key === "/" && !ecrit)) {
        e.preventDefault();
        document.getElementById("phrase").select();
      } else if (!ecrit && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "i") {
        inverserUnites();
      }
    });
  },
});
