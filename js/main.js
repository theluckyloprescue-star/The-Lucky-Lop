/* =========================================================
   THE LUCKY LOP — SITE-WIDE JAVASCRIPT
   Handles: mobile nav menu, footer year, gallery filter + lightbox,
   and loading the Donorbox form only when it's needed.
   Include this file (via <script src="js/main.js">) on every page.
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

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

});
