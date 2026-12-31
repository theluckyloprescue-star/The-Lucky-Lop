/* The Lucky Lop: adverts, and paying once to have none. Only in the Android app: on the website none of this is switched on.
   The rules: no advert in your first week, on a sad night, in the middle of anything, on the way in or out, or within a quarter of an hour of the last one.
   You are told before one comes, and never made to wait for it.
   Never say, near an advert, that adverts raise money for the rescue. Google does not allow it. The box about the money is about the purchase */
(LL => {
  const M = LL.Main,
    UI = LL.UI,
    P = LL.Panels,
    A = LL.Audio,
    { pic, bunny } = UI,
    { btn, tickRow } = P.h,
    E = (LL.Store = {}),
    KEY = 'll.shop',
    ITEM = 'no_adverts',
    GAP = 15 * 60,
    FIRST = 7,
    OLD = 50 * 60e3,
    /* practice: Google's practice adverts, by the real rules. That is what the testers have. now: one at the end of every day, to see that they work */
    TEST = !!LL.IDS.test,
    NOW = TEST && !!LL.IDS.now;
  const plug = n => {
      const c = window.Capacitor;
      return (c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins[n]) || null;
    },
    ads = () => plug('AdMob'),
    pay = () => plug('NativePurchases');
  E.on = () => !!(ads() && pay());
  E.test = () => NOW && E.on();
  let st = { free: 0, play: 0, last: 0 };
  try {
    st = { ...st, ...JSON.parse(M.store.get(KEY) || '{}') };
  } catch (e) {
    /* a new start */
  }
  const keep = () => M.store.set(KEY, JSON.stringify(st)),
    words = e => String((e && (e.message || e.errorMessage)) || e || WORDS.store.noReasonGiven).slice(0, 220);
  E.free = () => !!st.free;
  E.state = () => st;
  /* on a poor signal Google can take an age, or never answer. This gives up after so many seconds, and it's tried again another time */
  const rest = s => new Promise(r => setTimeout(r, s * 1e3)),
    soon = (p, s) =>
      Promise.race([
        p,
        rest(s).then(() => {
          throw new Error(WORDS.store.itNeverAnswered);
        })
      ]);

  /* ---------- no adverts. Google takes the payment, and this only asks what it has recorded ---------- */
  let price = '',
    asked = 0;
  E.check = async () => {
    const N = pay();
    if (!N) return 0;
    try {
      const r = await soon(N.getPurchases({ productType: 'inapp' }), 20),
        p = (r.purchases || []).find(x => x.productIdentifier === ITEM && String(x.purchaseState) === '1');
      st.free = p ? 1 : 0;
      keep();
      if (p && p.isAcknowledged === false) N.acknowledgePurchase({ purchaseToken: p.purchaseToken }).catch(() => {});
      return 1;
    } catch (e) {
      return 0; /* no internet: what was true last time still is */
    }
  };
  E.buy = async () => {
    const N = pay();
    if (!N || st.free) return;
    let er = null;
    try {
      await N.purchaseProduct({ productIdentifier: ITEM, productType: 'inapp', quantity: 1 });
    } catch (e) {
      er = e;
    }
    await E.check();
    if (st.free) {
      A.play('trophy');
      return '';
    }
    const m = er ? `${er.code || ''} ${er.message || ''}` : 'pending';
    return /cancel/i.test(m) ? '' : /pending/i.test(m) ? WORDS.store.googlePlayIsStill : WORDS.store.googlePlayCouldNot;
  };

  /* ---------- adverts ---------- */
  let ready = 0,
    busy = 0,
    no = 0,
    loading = 0,
    missed = 0,
    choices = 0,
    full = 0,
    fullAt = 0,
    up = 0,
    calm = 0,
    form = null;
  const heard = {},
    note = (E.note = { start: '', load: '', show: '' });
  const hear = async () => {
    if (heard.on) return;
    heard.on = 1;
    const N = ads(),
      on = (e, f) => N.addListener(e, x => heard[f] && heard[f](x));
    await Promise.all([
      on('interstitialAdShowed', 'yes'),
      on('interstitialAdDismissed', 'end'),
      on('interstitialAdFailedToShow', 'no')
    ]);
  };
  /* Google asks what you are happy with first, where the law says so. No answer, no adverts. The practice codes have no such page to show, so the test app carries on without it.
     Its page only ever comes up on the title, at bedtime, or when somebody's asked for it. If Google's slower than that, it's left for another night */
  E.start = async () => {
    const N = ads();
    if (ready) return 1;
    if (!N || busy || no || LL.Update.on) return 0;
    busy = 1;
    try {
      let ok = 0;
      try {
        let c = await soon(N.requestConsentInfo({}), 30);
        if (c.status === 'REQUIRED' && c.isConsentFormAvailable) {
          if (!calm && !UI.onTitle) {
            busy = 0;
            return 0;
          }
          form = N.showConsentForm();
          c = { ...c, ...(await form) };
          no = !c.canRequestAds;
        }
        choices = c.privacyOptionsRequirementStatus === 'REQUIRED';
        ok = c.canRequestAds;
      } catch (e) {
        note.start = words(e);
      }
      form = null;
      if (ok || TEST) {
        await soon(N.initialize({ maxAdContentRating: 'General' }), 40);
        await hear();
        ready = 1;
        note.start = '';
      }
    } catch (e) {
      note.start = words(e); /* no internet. Another time */
    }
    busy = 0;
    return ready;
  };
  const fresh = () => full && Date.now() - fullAt < OLD,
    week = g => !!g && (NOW || g.day > FIRST || !!g.won);
  E.load = async (ask = 0) => {
    if (!ready || loading || fresh() || (!ask && Date.now() - missed < 30e3)) return fresh();
    loading = 1;
    full = 0;
    try {
      await soon(ads().prepareInterstitial({ adId: LL.IDS.full, immersiveMode: true }), 60);
      full = 1;
      fullAt = Date.now();
      note.load = '';
    } catch (e) {
      missed = Date.now();
      note.load = words(e); /* none to be had */
    }
    loading = 0;
    return full;
  };
  /* the advert covers everything, so any sign of the game being seen or touched again means it has gone. Nothing here can leave the game stuck */
  E.show = () =>
    new Promise(done => {
      let seen = 0,
        over = 0;
      const back = () => {
          if (seen && !document.hidden) setTimeout(() => end(1), 1500);
        },
        touch = () => {
          if (seen) end(1);
        },
        end = v => {
          if (over) return;
          over = 1;
          heard.yes = heard.end = heard.no = null;
          document.removeEventListener('visibilitychange', back);
          removeEventListener('pointerdown', touch, true);
          up = 0;
          A.pause(document.hidden);
          done(v);
        };
      full = 0;
      st.last = st.play;
      keep();
      note.show = '';
      heard.yes = () => {
        seen = 1;
        up = 1;
        A.pause(true);
      };
      heard.end = () => end(1);
      heard.no = e => {
        note.show = words(e);
        end(0);
      };
      document.addEventListener('visibilitychange', back);
      addEventListener('pointerdown', touch, true);
      setTimeout(() => {
        if (!seen) {
          note.show = note.show || WORDS.store.itDidNotOpen;
          end(0);
        }
      }, 6000);
      ads()
        .showInterstitial({ adId: LL.IDS.full })
        .catch(e => {
          if (!seen) {
            note.show = words(e);
            end(0);
          }
        });
    });
  const say = t => setTimeout(() => UI.toast(WORDS.store.testLookInSettings(t), { pic: 'note', now: 1 }), 3000);
  E.due = s =>
    E.on() &&
    !st.free &&
    ready &&
    fresh() &&
    (NOW || st.play - st.last >= GAP) &&
    week(M.g) &&
    !(s.over || s.letter || s.saved || s.rescued || s.win || s.hallam) &&
    /* or straight after everybody's been round with a lantern */
    !(M.g.fort && M.g.fort.lamp === s.day)
      ? 1
      : 0;
  E.afterDay = async due => {
    if (!E.on() || st.free) return;
    if (due) {
      const v = await E.show();
      if (NOW) {
        E.load();
        if (!v) say(WORDS.store.theAdvertDidNot);
      }
      return;
    }
    if (NOW) say(WORDS.store.noAdvertWasReady);
    if (ready || !week(M.g)) return;
    /* nobody sits in the dark waiting for Google. Two seconds, or as long as somebody needs once its page is up. It carries on starting by itself */
    calm = 1;
    await Promise.race([E.start(), rest(2)]);
    if (form) await form.catch(() => {});
    calm = 0;
  };
  /* time you have really been playing, in tens of seconds. An advert is fetched quietly when one is nearly due */
  E.tick = async () => {
    if (!E.on() || document.hidden || up || st.free || LL.Update.on) return;
    if (NOW) {
      if (!ready) await E.start();
      return E.load();
    }
    if (UI.onTitle || !M.g) return;
    st.play += 10;
    if (st.play % 60) return;
    keep();
    if (ready && !fresh() && week(M.g) && st.play - st.last >= GAP - 180) E.load();
  };

  /* ---------- the pages ---------- */
  P.noAds = async () => {
    if (!E.on()) return;
    let shut = 0,
      said = '';
    const h = UI.open({ title: WORDS.store.playWithoutAdverts, icon: 'heart4', w: 42, on: {} });
    h.wait.then(() => {
      shut = 1;
    });
    const show1 = () => {
      if (shut) return;
      h.set({
        keep: 1,
        html: `<div class="gap"><p>${st.free ? WORDS.store.thereAreNoAdverts : WORDS.store.onePaymentAndNo}</p><div class="card row" style="align-items:flex-start"><div>${bunny({ id: 'ivy' }, 'front', 1.1)}</div><div class="grow"><p><b>${WORDS.store.whereTheMoneyGoes}</b></p><p>${WORDS.store.theLuckyLopIs}</p></div></div>${st.free ? '' : `<p class="soft-t">${price || !asked ? WORDS.store.youPayOnceThrough : TEST ? WORDS.store.thisIsTheTest : WORDS.store.googlePlayIsNot}</p>`}${said && !st.free ? `<p><b>${said}</b></p>` : ''}</div>`,
        foot:
          (st.free ? '' : btn('again', WORDS.store.iHaveAlreadyPaid, '', 'soft')) +
          btn('close', st.free ? 'Done' : WORDS.store.notNow, '', st.free ? '' : 'soft') +
          (st.free || !price ? '' : btn('buy', WORDS.store.noAdverts, price)),
        on: {
          async buy() {
            said = (await E.buy()) || '';
            show1();
          },
          async again() {
            said = (await E.check()) ? WORDS.store.googlePlayCannotFind : WORDS.store.googlePlayIsNotAnswering;
            show1();
          }
        }
      });
    };
    show1();
    if (!st.free && !price) {
      try {
        const r = await soon(pay().getProducts({ productIdentifiers: [ITEM], productType: 'inapp' }), 20),
          p = (r.products || []).find(x => x.identifier === ITEM);
        price = p ? p.priceString : '';
      } catch (e) {
        /* no internet, or not on Google Play yet */
      }
      asked = 1;
      show1();
    }
  };
  E.choices = () => !!(choices && ads() && !st.free);
  P.adChoices = async () => {
    try {
      await ads().showPrivacyOptionsForm();
    } catch (e) {
      UI.tell(WORDS.store.thatPageIsNot);
    }
  };
  /* only in the test app: is it working, and if not, why not? */
  P.adTest = () => {
    if (!E.test()) return;
    let shut = 0,
      wait = 0;
    const h = UI.open({ title: WORDS.store.advertTest, icon: 'tick', w: 44, on: {} });
    h.wait.then(() => {
      shut = 1;
      clearInterval(t);
    });
    const why = s => (s ? `<p class="soft-t">${WORDS.store.googleSaidEsc(UI.esc(s))}</p>` : '');
    const show1 = () => {
      if (shut) return;
      h.set({
        keep: 1,
        html: `<div class="gap"><div>${tickRow(ready, ready ? WORDS.store.googlesAdvertServiceHas : busy ? WORDS.store.startingGooglesAdvertService : WORDS.store.googlesAdvertServiceHasNot)}${ready ? '' : why(note.start)}${tickRow(fresh(), fresh() ? WORDS.store.aPracticeAdvertIs : loading ? WORDS.store.fetchingAPracticeAdvert : WORDS.store.noPracticeAdvertYet)}${fresh() ? '' : why(note.load)}${note.show ? tickRow(0, WORDS.store.theLastOneDid) + why(note.show) : ''}</div><p>${WORDS.store.theseAreGooglesPractice}</p><p class="soft-t">${WORDS.store.inTheRealOne}</p></div>`,
        foot:
          btn('close', 'Done', '', 'soft') +
          (fresh()
            ? btn('go', WORDS.store.showOneNow)
            : btn('again', wait ? 'Trying...' : WORDS.store.tryAgain, '', 'soft')),
        on: {
          async go() {
            await E.show();
            show1();
            E.load().then(show1);
          },
          async again() {
            if (wait) return;
            wait = calm = 1;
            show1();
            if (await E.start()) await E.load(1);
            wait = calm = 0;
            show1();
          }
        }
      });
    };
    show1();
    const t = setInterval(show1, 1500);
  };

  E.boot = () => {
    if (!E.on()) return;
    E.check();
    try {
      pay().addListener('transactionUpdated', () => E.check());
    } catch (e) {
      /* not on this phone */
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) keep();
      else if (!up) E.check();
    });
    setInterval(E.tick, 10000);
    if (NOW) E.tick();
    else if (!st.free && M.slots().some(s => s && week(s.g))) E.start();
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
