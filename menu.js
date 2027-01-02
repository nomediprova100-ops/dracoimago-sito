// Apre e chiude il menu della testata su schermi stretti.
(function () {
  var tasto = document.querySelector('.tasto-menu');
  var menu = document.getElementById('menu');
  if (!tasto || !menu) return;
  var velo = document.createElement('div');
  velo.className = 'velo';
  velo.addEventListener('click', function () { imposta(false); });
  document.body.appendChild(velo);
  function imposta(aperto) {
    document.documentElement.classList.toggle('menu-aperto', aperto);
    menu.classList.toggle('aperto', aperto);
    tasto.setAttribute('aria-expanded', aperto);
  }
  tasto.addEventListener('click', function () { imposta(!menu.classList.contains('aperto')); });
  document.addEventListener('click', function (e) {
    if (e.target.closest('#menu a') || !e.target.closest('.testata')) imposta(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aperto')) { imposta(false); tasto.focus(); }
  });
})();
