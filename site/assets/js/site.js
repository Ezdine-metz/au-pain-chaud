/* Au Pain Chaud — interactions site vitrine */
(function () {
  'use strict';

  /* ------------------------------------------------ Menu mobile */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('nav.main');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ------------------------------------------------ Toast */
  var toast = document.getElementById('toast');
  var toastT;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove('show'); }, 2600);
  }

  /* ------------------------------------------------ Formulaires (démo / Formspree) */
  document.querySelectorAll('form[data-apc]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      var endpoint = form.getAttribute('data-endpoint');
      if (endpoint && endpoint.indexOf('http') === 0) return; // envoi natif vers Formspree
      e.preventDefault();
      form.reset();
      showToast(form.getAttribute('data-ok') || 'Merci — c’est noté !');
    });
  });

  /* ================================================ Horaires « en direct »
     Source PagesJaunes : Lun–Ven 7h–14h · Sam fermé · Dim 8h–13h.
     Modifier ici si les horaires réels changent. (0 = dimanche … 6 = samedi) */
  var HOURS = {
    0: [[8, 13]],
    1: [[7, 14]], 2: [[7, 14]], 3: [[7, 14]], 4: [[7, 14]], 5: [[7, 14]],
    6: []
  };
  var DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  function fmt(h) { var hh = Math.floor(h), mm = Math.round((h - hh) * 60); return mm ? hh + ' h ' + (mm < 10 ? '0' + mm : mm) : hh + ' h'; }

  function status(now) {
    var d = now.getDay(), t = now.getHours() + now.getMinutes() / 60;
    var slots = HOURS[d] || [];
    for (var i = 0; i < slots.length; i++) {
      if (t >= slots[i][0] && t < slots[i][1]) return { open: true, closesAt: slots[i][1] };
      if (t < slots[i][0]) return { open: false, opensAt: slots[i][0], today: true };
    }
    // fermé pour aujourd'hui → chercher le prochain jour ouvré
    for (var k = 1; k <= 7; k++) {
      var nd = (d + k) % 7, ns = HOURS[nd];
      if (ns && ns.length) return { open: false, opensAt: ns[0][0], nextDay: nd, inDays: k };
    }
    return { open: false };
  }

  var now = new Date();
  var st = status(now);

  /* --- Bandeau live (masthead) --- */
  var live = document.getElementById('live'), liveText = document.getElementById('live-text');
  if (live && liveText) {
    if (st.open) {
      live.classList.add('is-open');
      liveText.textContent = 'Ouvert · jusqu’à ' + fmt(st.closesAt);
    } else if (st.today) {
      liveText.textContent = 'Ouvre à ' + fmt(st.opensAt);
    } else if (st.inDays === 1) {
      liveText.textContent = 'Fermé · ouvre demain ' + fmt(st.opensAt);
    } else if (st.nextDay != null) {
      liveText.textContent = 'Fermé · ouvre ' + DAYS[st.nextDay] + ' ' + fmt(st.opensAt);
    } else {
      liveText.textContent = 'Fermé';
    }
  }

  /* --- Date d'édition --- */
  var ed = document.getElementById('edition-date');
  if (ed) {
    try {
      var s = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      ed.textContent = 'Nancy · ' + s.charAt(0).toUpperCase() + s.slice(1);
    } catch (e) { /* garde le texte par défaut */ }
  }

  /* --- Pancarte OUVERT / FERMÉ --- */
  var plate = document.getElementById('sign-plate'),
      state = document.getElementById('sign-state'),
      sub = document.getElementById('sign-sub');
  if (plate && state && sub) {
    if (st.open) {
      state.textContent = 'C’est ouvert';
      sub.textContent = 'entrez, ça sent bon — jusqu’à ' + fmt(st.closesAt);
    } else {
      plate.classList.add('is-closed');
      state.textContent = 'Fermé';
      if (st.today) sub.textContent = 'on ouvre à ' + fmt(st.opensAt) + ', à tout de suite';
      else if (st.inDays === 1) sub.textContent = 'de retour demain à ' + fmt(st.opensAt);
      else if (st.nextDay != null) sub.textContent = 'de retour ' + DAYS[st.nextDay] + ' à ' + fmt(st.opensAt);
      else sub.textContent = 'à très vite au comptoir';
    }
  }

  /* --- Jour du jour surligné dans le tableau --- */
  var todayRow = document.querySelector('#hours-table tr[data-day="' + now.getDay() + '"]');
  if (todayRow) todayRow.classList.add('today');
})();
