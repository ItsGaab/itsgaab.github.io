// Langue de la page de présentation : le choix fait avec FR / EN d'abord, sinon la langue du navigateur (français, ou anglais pour toutes les autres).
// Le choix est gardé dans le navigateur seulement si la personne clique ; rien n'est envoyé.
(function () {
  var ici = document.documentElement.lang, choix = null;
  var demande = /[?&]langue=(fr|en)\b/.exec(location.search);
  if (demande) {
    choix = demande[1];
    try { localStorage.setItem("langue", choix); } catch (e) {}
    history.replaceState(null, "", location.pathname + location.hash);
  } else {
    try { choix = localStorage.getItem("langue"); } catch (e) {}
  }
  if (choix !== "fr" && choix !== "en") {
    var navigateur = (navigator.languages && navigator.languages[0]) || navigator.language || "fr";
    choix = /^fr\b/i.test(navigateur) ? "fr" : "en";
  }
  if (choix !== ici) location.replace((choix === "en" ? "en/" : "../") + location.hash);
})();
