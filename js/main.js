/* EduNova Academy — interactions (menu mobile, compte à rebours, apparitions) */
(function () {
  'use strict';

  /* Dates de la Masterclass, heure de Brazzaville (UTC+1).
     Pour fixer une heure de début précise, modifie "00:00:00" (ex. "19:00:00"). */
  var DEBUT = new Date('2026-12-18T00:00:00+01:00');
  var FIN = new Date('2026-12-20T23:59:59+01:00');

  /* ---- Menu mobile ---- */
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    var ouvrir = burger.querySelector('.b-ouvrir');
    var fermer = burger.querySelector('.b-fermer');
    var basculer = function (etat) {
      menu.classList.toggle('ouvert', etat);
      burger.setAttribute('aria-expanded', String(etat));
      burger.setAttribute('aria-label', etat ? 'Fermer le menu' : 'Ouvrir le menu');
      ouvrir.toggleAttribute('hidden', etat);
      fermer.toggleAttribute('hidden', !etat);
    };
    burger.addEventListener('click', function () {
      basculer(burger.getAttribute('aria-expanded') !== 'true');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) basculer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('ouvert')) {
        basculer(false);
        burger.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('ouvert') && !e.target.closest('.nav')) basculer(false);
    });
    window.matchMedia('(min-width: 921px)').addEventListener('change', function (m) {
      if (m.matches) basculer(false);
    });
  }

  /* ---- Compte à rebours ---- */
  var chrono = document.getElementById('chrono');
  if (chrono) {
    var cases = {};
    chrono.querySelectorAll('[data-u]').forEach(function (el) { cases[el.dataset.u] = el; });
    var deux = function (n) { return n < 10 ? '0' + n : String(n); };
    var minuteur;
    var tic = function () {
      var maintenant = Date.now();
      var reste = DEBUT.getTime() - maintenant;
      if (reste <= 0) {
        clearInterval(minuteur);
        var msg = document.createElement('p');
        msg.className = 'chrono-msg';
        msg.textContent = maintenant <= FIN.getTime()
          ? 'La Masterclass a commencé ! Écris-nous sur WhatsApp pour la rejoindre.'
          : 'Cette session est terminée. Écris-nous sur WhatsApp pour la prochaine.';
        chrono.replaceWith(msg);
        return;
      }
      var s = Math.floor(reste / 1000);
      cases.j.textContent = deux(Math.floor(s / 86400));
      cases.h.textContent = deux(Math.floor((s % 86400) / 3600));
      cases.m.textContent = deux(Math.floor((s % 3600) / 60));
      cases.s.textContent = deux(s % 60);
    };
    tic();
    minuteur = setInterval(tic, 1000);
  }

  /* ---- Apparition au défilement ---- */
  var blocs = document.querySelectorAll('.rv');
  var reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduit) {
    blocs.forEach(function (b) { b.classList.add('vu'); });
  } else {
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('vu');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    blocs.forEach(function (b) { obs.observe(b); });
  }
})();
