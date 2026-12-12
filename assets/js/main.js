/* Poliambulatorio Medica - script minimo, senza dipendenze.
   I numeri di telefono sono scritti nell'HTML: qui non se ne genera nessuno. */
(function () {
  'use strict';

  /* ---------- Menu hamburger ---------- */
  var bottoneMenu = document.querySelector('.menu-apri');
  var menu = document.getElementById('menu-principale');
  if (bottoneMenu && menu) {
    var chiudiMenu = function () {
      menu.classList.remove('aperto');
      bottoneMenu.setAttribute('aria-expanded', 'false');
    };
    bottoneMenu.addEventListener('click', function () {
      var aperto = menu.classList.toggle('aperto');
      bottoneMenu.setAttribute('aria-expanded', aperto ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) chiudiMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('aperto')) {
        chiudiMenu();
        bottoneMenu.focus();
      }
    });
  }

  /* ---------- Copia numero (solo desktop) ---------- */
  var avviso = document.getElementById('avviso-copia');
  var timerAvviso;
  function mostraAvviso(testo) {
    if (!avviso) return;
    avviso.textContent = testo;
    avviso.classList.add('visibile');
    clearTimeout(timerAvviso);
    timerAvviso = setTimeout(function () { avviso.classList.remove('visibile'); }, 2500);
  }
  function copiaVecchioMetodo(testo) {
    var area = document.createElement('textarea');
    area.value = testo;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }
  document.querySelectorAll('.copia-numero').forEach(function (bottone) {
    bottone.hidden = false;
    var etichetta = bottone.lastChild;
    bottone.addEventListener('click', function () {
      var numero = bottone.getAttribute('data-numero');
      var conferma = function () {
        mostraAvviso('Numero copiato');
        etichetta.textContent = 'Numero copiato';
        setTimeout(function () { etichetta.textContent = 'Copia numero'; }, 2500);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(numero).then(conferma, function () {
          if (copiaVecchioMetodo(numero)) conferma();
        });
      } else if (copiaVecchioMetodo(numero)) {
        conferma();
      }
    });
  });

  /* ---------- Carosello: solo a comando, nessuno scorrimento automatico ---------- */
  var binario = document.getElementById('carosello-binario');
  if (binario) {
    var slide = binario.querySelectorAll('.carosello-slide');
    var comandi = document.querySelector('.carosello-comandi');
    var frecce = document.querySelectorAll('.carosello-freccia');
    var attuale = document.getElementById('carosello-attuale');
    var indice = 0;
    var aggiorna = function () {
      var inizio = binario.getBoundingClientRect().left + parseFloat(getComputedStyle(binario).paddingLeft);
      var migliore = 0, distanza = Infinity;
      slide.forEach(function (s, i) {
        var d = Math.abs(s.getBoundingClientRect().left - inizio);
        if (d < distanza) { distanza = d; migliore = i; }
      });
      var allaFine = binario.scrollLeft + binario.clientWidth >= binario.scrollWidth - 4;
      if (allaFine) migliore = slide.length - 1;
      indice = migliore;
      attuale.textContent = String(indice + 1);
      frecce[0].disabled = indice === 0;
      frecce[1].disabled = indice === slide.length - 1;
    };
    var vaiA = function (i) {
      i = Math.max(0, Math.min(slide.length - 1, i));
      var inizio = binario.getBoundingClientRect().left + parseFloat(getComputedStyle(binario).paddingLeft);
      binario.scrollBy({ left: slide[i].getBoundingClientRect().left - inizio, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    if (comandi) comandi.hidden = false;
    frecce.forEach(function (f) {
      f.addEventListener('click', function () { vaiA(indice + Number(f.getAttribute('data-direzione'))); });
    });
    binario.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); vaiA(indice + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); vaiA(indice - 1); }
    });
    var attesa;
    binario.addEventListener('scroll', function () { clearTimeout(attesa); attesa = setTimeout(aggiorna, 80); }, { passive: true });
    window.addEventListener('resize', aggiorna);
    aggiorna();
  }

  /* ---------- Mappa caricata solo al clic ---------- */
  var segnaposto = document.getElementById('mappa-segnaposto');
  if (segnaposto) {
    segnaposto.addEventListener('click', function (e) {
      e.preventDefault();
      var iframe = document.createElement('iframe');
      iframe.src = 'https://maps.google.com/maps?q=Via%20Bonfadini%2095%2C%2020138%20Milano&z=16&output=embed';
      iframe.title = 'Mappa: Poliambulatorio Medica, Via Bonfadini 95, Milano';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.setAttribute('allowfullscreen', '');
      segnaposto.parentNode.replaceChild(iframe, segnaposto);
      iframe.focus();
    });
  }

  /* ---------- Validazione del modulo in italiano ---------- */
  var modulo = document.getElementById('modulo-contatto');
  if (modulo) {
    var campi = modulo.querySelectorAll('input[required], input[type="email"], input[type="tel"]');
    var messaggio = function (campo) {
      var v = campo.validity;
      if (v.valid) return '';
      if (v.valueMissing) return campo.getAttribute('data-errore') || 'Questo campo è obbligatorio.';
      return campo.getAttribute('data-errore-formato') || 'Controlla questo campo.';
    };
    var mostraErrore = function (campo) {
      var testo = messaggio(campo);
      var box = document.getElementById('errore-' + campo.id);
      if (box) box.textContent = testo;
      if (testo) campo.setAttribute('aria-invalid', 'true');
      else campo.removeAttribute('aria-invalid');
      return !testo;
    };
    campi.forEach(function (campo) {
      var evento = campo.type === 'checkbox' ? 'change' : 'input';
      campo.addEventListener(evento, function () {
        if (campo.hasAttribute('aria-invalid')) mostraErrore(campo);
      });
      campo.addEventListener('blur', function () {
        if (campo.value !== '' || campo.hasAttribute('aria-invalid')) mostraErrore(campo);
      });
    });
    modulo.addEventListener('submit', function (e) {
      var primoErrato = null;
      campi.forEach(function (campo) {
        if (!mostraErrore(campo) && !primoErrato) primoErrato = campo;
      });
      if (primoErrato) {
        e.preventDefault();
        primoErrato.focus();
      }
    });
  }

  /* ---------- Dissolvenza leggera allo scroll ---------- */
  var elementi = document.querySelectorAll('.rivela');
  var riduci = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (riduci || !('IntersectionObserver' in window)) {
    elementi.forEach(function (el) { el.classList.add('visibile'); });
  } else {
    var osservatore = new IntersectionObserver(function (voci) {
      voci.forEach(function (voce) {
        if (voce.isIntersecting) {
          voce.target.classList.add('visibile');
          osservatore.unobserve(voce.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    elementi.forEach(function (el) { osservatore.observe(el); });
  }
})();
