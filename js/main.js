/* =========================================================
   THE LUCKY LOP — SITE-WIDE JAVASCRIPT
   Handles: mobile nav menu, footer year, gallery filter + lightbox,
   and loading the Donorbox form only when it's needed.
   Include this file (via <script src="js/main.js">) on every page.
   ========================================================= */

// ===== CLEAN ADDRESSES =====
// Pages live at /about, /rabbits etc. Old links ending in .html still work
// (GitHub Pages serves the same file either way); this just tidies the
// address bar so people see and share the clean version. Search engines
// are pointed at the clean address by each page's canonical tag.
(function () {
  var p = window.location.pathname;
  var clean = p.replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '');
  if (clean !== p && window.history && window.history.replaceState) {
    window.history.replaceState(null, '', clean + window.location.search + window.location.hash);
  }
})();

// ===== RABBIT CARE: old links to sections of the single-page guide =====
// The care guide used to be one long page (rabbit-care#diet etc.). Those
// sections are now separate pages, so send old links to the right one.
(function () {
  if (!/\/rabbit-care(\.html)?$/.test(window.location.pathname)) return;
  var moved = {
    housing: 'housing', diet: 'diet', food: 'can-rabbits-eat', company: 'companionship',
    behaviour: 'behaviour', health: 'health', vaccinations: 'vaccinations', neutering: 'neutering',
    vet: 'health#emergency', checks: 'health#health-checks'
  };
  var target = moved[window.location.hash.slice(1)];
  if (target) window.location.replace('rabbit-care/' + target);
})();

// ===== REVIEW MODE =====
// Add ?review to a page address to highlight new wording that still needs
// checking (anything marked data-review). Does nothing for normal visitors.
if (/[?&]review\b/.test(window.location.search)) document.documentElement.classList.add('review-mode');

document.addEventListener('DOMContentLoaded', function () {

  // ===== VISITOR STATISTICS (GoatCounter: no cookies, no personal data) =====
  // To switch statistics on, put your GoatCounter code between the quotes,
  // e.g. 'theluckylop' if your dashboard is https://theluckylop.goatcounter.com
  // Leave it empty ('') to keep statistics switched off.
  var GOATCOUNTER_CODE = '';
  if (GOATCOUNTER_CODE) {
    // count clicks on the buttons that matter most (shown under "Events" in GoatCounter)
    var track = function (sel, name) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (!el.hasAttribute('data-goatcounter-click')) {
          el.setAttribute('data-goatcounter-click', typeof name === 'function' ? name(el) : name);
        }
      });
    };
    track('a[data-enquire]', function (el) { return 'adoption-enquiry' + (el.getAttribute('data-enquire') ? ': ' + el.getAttribute('data-enquire') : ''); });
    track('.sp-rabbit[data-rabbit]', function (el) { return 'sponsor-choose: ' + el.getAttribute('data-rabbit'); });
    track('[data-tier]', function (el) { return 'sponsor-tier: ' + el.getAttribute('data-tier'); });
    track('a[href*="donate.stripe.com"]', 'donate-stripe');
    track('a[href*="donorbox.org"]', 'donate-donorbox');
    track('a[href*="amazon.co.uk/hz/wishlist"]', 'amazon-wishlist');
    track('a[href^="mailto:"]', 'email');
    track('a[href^="tel:"]', 'phone');
    track('a[href*="facebook.com"]', 'facebook');
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
    document.body.appendChild(gc);
    // show the privacy-page paragraph about statistics only while they're switched on
    document.querySelectorAll('[data-if-analytics]').forEach(function (el) { el.hidden = false; });
  }


  /* ---- mobile nav toggle ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    // close menu after a link is tapped (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Donorbox form: load its script only when the form is nearly on screen ----
     The Donorbox widget pulls in a lot of third-party code (payments, captcha etc.),
     so we wait until the visitor scrolls near it or taps a link to it. */
  var dbox = document.querySelector('dbox-widget');
  if (dbox) {
    var dboxLoaded = false;
    var loadDonorbox = function () {
      if (dboxLoaded) return;
      dboxLoaded = true;
      var sc = document.createElement('script');
      sc.type = 'module';
      sc.src = 'https://donorbox.org/widgets.js';
      document.body.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { loadDonorbox(); io.disconnect(); }
      }, { rootMargin: '1200px 0px' });
      io.observe(dbox);
    } else {
      loadDonorbox();
    }
    document.querySelectorAll('a[href="#donate"], a[href="#sponsor"]').forEach(function (link) {
      link.addEventListener('click', loadDonorbox);
    });
  }

  /* ---- time-limited notices ----
     Anything with data-show-until="YYYY-MM-DD" disappears automatically
     after that date, so seasonal notices never go stale. */
  document.querySelectorAll('[data-show-until]').forEach(function (el) {
    var until = new Date(el.getAttribute('data-show-until') + 'T23:59:59');
    if (!isNaN(until) && new Date() > until) { el.remove(); }
  });

  /* ---- home page: "looking for homes" and "latest news" ----
     These copy the cards straight from rabbits.html and blog.html, so you only
     ever have to update those pages and the home page keeps itself up to date. */
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    }).replace(/\s+/g, ' ').trim();
  }
  var homeRabbits = document.getElementById('home-rabbits');
  if (homeRabbits && window.fetch && window.DOMParser) {
    fetch('rabbits.html').then(function (r) { return r.text(); }).then(function (htmlText) {
      var doc = new DOMParser().parseFromString(htmlText, 'text/html');
      var cards = doc.querySelectorAll('main .grid .card');
      if (!cards.length) return;
      var out = [];
      // skip rabbits marked as adopted, then show up to 4
      cards = Array.prototype.filter.call(cards, function (c) { return !c.querySelector('.status-adopted'); });
      cards.slice(0, 4).forEach(function (card) {
        var img = card.querySelector('img');
        var name = card.querySelector('h3');
        var tags = card.querySelectorAll('.status-tag');
        // show the rabbit's short story/description: the first line that isn't a labelled fact
        var allFacts = card.querySelectorAll('.rabbit-facts');
        var facts = null;
        Array.prototype.some.call(allFacts, function (p) {
          if (!p.querySelector('b')) { facts = p; return true; }
          return false;
        });
        if (!facts) {
          Array.prototype.some.call(allFacts, function (p) {
            if (!/^\s*(Age|Bonding)\s*:/i.test(p.textContent)) { facts = p; return true; }
            return false;
          });
        }
        var ageLine = allFacts.length ? allFacts[0] : null;
        var tagHtml = Array.prototype.map.call(tags, function (t) {
          return '<span class="' + esc(t.className) + '">' + esc(t.textContent) + '</span>';
        }).join(' ');
        out.push(
          '<a class="lp-rabbit" href="rabbits">' +
            (img ? '<img src="' + esc(img.getAttribute('src')) + '" alt="' + esc(img.getAttribute('alt')) + '" loading="lazy">' : '') +
            '<span class="lp-rabbit-body">' +
              '<span class="lp-rabbit-tags">' + tagHtml + '</span>' +
              '<span class="lp-rabbit-name">' + esc(name ? name.textContent : '') + '</span>' +
              (ageLine ? '<span class="lp-rabbit-age">' + esc(ageLine.textContent) + '</span>' : '') +
              (facts && facts !== ageLine ? '<span class="lp-rabbit-facts">' + esc(facts.textContent) + '</span>' : '') +
            '</span>' +
          '</a>'
        );
      });
      homeRabbits.innerHTML = out.join('');
    }).catch(function () { /* keep the fallback link that is already on the page */ });
  }

  var homeNews = document.getElementById('home-news');
  if (homeNews && window.fetch && window.DOMParser) {
    fetch('blog.html').then(function (r) { return r.text(); }).then(function (htmlText) {
      var doc = new DOMParser().parseFromString(htmlText, 'text/html');
      var cards = doc.querySelectorAll('main .grid .card');
      if (!cards.length) return;
      var out = [];
      Array.prototype.slice.call(cards, 0, 3).forEach(function (card) {
        var img = card.querySelector('img');
        var title = card.querySelector('h3');
        var date = card.querySelector('.post-meta');
        var link = card.querySelector('a[href]');
        if (!link) return;
        out.push(
          '<a class="lp-news" href="' + esc(link.getAttribute('href')) + '">' +
            (img ? '<img src="' + esc(img.getAttribute('src')) + '" alt="" loading="lazy">' : '') +
            '<span class="lp-news-body">' +
              (date ? '<span class="post-meta">' + esc(date.textContent) + '</span>' : '') +
              '<span class="lp-news-title">' + esc(title ? title.textContent : 'Read more') + '</span>' +
            '</span>' +
          '</a>'
        );
      });
      homeNews.innerHTML = out.join('');
    }).catch(function () { /* keep the fallback link */ });
  }

  /* ---- footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---- gallery filter (only runs if filter buttons exist) ---- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');
  if (filterButtons.length && galleryItems.length) {
    // hide any filter button that has no photos yet (it reappears automatically
    // as soon as a photo with that category is added to the gallery list)
    filterButtons.forEach(function (btn) {
      var cat = btn.getAttribute('data-filter');
      if (cat === 'all') return;
      var hasPhotos = Array.prototype.some.call(galleryItems, function (item) {
        return item.getAttribute('data-category') === cat;
      });
      if (!hasPhotos) { btn.hidden = true; }
    });
    // if only "All" is left, the filter bar isn't needed
    var visibleFilters = Array.prototype.filter.call(filterButtons, function (b) { return !b.hidden; });
    if (visibleFilters.length <= 1 && filterButtons[0].parentElement) {
      filterButtons[0].parentElement.hidden = true;
    }
    filterButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        var category = btn.getAttribute('data-filter');
        galleryItems.forEach(function (item) {
          var show = category === 'all' || item.getAttribute('data-category') === category;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ---- lightbox (only runs if a gallery exists on the page) ---- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox && galleryItems.length) {
    var lightboxImg = lightbox.querySelector('img');
    var lightboxCaption = lightbox.querySelector('.lightbox-caption');
    var closeBtn = lightbox.querySelector('.lightbox-close');
    var prevBtn = lightbox.querySelector('.lightbox-prev');
    var nextBtn = lightbox.querySelector('.lightbox-next');
    var visibleItems = [];
    var currentIndex = 0;
    var lastFocused = null;

    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Photo viewer');

    function refreshVisibleItems() {
      visibleItems = Array.prototype.filter.call(galleryItems, function (item) {
        return item.style.display !== 'none';
      });
    }

    function openLightbox(item) {
      refreshVisibleItems();
      currentIndex = visibleItems.indexOf(item);
      showCurrent();
      lastFocused = document.activeElement;
      lightbox.classList.add('open');
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      if (lastFocused && lastFocused.focus) { lastFocused.focus(); }
    }

    function showCurrent() {
      var item = visibleItems[currentIndex];
      var img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || '';
      lightboxCaption.textContent = img.alt || '';
    }

    galleryItems.forEach(function (item) {
      // make each photo reachable and openable from the keyboard
      var img = item.querySelector('img');
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', 'Enlarge photo: ' + ((img && img.alt) || 'gallery photo'));
      item.addEventListener('click', function () { openLightbox(item); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(item); }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) { closeLightbox(); }
    });
    prevBtn.addEventListener('click', function () {
      currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
      showCurrent();
    });
    nextBtn.addEventListener('click', function () {
      currentIndex = (currentIndex + 1) % visibleItems.length;
      showCurrent();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') { closeLightbox(); }
      // keep keyboard focus inside the photo viewer while it is open
      if (e.key === 'Tab') {
        var focusables = [closeBtn, prevBtn, nextBtn];
        var i = focusables.indexOf(document.activeElement);
        e.preventDefault();
        var next = e.shiftKey ? (i <= 0 ? focusables.length - 1 : i - 1) : (i + 1) % focusables.length;
        focusables[next].focus();
      }
      if (e.key === 'ArrowLeft') { prevBtn.click(); }
      if (e.key === 'ArrowRight') { nextBtn.click(); }
    });
  }

  // ===== SPONSOR PAGE: choose a rabbit + tier =====
  // Remembers the rabbit a visitor picks (for this visit only), highlights it
  // and shows "You've chosen ..." under the grid.
  var rabbitBtns = document.querySelectorAll('.sp-rabbit[data-rabbit]');
  if (rabbitBtns.length) {
    var chosenBox = document.getElementById('sp-chosen');
    var store = {
      get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
    };
    var state = { rabbit: store.get('ll-rabbit'), tier: store.get('ll-tier'), amount: store.get('ll-amount') };

    var render = function () {
      rabbitBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-rabbit') === state.rabbit ? 'true' : 'false');
      });
      if (chosenBox) {
        if (state.rabbit) {
          chosenBox.innerHTML = 'You’ve chosen <strong>' + esc(state.rabbit) + '</strong> 🐰 Now <a href="#sponsor">pick your sponsorship</a>.';
          chosenBox.hidden = false;
        } else { chosenBox.hidden = true; }
      }
    };

    rabbitBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        state.rabbit = b.getAttribute('data-rabbit');
        store.set('ll-rabbit', state.rabbit);
        render();
        var target = document.getElementById('sponsor');
        if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      });
    });
    document.querySelectorAll('[data-tier]').forEach(function (a) {
      a.addEventListener('click', function () {
        state.tier = a.getAttribute('data-tier');
        state.amount = a.getAttribute('data-amount');
        store.set('ll-tier', state.tier);
        store.set('ll-amount', state.amount);
        render();
      });
    });
    render();
  }

  // ===== ADOPTION ENQUIRY BUTTONS =====
  // Any link with data-enquire="Rabbit name" opens an email to us with the
  // rabbit's name and a few helpful questions filled in. (If someone has no
  // email app, they can still use the contact page via the normal link.)
  document.querySelectorAll('a[data-enquire]').forEach(function (a) {
    var name = a.getAttribute('data-enquire').trim();
    var subject = name ? 'Adoption enquiry: ' + name : 'Adoption enquiry';
    var body = 'Hi Lucky Lop,\n\n' +
      (name ? "I'm interested in adopting " + name + '.' : "I'm interested in adopting a rabbit.") + '\n\n' +
      'My name:\n' +
      'Phone number:\n' +
      'Town / area:\n' +
      'About my home and where the rabbit(s) would live:\n' +
      'Other pets at home:\n' +
      'Rabbits I already have:\n' +
      'Anything else:\n';
    a.href = 'mailto:info@theluckylop.co.uk?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

});
