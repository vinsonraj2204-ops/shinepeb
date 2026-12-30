// Applies the saved or system theme before first paint to avoid a flash.
(function () {
  var saved = null;
  try { saved = localStorage.getItem('sp-theme'); } catch (e) {}
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
})();
