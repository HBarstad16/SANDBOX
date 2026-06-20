/* =========================================================
   TYPOS — main.js
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var page = body.getAttribute('data-page') || '';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sikre at body alltid vises selv om noe feiler */
  function showBody() { root.classList.remove('booting'); }

  /* lite, trygt lager (fungerer på hosting; no-op i sandkasse) */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* -----------------------------------------------------
     1) Oversettelser
  ----------------------------------------------------- */
  var I18N = {
    no: {
      'title.home': 'Typos — Grafisk designstudio',
      'title.services': 'Tjenester — Typos',
      'title.projects': 'Prosjekter — Typos',
      'title.about': 'Om oss — Typos',
      'title.contact': 'Kontakt — Typos',
      'title.project': 'ARKPRO — Prosjekt — Typos',

      'nav.menu': 'Meny', 'nav.close': 'Lukk',
      'nav.home': 'Hjem', 'nav.services': 'Tjenester',
      'nav.projects': 'Prosjekter', 'nav.about': 'Om oss', 'nav.contact': 'Kontakt',

      'contact.label': 'Kontakt', 'social.label': 'Følg oss', 'studio.label': 'Studio',
      'studio.addr': 'Sandnes, Rogaland',

      'home.eyebrow': 'Grafisk designstudio — Sandnes',
      'home.kineticPre': 'Vi lager',
      'home.heroText': 'Vi tar design på alvor – og oss selv litt mindre. Skreddersydde nettsider, med optimalisering og 3D for merkevarer som vil bli lagt merke til.',
      'home.scroll': 'Bla',

      'svc.title': 'Hva vi gjør best',
      'svc.web.t': 'Skreddersydde nettsider',
      'svc.web.d': 'Håndkodede, raske nettsider bygget fra bunnen – ikke maler. Design, utvikling og lansering.',
      'svc.seo.t': 'Søkemotoroptimalisering',
      'svc.seo.d': 'Teknisk SEO, innhold og struktur som gjør at folk faktisk finner deg.',
      'svc.3d.t': '3D-modeller',
      'svc.3d.d': 'Produktvisualisering, animasjon og 3D som gir flate merkevarer dybde.',
      'svc.intro': 'Hva vi spesialiserer oss på.',
      'svc.pageLede': 'Tre ting vi gjør skikkelig, framfor ti ting halvveis.',
      'svc.soonTag': 'Snart',

      'svc.web.lede': 'En nettside er ikke en mal du fyller ut. Den er merkevaren din, bygget fra bunnen – akkurat slik du vil ha den.',
      'svc.web.s1t': 'Akkurat slik du ønsker den',
      'svc.web.s1d': 'Vi spesiallager hver nettside fra grunnen av – ingen ferdigmaler, ingen «omtrent». Du forteller hvordan du ser den for deg, vi tegner og koder den nøyaktig dit. Resultatet er unikt for deg, ikke gjenbrukt fra hundre andre.',
      'svc.web.s2t': 'Mye rimeligere enn et byrå',
      'svc.web.s2d': 'Vi er et lite, slankt studio uten dyre mellomledd. Det betyr at det er langt billigere å lage nettside med Typos enn hos et tradisjonelt designbyrå – du betaler for arbeidet, ikke for et stort kontor.',
      'svc.web.s3t': 'Vi hører på deg – og bryr oss om kvalitet',
      'svc.web.s3d': 'Du snakker direkte med personen som faktisk lager nettsiden. Vi lytter til hva du trenger, og leverer ikke før detaljene sitter. Kvalitet er ikke et tillegg hos oss – det er hele poenget.',
      'svc.web.cta': 'Få nettsiden din bygget',

      'svc.seo.lede': 'Den fineste nettsiden er verdiløs hvis ingen finner den. Vi sørger for at folk faktisk ser nettsiden din.',
      'svc.seo.s1t': 'Vi gjør at folk faktisk ser nettsiden din',
      'svc.seo.s1d': 'Vi bygger nettsiden så den dukker opp når kundene dine søker. Riktig struktur, riktige ord og rask lasting gjør at du blir funnet av de som leter etter akkurat det du tilbyr.',
      'svc.seo.s2t': 'Teknikk som Google liker',
      'svc.seo.s2d': 'Ren kode, mobiltilpasning, fart og riktig oppmerking. Vi tar oss av det tekniske under panseret som avgjør hvor høyt du havner i søkeresultatene.',
      'svc.seo.s3t': 'Innhold som svarer på det folk lurer på',
      'svc.seo.s3d': 'Vi hjelper deg å si det riktige på den riktige måten, slik at både søkemotorene og menneskene forstår hvorfor de skal velge deg.',
      'svc.seo.cta': 'La folk finne deg',

      'svc.3d.lede': 'Produktvisualisering, animasjon og 3D som gir flate merkevarer dybde.',
      'svc.3d.wip': 'Work in progress',
      'svc.3d.wipTitle': 'Vi bygger dette akkurat nå',
      'svc.3d.wipText': '3D er en tjeneste vi utvikler og vil tilby i fremtiden – produktvisualisering, animasjon og modeller som løfter merkevaren fra flate bilder til noe du nesten kan ta på. Vil du være blant de første som får prøve det?',
      'svc.3d.cta': 'Meld interesse',

      'proj.title': 'Utvalgt arbeid',
      'proj1.meta': 'Grafisk design · 2026',
      'proj1.title': 'ARKPRO',
      'proj.soon': 'Flere prosjekter er på vei. Vi er et ungt studio – dette er bare starten.',
      'proj.view': 'Se prosjektet ↗',
      'proj.back': 'Alle prosjekter',

      'arkpro.title': 'ARKPRO',
      'arkpro.tagline': 'En skreddersydd nettside og visuell profil for et selskap som bygger med presisjon.',
      'arkpro.lede': 'ARKPRO trengte et digitalt ansikt like solid som arbeidet de leverer. Vi bygde en rask, håndkodet nettside med en tydelig visuell profil – fra første skisse til lansering.',
      'arkpro.p1': 'Vi startet med å forstå hvem ARKPRO er og hvem de snakker til. Deretter formet vi en nettside som er enkel å navigere, lynrask å laste og bygget for å bli funnet i søk.',
      'arkpro.f1n': '2026', 'arkpro.f1l': 'År',
      'arkpro.f2n': 'Nettside', 'arkpro.f2l': 'Leveranse',
      'arkpro.f3n': 'SEO', 'arkpro.f3l': '+ Profil',
      'arkpro.workTitle': 'Hva vi gjorde',
      'arkpro.w1t': 'Visuell profil',
      'arkpro.w1d': 'Farger, typografi og en tydelig tone som skiller ARKPRO fra mengden.',
      'arkpro.w2t': 'Skreddersydd nettside',
      'arkpro.w2d': 'Håndkodet fra bunnen, ingen mal. Rask, ryddig og bygget rundt det ARKPRO faktisk trenger.',
      'arkpro.w3t': 'Synlig i søk',
      'arkpro.w3d': 'Teknisk SEO og struktur som gjør at riktige kunder finner ARKPRO på nett.',

      'ceo.eyebrow': 'Personen bak',
      'ceo.lede': 'TYPOS sitt eneste medlem – og din direkte kontakt fra første skisse til siste pixel.',
      'ceo.name': 'Håkon Barstad',
      'ceo.role': 'Grunnlegger & designer',
      'ceo.alt': 'Portrett av grunnleggeren av Typos',

      'about.eyebrow': 'Om oss',
      'about.lede': 'Typos er et grafisk designstudio i oppstart. Vi tror de beste ideene ofte begynner som en feil.',
      'about.p1': 'Navnet vårt er en spøk vi mener alvor med. En typo er en feil – men i design er det ofte den lille feilen, det uventede valget, som gjør at noe fester seg. Vi jakter på de feilene med vilje.',
      'about.p2': 'Vi er små, ferske og selektive. Det betyr at du snakker direkte med personen som faktisk lager arbeidet, fra første skisse til siste pixel.',
      'about.stat1n': '2025', 'about.stat1l': 'Grunnlagt',
      'about.stat2n': '3', 'about.stat2l': 'Tjenester',
      'about.stat3n': '1:1', 'about.stat3l': 'Du snakker med designeren',

      'cta.sub': 'Har du et prosjekt?',
      'cta.line': 'La oss prate',

      'contact.eyebrow': 'Kontakt',
      'contact.heading': 'Ta kontakt',
      'contact.intro': 'Fortell oss kort hva du trenger, så tar vi det derfra.',
      'form.name': 'Navn', 'form.email': 'E-post',
      'form.subject': 'Hva gjelder det?', 'form.message': 'Melding',
      'form.send': 'Send melding', 'form.note': 'Vi svarer som regel innen en dag.',
      'form.sending': 'Sender …',
      'form.ok': 'Takk! Meldingen er sendt – vi tar kontakt snart.',
      'form.err': 'Noe gikk galt. Prøv igjen, eller send e-post direkte.',
      'contact.cEmail': 'E-post', 'contact.cPhone': 'Telefon',
      'contact.cStudio': 'Studio', 'contact.cSocial': 'Sosialt',

      'foot.contact': 'Kontakt', 'foot.menu': 'Meny', 'foot.social': 'Følg oss',
      'foot.rights': '© 2025 Typos · Grafisk design',
      'foot.made': 'Laget med vilje i Sandnes'
    },
    en: {
      'title.home': 'Typos — Graphic design studio',
      'title.services': 'Services — Typos',
      'title.projects': 'Projects — Typos',
      'title.about': 'About — Typos',
      'title.contact': 'Contact — Typos',
      'title.project': 'ARKPRO — Project — Typos',

      'nav.menu': 'Menu', 'nav.close': 'Close',
      'nav.home': 'Home', 'nav.services': 'Services',
      'nav.projects': 'Projects', 'nav.about': 'About', 'nav.contact': 'Contact',

      'contact.label': 'Contact', 'social.label': 'Follow', 'studio.label': 'Studio',
      'studio.addr': 'Sandnes, Norway',

      'home.eyebrow': 'Graphic design studio — Sandnes',
      'home.kineticPre': 'We make',
      'home.heroText': 'We take design seriously — and ourselves a little less. Custom websites, with optimization and 3D for brands that want to be noticed.',
      'home.scroll': 'Scroll',

      'svc.title': 'What we do best',
      'svc.web.t': 'Custom websites',
      'svc.web.d': 'Hand-coded, fast websites built from scratch — not templates. Design, build and launch.',
      'svc.seo.t': 'Search engine optimization',
      'svc.seo.d': 'Technical SEO, content and structure so people actually find you.',
      'svc.3d.t': '3D models',
      'svc.3d.d': 'Product visualisation, animation and 3D that give flat brands depth.',
      'svc.intro': 'What we specialise in.',
      'svc.pageLede': 'Three things done properly, instead of ten done halfway.',
      'svc.soonTag': 'Soon',

      'svc.web.lede': 'A website is not a template you fill in. It is your brand, built from scratch — exactly the way you want it.',
      'svc.web.s1t': 'Exactly the way you want it',
      'svc.web.s1d': 'We custom-build every website from the ground up — no ready-made templates, no "close enough". You tell us how you picture it, we design and code it precisely there. The result is unique to you, not reused from a hundred others.',
      'svc.web.s2t': 'Much cheaper than an agency',
      'svc.web.s2d': 'We are a small, lean studio with no expensive middlemen. That makes building a website with Typos far cheaper than at a traditional design agency — you pay for the work, not for a big office.',
      'svc.web.s3t': 'We listen — and we care about quality',
      'svc.web.s3d': 'You talk directly to the person actually making the website. We listen to what you need, and we do not deliver until the details are right. Quality is not an add-on here — it is the whole point.',
      'svc.web.cta': 'Get your website built',

      'svc.seo.lede': 'The finest website is worthless if nobody finds it. We make sure people actually see your website.',
      'svc.seo.s1t': 'We make people actually see your website',
      'svc.seo.s1d': 'We build your website so it shows up when your customers search. The right structure, the right words and fast loading make you found by those looking for exactly what you offer.',
      'svc.seo.s2t': 'Technique Google likes',
      'svc.seo.s2d': 'Clean code, mobile-friendliness, speed and proper markup. We handle the technical side under the hood that decides how high you land in search results.',
      'svc.seo.s3t': 'Content that answers what people ask',
      'svc.seo.s3d': 'We help you say the right thing the right way, so both the search engines and the humans understand why they should choose you.',
      'svc.seo.cta': 'Let people find you',

      'svc.3d.lede': 'Product visualisation, animation and 3D that give flat brands depth.',
      'svc.3d.wip': 'Work in progress',
      'svc.3d.wipTitle': 'We are building this right now',
      'svc.3d.wipText': '3D is a service we are developing and will offer in the future — product visualisation, animation and models that lift the brand from flat images to something you can almost touch. Want to be among the first to try it?',
      'svc.3d.cta': 'Register interest',

      'proj.title': 'Selected work',
      'proj1.meta': 'Graphic design · 2026',
      'proj1.title': 'ARKPRO',
      'proj.soon': 'More projects on the way. We\u2019re a young studio — this is just the start.',

      'proj.view': 'View project ↗',
      'proj.back': 'All projects',

      'arkpro.title': 'ARKPRO',
      'arkpro.tagline': 'A custom website and visual identity for a company that builds with precision.',
      'arkpro.lede': 'ARKPRO needed a digital face as solid as the work they deliver. We built a fast, hand-coded website with a clear visual identity — from first sketch to launch.',
      'arkpro.p1': 'We started by understanding who ARKPRO is and who they speak to. Then we shaped a website that is easy to navigate, lightning-fast to load and built to be found in search.',
      'arkpro.f1n': '2026', 'arkpro.f1l': 'Year',
      'arkpro.f2n': 'Website', 'arkpro.f2l': 'Delivery',
      'arkpro.f3n': 'SEO', 'arkpro.f3l': '+ Identity',
      'arkpro.workTitle': 'What we did',
      'arkpro.w1t': 'Visual identity',
      'arkpro.w1d': 'Colours, typography and a clear tone that sets ARKPRO apart from the crowd.',
      'arkpro.w2t': 'Custom website',
      'arkpro.w2d': 'Hand-coded from scratch, no template. Fast, tidy and built around what ARKPRO actually needs.',
      'arkpro.w3t': 'Visible in search',
      'arkpro.w3d': 'Technical SEO and structure that make the right customers find ARKPRO online.',

      'ceo.eyebrow': 'The person behind it',
      'ceo.lede': 'TYPOS only member — and your direct contact from first sketch to final pixel.',
      'ceo.name': 'Håkon Barstad',
      'ceo.role': 'Founder & designer',
      'ceo.alt': 'Portrait of the founder of Typos',

      'about.eyebrow': 'About',
      'about.lede': 'Typos is a graphic design studio just getting started. We think the best ideas often begin as a mistake.',
      'about.p1': 'Our name is a joke we mean seriously. A typo is an error — but in design it\u2019s often the small mistake, the unexpected choice, that makes something stick. We chase those mistakes on purpose.',
      'about.p2': 'We\u2019re small, new and selective. That means you talk directly to the person actually making the work, from first sketch to final pixel.',
      'about.stat1n': '2025', 'about.stat1l': 'Founded',
      'about.stat2n': '3', 'about.stat2l': 'Services',
      'about.stat3n': '1:1', 'about.stat3l': 'You talk to the designer',

      'cta.sub': 'Got a project?',
      'cta.line': 'Let\u2019s talk',

      'contact.eyebrow': 'Contact',
      'contact.heading': 'Let\u2019s grab a coffee.',
      'contact.intro': 'Tell us briefly what you need and we\u2019ll take it from there.',
      'form.name': 'Name', 'form.email': 'Email',
      'form.subject': 'What\u2019s it about?', 'form.message': 'Message',
      'form.send': 'Send message', 'form.note': 'We usually reply within a day.',
      'form.sending': 'Sending …',
      'form.ok': 'Thanks! Your message is on its way — we\u2019ll be in touch soon.',
      'form.err': 'Something went wrong. Try again, or email us directly.',
      'contact.cEmail': 'Email', 'contact.cPhone': 'Phone',
      'contact.cStudio': 'Studio', 'contact.cSocial': 'Social',

      'foot.contact': 'Contact', 'foot.menu': 'Menu', 'foot.social': 'Follow',
      'foot.rights': '© 2025 Typos · Graphic design',
      'foot.made': 'Made on purpose in Sandnes'
    }
  };

  var ROTATOR = {
    no: [['design', 'identitet'], ['Kaos', 'Struktur'], ['Kvantitet', 'Kvalitet']],
    en: [['design', 'identity'], ['chaos', 'structure'], ['quantity', 'quality']]
  };

  var lang = store.get('typos-lang') || 'no';

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || (I18N.no[key]) || '';
  }

  function applyLang() {
    root.setAttribute('lang', lang);
    document.title = t('title.' + page) || document.title;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (I18N[lang][k] != null) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (I18N[lang][k] != null) el.setAttribute('placeholder', I18N[lang][k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      if (I18N[lang][k] != null) el.setAttribute('alt', I18N[lang][k]);
    });

    document.querySelectorAll('.lang-opt').forEach(function (o) {
      o.classList.toggle('is-active', o.getAttribute('data-lang') === lang);
    });
  }

  /* -----------------------------------------------------
     2) Tema
  ----------------------------------------------------- */
  var savedTheme = store.get('typos-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  function bindTheme() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    function sync() {
      btn.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark');
    }
    sync();
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.set('typos-theme', next);
      sync();
    });
  }

  /* -----------------------------------------------------
     3) Språk-knapp
  ----------------------------------------------------- */
  function bindLang() {
    var btn = document.getElementById('langToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      lang = lang === 'no' ? 'en' : 'no';
      store.set('typos-lang', lang);
      applyLang();
      restartRotator();
    });
  }

  /* -----------------------------------------------------
     4) Overlay-meny
  ----------------------------------------------------- */
  function bindMenu() {
    var btn = document.getElementById('menuBtn');
    var nav = document.getElementById('overlayMenu');
    var close = document.getElementById('menuClose');
    if (!btn || !nav) return;
    var links = nav.querySelectorAll('.overlay-nav a');
    links.forEach(function (a, i) { a.style.setProperty('--d', (i * 70 + 120) + 'ms'); });

    function open() {
      nav.classList.add('is-open');
      nav.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      body.style.overflow = 'hidden';
    }
    function shut() {
      nav.classList.remove('is-open');
      nav.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      body.style.overflow = '';
    }
    btn.addEventListener('click', open);
    if (close) close.addEventListener('click', shut);
    nav.querySelectorAll('.overlay-nav a').forEach(function (a) {
      a.addEventListener('click', shut);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) shut();
    });
  }

  /* -----------------------------------------------------
     5) Scroll-avsløring
  ----------------------------------------------------- */
  function bindReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el, i) {
      if (!el.style.getPropertyValue('--rd')) el.style.setProperty('--rd', (i % 5) * 60 + 'ms');
      io.observe(el);
    });
  }

  /* -----------------------------------------------------
     5b) Mørk sone: Tjenester-seksjonen mørkner gradvis i takt
         med scroll. Vi regner en progresjon 0→1 ut fra hvor
         seksjonen står i viewporten og skriver den til --p,
         som CSS bruker til å mikse lys/mørk palett.
  ----------------------------------------------------- */
  function bindDarkZone() {
    var zone = document.getElementById('tjenester');
    if (!zone) return;

    var fade = 0.55;            // hvor stor del av viewporten inn-/ut-toningen bruker
    var ticking = false;

    function update() {
      ticking = false;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      var r = zone.getBoundingClientRect();
      // toner inn når seksjonen kommer opp nedenfra, ut når den forlater toppen
      var pIn  = (vh - r.top) / (vh * fade);
      var pOut = r.bottom / (vh * fade);
      var p = Math.max(0, Math.min(1, Math.min(pIn, pOut)));
      zone.style.setProperty('--p', p.toFixed(3));
    }

    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* -----------------------------------------------------
     6) Hero-rotator: skriver en typo, stryker den ut, retter
  ----------------------------------------------------- */
  var rotTimer = null;
  function restartRotator() {
    var el = document.querySelector('.rotator');
    if (!el) return;
    if (rotTimer) { clearTimeout(rotTimer); rotTimer = null; }
    var pairs = ROTATOR[lang] || ROTATOR.no;
    var i = 0;

    if (reduce) { el.textContent = pairs[0][1]; el.classList.remove('is-typo'); return; }

    function step() {
      var pair = pairs[i % pairs.length];
      // 1: vis "feilen" rød + gjennomstreket
      el.textContent = pair[0];
      el.classList.add('is-typo');
      rotTimer = setTimeout(function () {
        // 2: rett den
        el.classList.remove('is-typo');
        el.textContent = pair[1];
        rotTimer = setTimeout(function () {
          i++;
          step();
        }, 1700);
      }, 850);
    }
    step();
  }

  /* -----------------------------------------------------
     7) INTRO — "siden bygger seg selv" (kun forsiden)
  ----------------------------------------------------- */
  function runBuild(done) {
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-build]'));
    els.sort(function (a, b) {
      return (+a.getAttribute('data-build')) - (+b.getAttribute('data-build'));
    });

    // gå rått: legg .raw på alle, vis så body
    els.forEach(function (el) { el.classList.add('raw'); });
    showBody();

    var log = document.getElementById('buildlog');
    var rules = [
      'reset.css', 'grid.css', 'header.css', 'type/bricolage.woff2',
      'wordmark.css', 'color/ink-blue', 'motion.css', 'typos.ready'
    ];

    function logline(txt, ok) {
      if (!log) return;
      var row = document.createElement('div');
      row.innerHTML = ok
        ? '<b>›</b> ' + txt + ' <span class="ok">✓</span>'
        : '<b>›</b> ' + txt;
      log.appendChild(row);
    }

    var i = 0, stepMs = 360, killed = false;
    var wmFonts = ['wm-f1', 'wm-f2'];

    function clearWmFonts(el) {
      wmFonts.forEach(function (f) { el.classList.remove(f); });
    }

    function finish() {
      if (killed) return; killed = true;
      els.forEach(function (el) { el.classList.remove('raw'); clearWmFonts(el); });
      if (log) { log.classList.add('is-done'); }
      done();
    }

    // wordmarken bygges gjennom 4 rå fonter (én og én) før den får sin egen
    function buildWordmark(el, after) {
      var k = 0;
      (function step() {
        if (killed) { after(); return; }
        clearWmFonts(el);
        if (k < wmFonts.length) {
          el.classList.add(wmFonts[k]);   // beholder .raw -> rå look, men ny font
          k++;
          setTimeout(step, 360);
        } else {
          el.classList.remove('raw');
          el.classList.add('just-built');
          after();
        }
      })();
    }

    function tick() {
      if (killed) return;
      if (i >= els.length) {
        logline(rules[Math.min(i, rules.length - 1)] || 'typos.ready', true);
        setTimeout(finish, 620);
        return;
      }
      var el = els[i];
      var next = function () {
        logline(rules[i] || ('block-' + i + '.css'), true);
        i++;
        setTimeout(tick, stepMs);
      };
      if (el.classList.contains('wordmark')) {
        buildWordmark(el, next);
        return;
      }
      el.classList.remove('raw');
      el.classList.add('just-built');
      next();
    }

    // hopp over ved interaksjon
    function skip() {
      if (killed) return;
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchstart', skip);
      window.removeEventListener('keydown', skip);
      finish();
    }
    window.addEventListener('wheel', skip, { passive: true });
    window.addEventListener('touchstart', skip, { passive: true });
    window.addEventListener('keydown', skip);

    setTimeout(tick, 480);
  }

  /* -----------------------------------------------------
     8) Kontaktskjema (Formspree)
  ----------------------------------------------------- */
  function bindForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) { status.className = 'form-status'; status.textContent = t('form.sending'); }
      var action = form.getAttribute('action') || '';
      if (action.indexOf('FORM_ID') !== -1 || !action) {
        // Formspree ikke konfigurert ennå
        if (status) { status.className = 'form-status err'; status.textContent = t('form.err'); }
        return;
      }
      fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (r) {
        if (r.ok) {
          form.reset();
          if (status) { status.className = 'form-status ok'; status.textContent = t('form.ok'); }
        } else {
          if (status) { status.className = 'form-status err'; status.textContent = t('form.err'); }
        }
      }).catch(function () {
        if (status) { status.className = 'form-status err'; status.textContent = t('form.err'); }
      });
    });
  }

  /* -----------------------------------------------------
     Init
  ----------------------------------------------------- */
  function init() {
    applyLang();
    bindTheme();
    bindLang();
    bindMenu();
    bindForm();

    var doRest = function () { bindReveal(); bindDarkZone(); restartRotator(); };

    if (page === 'home' && root.classList.contains('booting') && !reduce) {
      runBuild(doRest);
    } else {
      showBody();
      doRest();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // sikkerhetsnett: vis body uansett etter 1.6s
  setTimeout(showBody, 1600);
})();
