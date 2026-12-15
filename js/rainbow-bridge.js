/* =========================================================
   RAINBOW BRIDGE
   - rainbow-bridge.html: the memorial wall, the memorial pop-up,
     reporting, and the "Continue to payment" button.
   - rainbow-bridge/create.html: the form people fill in after paying.
   Settings live in js/rainbow-bridge-config.js.
   Everything people type is shown with textContent, never as HTML.
   ========================================================= */
(function () {
  'use strict';

  var cfg = window.RAINBOW_BRIDGE || {};
  var BASE = (cfg.supabaseUrl || '').replace(/\/+$/, '');
  var KEY = cfg.publishableKey || '';
  var READY = /^https:\/\/[a-z0-9.-]+$/i.test(BASE) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(BASE);
  READY = READY && !!KEY;
  var FN = BASE + '/functions/v1/';
  var PHOTO_URL = BASE + '/storage/v1/object/public/memorial-photos/';
  var PAGE = 12;
  var SELECT = 'id,rabbit_name,date_of_birth,date_of_passing,tribute,photo_path,published_at';
  var NOT_READY = 'Our Rainbow Bridge is being set up and will open soon. Thank you for your patience.';
  var OFFLINE = "We couldn't connect just now. Please check your internet connection and try again.";

  function $(id) { return document.getElementById(id); }
  function show(el, on) { if (el) el.hidden = !on; }

  // ---------- dates ----------
  function parseDay(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
  }
  function fmt(s, short) {
    var d = parseDay(s);
    return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: short ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' }) : '';
  }
  function datesText(m, short) {
    var b = fmt(m.date_of_birth, short), p = fmt(m.date_of_passing, short);
    if (b && p) return b + ' – ' + p;
    if (b) return 'Born ' + b;
    if (p) return 'Passed away ' + p;
    return '';
  }
  function todayLocal() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  // ---------- network ----------
  function readRest(query) {
    return fetch(BASE + '/rest/v1/memorials?' + query, { headers: { apikey: KEY, Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  }
  function callFn(name, opts) {
    return fetch(FN + name, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) { body._status = r.status; return body; });
    });
  }
  function postJson(name, data) {
    return callFn(name, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  }

  // =========================================================
  // SHARING
  // Each published memorial gets its own page, /rainbow-bridge/m/<id>, made by
  // .github/scripts/build_memorial_pages.py, so the rabbit's photo shows when
  // the link is shared. A brand-new memorial's page takes a minute or two.
  // =========================================================
  var SHARE_ORIGIN = /(^|\.)theluckylop\.co\.uk$/.test(location.hostname) ? 'https://theluckylop.co.uk' : location.origin;
  function sharePageUrl(id) { return SHARE_ORIGIN + '/rainbow-bridge/m/' + id; }
  function shareReady(id) {
    return fetch('/rainbow-bridge/m/' + encodeURIComponent(id) + '?check=' + Date.now(), { method: 'HEAD', cache: 'no-store' })
      .then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  function countShare(kind) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'rainbow-bridge: share ' + kind, title: 'Share a memorial', event: true }); } catch (e) { /* statistics are optional */ }
  }
  var shareRun = 0;
  /** Fills box with share buttons for one memorial. ready: the share page is known to exist. */
  function buildShare(box, id, name, ready) {
    var run = ++shareRun;
    box.innerHTML = '';
    var h = document.createElement('p');
    h.className = 'rb-share-title';
    h.textContent = 'Share ' + name + "'s memorial";
    box.appendChild(h);
    var status = document.createElement('p');
    status.className = 'rb-small';
    status.setAttribute('role', 'status');
    box.appendChild(status);
    var tries = 0;

    function buttons() {
      var url = sharePageUrl(id);
      var text = 'In memory of ' + name + ', on The Lucky Lop\u2019s Rainbow Bridge';
      status.textContent = '';
      var row = document.createElement('div');
      row.className = 'rb-share-buttons';
      function link(label, href, kind) {
        var a = document.createElement('a');
        a.className = 'sp-btn alt rb-share-btn';
        a.href = href; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = label;
        a.addEventListener('click', function () { countShare(kind); });
        row.appendChild(a);
      }
      if (navigator.share) {
        var native = document.createElement('button');
        native.type = 'button';
        native.className = 'sp-btn rb-share-btn';
        native.textContent = 'Share';
        native.addEventListener('click', function () {
          countShare('device');
          navigator.share({ title: 'In memory of ' + name, text: text, url: url }).catch(function () {});
        });
        row.appendChild(native);
      }
      link('Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), 'facebook');
      link('WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), 'whatsapp');
      var copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'sp-btn alt rb-share-btn';
      copy.textContent = 'Copy link';
      copy.addEventListener('click', function () {
        countShare('copy');
        var done = function () { copy.textContent = 'Link copied'; status.textContent = 'Link copied. You can paste it anywhere.'; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link:', url); });
        else window.prompt('Copy this link:', url);
      });
      row.appendChild(copy);
      box.appendChild(row);
    }

    function check() {
      if (run !== shareRun || !document.contains(box)) return;
      shareReady(id).then(function (ok) {
        if (run !== shareRun || !document.contains(box)) return;
        if (ok) return buttons();
        if (++tries <= 40) {
          status.textContent = 'Getting the share link ready with ' + name + '\u2019s photo. This usually takes a minute or two\u2026';
          setTimeout(check, 15000);
        } else {
          status.textContent = 'The share link isn\u2019t ready yet. You can share this memorial later from our Rainbow Bridge page.';
        }
      });
    }
    if (ready) buttons(); else check();
  }
  function initSharePage() {
    document.querySelectorAll('[data-rb-share][data-id]').forEach(function (box) {
      buildShare(box, box.getAttribute('data-id'), box.getAttribute('data-name') || 'this rabbit', box.getAttribute('data-ready') === '1');
    });
  }

  // =========================================================
  // THE WALL (rainbow-bridge.html)
  // =========================================================
  function initWall() {
    var grid = $('rb-grid'), status = $('rb-status'), more = $('rb-more');
    var dialog = $('rb-dialog');
    var byId = {};
    var offset = 0;
    var current = null;
    var opener = null;

    // Back from a cancelled Stripe payment.
    var params = new URLSearchParams(location.search);
    if (params.get('checkout') === 'cancelled') {
      show($('rb-cancelled'), true);
      history.replaceState(null, '', location.pathname + location.hash);
    }

    if (!READY) {
      status.textContent = NOT_READY;
      var start = $('rb-start');
      if (start) start.innerHTML = '<p class="rb-notice">' + NOT_READY + '</p>';
      return;
    }

    function card(m) {
      byId[m.id] = m;
      var li = document.createElement('li');
      li.className = 'rb-card';
      li.id = 'memorial-' + m.id;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-haspopup', 'dialog');
      var img = document.createElement('img');
      img.src = PHOTO_URL + encodeURIComponent(m.photo_path);
      img.alt = 'Photo of ' + m.rabbit_name;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 400; img.height = 400;
      var body = document.createElement('span');
      body.className = 'rb-card-body';
      var name = document.createElement('span');
      name.className = 'rb-card-name';
      name.textContent = m.rabbit_name;
      body.appendChild(name);
      var dt = datesText(m, true);
      if (dt) {
        var d = document.createElement('span');
        d.className = 'rb-dates';
        d.textContent = dt;
        body.appendChild(d);
      }
      if (m.tribute) {
        var t = document.createElement('span');
        t.className = 'rb-card-tribute';
        t.textContent = m.tribute;
        body.appendChild(t);
      }
      var sr = document.createElement('span');
      sr.className = 'rb-hp';
      sr.textContent = ' (open memorial)';
      body.appendChild(sr);
      btn.appendChild(img);
      btn.appendChild(body);
      btn.addEventListener('click', function () { openMemorial(m, btn); });
      li.appendChild(btn);
      return li;
    }

    function loadMore() {
      more.disabled = true;
      more.textContent = 'Loading…';
      readRest('select=' + SELECT + '&order=published_at.desc,id.desc&limit=' + (PAGE + 1) + '&offset=' + offset)
        .then(function (rows) {
          var hasMore = rows.length > PAGE;
          rows.slice(0, PAGE).forEach(function (m) { grid.appendChild(card(m)); });
          offset += Math.min(rows.length, PAGE);
          status.textContent = offset === 0
            ? 'No memorials yet. You can be the first to remember your rabbit here.'
            : '';
          show(status, offset === 0);
          show(more, hasMore);
          more.disabled = false;
          more.textContent = 'Show more memorials';
        })
        .catch(function () {
          show(status, true);
          status.textContent = offset === 0 ? "Sorry, we couldn't load the memorials just now. Please refresh the page to try again." : OFFLINE;
          more.disabled = false;
          more.textContent = 'Try again';
        });
    }
    more.addEventListener('click', loadMore);
    loadMore();

    // ---------- the memorial pop-up ----------
    function openMemorial(m, from) {
      current = m;
      opener = from || null;
      var img = $('rb-d-photo');
      img.src = PHOTO_URL + encodeURIComponent(m.photo_path);
      img.alt = 'Photo of ' + m.rabbit_name;
      $('rb-d-name').textContent = m.rabbit_name;
      $('rb-d-dates').textContent = datesText(m, false);
      show($('rb-d-dates'), !!datesText(m, false));
      $('rb-d-tribute').textContent = m.tribute || '';
      show($('rb-d-tribute'), !!m.tribute);
      resetReport();
      buildShare($('rb-d-share'), m.id, m.rabbit_name, false);
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      history.replaceState(null, '', location.pathname + location.search + '#memorial-' + m.id);
      $('rb-close').focus();
    }
    function closeMemorial() {
      if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
    }
    dialog.addEventListener('close', function () {
      shareRun++; // stop checking whether a share link is ready
      history.replaceState(null, '', location.pathname + location.search);
      if (opener && document.contains(opener)) opener.focus();
    });
    $('rb-close').addEventListener('click', closeMemorial);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeMemorial(); });

    // Shared link straight to one memorial: /rainbow-bridge#memorial-<id>
    var hm = /^#memorial-([0-9a-f-]{36})$/.exec(location.hash);
    if (hm) {
      readRest('select=' + SELECT + '&id=eq.' + hm[1]).then(function (rows) {
        if (rows[0]) openMemorial(rows[0], null);
      }).catch(function () {});
    }

    // ---------- reporting ----------
    var toggle = $('rb-report-toggle'), form = $('rb-report'), msg = $('rb-report-msg');
    function resetReport() {
      form.reset();
      show(form, false);
      toggle.setAttribute('aria-expanded', 'false');
      msg.textContent = '';
      form.querySelector('button[type="submit"]').disabled = false;
    }
    toggle.addEventListener('click', function () {
      var open = form.hidden;
      show(form, open);
      toggle.setAttribute('aria-expanded', String(open));
      if (open) $('rb-report-reason').focus();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!current) return;
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      msg.textContent = 'Sending…';
      postJson('report-memorial', { id: current.id, reason: form.reason.value, website: form.website.value })
        .then(function (r) {
          if (r.ok) msg.textContent = "Thank you for letting us know. We'll take a look.";
          else { msg.textContent = r.error || OFFLINE; btn.disabled = false; }
        })
        .catch(function () { msg.textContent = OFFLINE; btn.disabled = false; });
    });

    // ---------- start a memorial: go to Stripe ----------
    var start = $('rb-start');
    start.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = start.querySelector('button[type="submit"]'), err = $('rb-start-error');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Taking you to payment…';
      show(err, false);
      postJson('create-checkout', { website: start.website.value })
        .then(function (r) {
          if (r.ok && r.url && /^https:\/\/checkout\.stripe\.com\//.test(r.url)) { location.href = r.url; return; }
          throw new Error(r.error || "Sorry, we couldn't start the payment. Please try again in a few minutes.");
        })
        .catch(function (x) {
          err.textContent = x && x.message && x.message !== 'Failed to fetch' ? x.message : OFFLINE;
          show(err, true);
          btn.disabled = false;
          btn.textContent = label;
        });
    });
  }

  // =========================================================
  // THE FORM (rainbow-bridge/create.html)
  // =========================================================
  function initCreate() {
    var state = $('rb-state'), form = $('rb-form');
    var token = null;
    var photoBlob = null;
    var tries = 0;

    function say(html, kind) {
      state.className = 'rb-notice' + (kind ? ' rb-' + kind : '');
      state.innerHTML = html;
      show(state, true);
    }
    var HELP = ' <a class="text-link" href="../contact">Get in touch</a> and we\'ll help.';

    if (!READY) { say(NOT_READY); return; }

    var params = new URLSearchParams(location.search);
    var sessionId = params.get('session_id');
    var urlToken = params.get('token');
    if (!sessionId && !urlToken) {
      say('This page is for adding your rabbit\'s details after paying. Please start from our <a class="text-link" href="../rainbow-bridge#create">Rainbow Bridge page</a>.');
      return;
    }

    function check() {
      var q = urlToken ? 'token=' + encodeURIComponent(urlToken) : 'session_id=' + encodeURIComponent(sessionId);
      callFn('memorial-form?' + q, { method: 'GET' })
        .then(function (r) {
          if (!r.ok) { say((r.error || "Sorry, something went wrong.") + HELP, 'error'); return; }
          if (r.state === 'awaiting_details') return showForm(r);
          if (r.state === 'published') {
            say('This memorial has already been published. <a class="text-link" href="../rainbow-bridge#memorial-' + encodeURIComponent(r.id) + '">See it on our Rainbow Bridge</a>.', 'ok');
            return;
          }
          if (r.state === 'processing') {
            if (++tries <= 24) {
              say('Your payment is still being confirmed by your bank. This page will update by itself, so please keep it open.');
              setTimeout(check, 5000);
            } else {
              say('Your payment is taking longer than usual to confirm. Please come back to this page later (you can bookmark it), or get in touch and we\'ll help.');
            }
            return;
          }
          if (r.state === 'unpaid') {
            say('We couldn\'t find a completed payment for this memorial, so it can\'t be added yet. You can <a class="text-link" href="../rainbow-bridge#create">try again</a>. If money has left your account, please <a class="text-link" href="../contact">get in touch</a> and we\'ll sort it out.', 'error');
            return;
          }
          say('This memorial is no longer available.' + HELP, 'error');
        })
        .catch(function () { say(OFFLINE + ' <a class="text-link" href="">Refresh the page</a>.', 'error'); });
    }

    function showForm(r) {
      token = r.token;
      // Swap the Stripe reference in the address bar for the memorial link, so a refresh or bookmark brings people back.
      history.replaceState(null, '', location.pathname + '?token=' + encodeURIComponent(token));
      show(state, false);
      $('rb-keep-link').textContent = 'Need to finish later? Bookmark this page and it will bring you back here.' +
        (r.emailed ? ' We\'ve also emailed you a link.' : '');
      show(form, true);
      $('rb-name').focus();
    }

    // ---------- form helpers ----------
    var today = todayLocal();
    $('rb-dob').max = today;
    $('rb-dop').max = today;
    var tribute = $('rb-tribute'), count = $('rb-count');
    function updateCount() { count.textContent = tribute.value.length + ' / 500'; }
    tribute.addEventListener('input', updateCount);
    updateCount();

    var input = $('rb-photo'), preview = $('rb-preview'), pickBtn = $('rb-photo-btn');
    input.addEventListener('change', function () {
      var f = input.files && input.files[0];
      photoBlob = null;
      show(preview, false);
      if (!f) return;
      var okType = /^image\/(jpeg|png|webp)$/.test(f.type) || /\.(jpe?g|png|webp)$/i.test(f.name);
      if (!okType) return photoError('Please choose a JPG, PNG or WebP photo.');
      if (f.size > 25 * 1024 * 1024) return photoError('That photo is too large. Please choose one under 25 MB.');
      pickBtn.textContent = 'Preparing photo…';
      preparePhoto(f).then(function (blob) {
        photoBlob = blob;
        if (preview.src) URL.revokeObjectURL(preview.src);
        preview.src = URL.createObjectURL(blob);
        show(preview, true);
        pickBtn.textContent = 'Choose a different photo';
        clearErrors();
      }).catch(function (e) { photoError(e.message); });
    });
    function photoError(text) {
      input.value = '';
      pickBtn.textContent = 'Choose a photo';
      showErrors([text]);
    }

    /** Resizes to at most 1600px and re-saves as JPEG. This also drops hidden data such as GPS location. */
    function preparePhoto(file) {
      return new Promise(function (resolve, reject) {
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          URL.revokeObjectURL(url);
          var w = img.naturalWidth, h = img.naturalHeight;
          if (w < 200 || h < 200) return reject(new Error('That photo is too small. Please choose one at least 200 pixels wide and tall.'));
          var scale = Math.min(1, 1600 / Math.max(w, h));
          var c = document.createElement('canvas');
          c.width = Math.round(w * scale); c.height = Math.round(h * scale);
          var ctx = c.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          c.toBlob(function (blob) {
            if (blob && blob.size <= 5 * 1024 * 1024) return resolve(blob);
            if (file.size <= 5 * 1024 * 1024) return resolve(file);
            reject(new Error('Sorry, we couldn\'t prepare that photo. Please try a different one.'));
          }, 'image/jpeg', 0.88);
        };
        img.onerror = function () {
          URL.revokeObjectURL(url);
          reject(new Error('That photo couldn\'t be opened. Please choose a JPG, PNG or WebP photo.'));
        };
        img.src = url;
      });
    }

    var errBox = $('rb-errors');
    function showErrors(list) {
      errBox.innerHTML = '';
      list.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; errBox.appendChild(li); });
      show(errBox, true);
      errBox.focus();
    }
    function clearErrors() { show(errBox, false); errBox.innerHTML = ''; }

    function validate() {
      var e = [];
      var name = $('rb-name').value.trim();
      if (!name) e.push("Please enter your rabbit's name.");
      if (!photoBlob) e.push('Please choose a photo of your rabbit.');
      var dob = $('rb-dob').value, dop = $('rb-dop').value;
      if ((dob && dob > today) || (dop && dop > today)) e.push("Dates can't be in the future.");
      if (dob && dop && dob > dop) e.push('The date of birth must be before the date they passed.');
      if (tribute.value.length > 500) e.push('Please keep the tribute to 500 characters or fewer.');
      if (!form.consent_permission.checked) e.push('Please confirm you have permission to share this photo and tribute.');
      if (!form.consent_public.checked) e.push("Please confirm you're happy for this memorial to be shown publicly.");
      return e;
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var problems = validate();
      if (problems.length) return showErrors(problems);
      clearErrors();
      var btn = $('rb-submit');
      btn.disabled = true;
      btn.textContent = 'Publishing…';
      var fd = new FormData();
      fd.append('token', token);
      fd.append('rabbit_name', $('rb-name').value);
      fd.append('date_of_birth', $('rb-dob').value);
      fd.append('date_of_passing', $('rb-dop').value);
      fd.append('tribute', tribute.value);
      fd.append('consent_permission', form.consent_permission.checked ? 'yes' : '');
      fd.append('consent_public', form.consent_public.checked ? 'yes' : '');
      fd.append('website', form.website.value);
      fd.append('photo', photoBlob, photoBlob.type === 'image/jpeg' ? 'photo.jpg' : (photoBlob.name || 'photo'));
      callFn('memorial-form', { method: 'POST', body: fd })
        .then(function (r) {
          if (r.ok && r.id) {
            show(form, false);
            var name = document.createElement('strong');
            name.textContent = $('rb-name').value.trim();
            say('', 'ok');
            state.appendChild(document.createTextNode('Thank you. '));
            state.appendChild(name);
            state.appendChild(document.createTextNode("'s memorial is now on our Rainbow Bridge. "));
            var a = document.createElement('a');
            a.className = 'text-link';
            a.href = '../rainbow-bridge#memorial-' + encodeURIComponent(r.id);
            a.textContent = 'See the memorial';
            state.appendChild(a);
            var shareBox = document.createElement('div');
            shareBox.className = 'rb-share';
            state.parentNode.insertBefore(shareBox, state.nextSibling);
            buildShare(shareBox, r.id, $('rb-name').value.trim(), false);
            state.setAttribute('tabindex', '-1');
            state.focus();
            return;
          }
          if (r._status === 409) { show(form, false); say((r.error || 'This memorial has already been published.') + ' <a class="text-link" href="../rainbow-bridge">See our Rainbow Bridge</a>.', 'ok'); return; }
          showErrors(r.errors && r.errors.length ? r.errors : [r.error || 'Sorry, something went wrong. Please try again.']);
          btn.disabled = false;
          btn.textContent = 'Publish memorial';
        })
        .catch(function () {
          showErrors([OFFLINE]);
          btn.disabled = false;
          btn.textContent = 'Publish memorial';
        });
    });

    check();
  }

  function init() {
    initSharePage();
    if ($('rb-grid')) initWall();
    else if ($('rb-form')) initCreate();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
