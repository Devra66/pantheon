// Pose la couleur de fond avant le chargement de l'appli, pour éviter un flash.
// Fichier à part, car les règles de sécurité du site interdisent tout script écrit dans la page.
(function () {
  var color = '#0a1024';
  try {
    var saved = JSON.parse(localStorage.getItem('pantheon:preferences'));
    if (saved && /^#[0-9a-f]{6}$/i.test(saved.backdrop)) color = saved.backdrop;
  } catch (error) {}
  document.documentElement.style.backgroundColor = color;
})();
