/* The Lucky Lop: paying once for the whole game. The first days are free for everybody (demo.js), and this is what opens the rest.
   Only in the app from Google Play. Google takes the payment, and this only ever asks Google what it's got on record.
   The testers' app has the whole game in it, and leaves a mark on the phone: anybody who helped test it never has to pay.
   There are no adverts, and there's nothing else to buy. The money goes to the rescue, but it's a purchase and never a donation */
(LL => {
  const M = LL.Main,
    UI = LL.UI,
    P = LL.Panels,
    A = LL.Audio,
    { btn } = P.h,
    E = (LL.Store = {}),
    KEY = 'll.shop',
    ITEM = 'whole_game';
  const pay = () => {
    const c = window.Capacitor;
    return (c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins.NativePurchases) || null;
  };
  /* paid: Google said so, the last time it answered. test: this phone's had the testers' app on it */
  let st = { paid: 0, test: 0 },
    price = '',
    known = 0,
    /* Google's still checking a payment for it. Some cards take a day or two */
    slow = 0;
  const keep = () => M.store.set(KEY, JSON.stringify(st));
  try {
    const x = JSON.parse(M.store.get(KEY) || '{}');
    /* only the testers' apps up to 0.33.0 ever kept how long you'd played in here */
    st = { paid: x.paid ? 1 : 0, test: x.test || 'play' in x ? 1 : 0 };
  } catch (e) {
    /* a new start */
  }
  /* is there anything to sell here? */
  E.on = () => !!(LL.IDS.demo && pay());
  E.paid = () => !!st.paid;
  E.tester = () => !!st.test;
  /* the whole game's open */
  E.whole = () => !LL.IDS.demo || (LL.Out.app() && !!(st.paid || st.test));
  E.price = () => price;

  /* on a poor signal Google can take an age, or never answer. This gives up after so many seconds */
  const soon = (p, s) =>
    Promise.race([
      p,
      new Promise((_, no) => setTimeout(() => no(new Error('It never answered')), s * 1e3))
    ]);
  /* what has this person got? 1 if Google answered */
  E.check = async () => {
    const N = pay();
    if (!N) return 0;
    try {
      const r = await soon(N.getPurchases({ productType: 'inapp' }), 20),
        got = n => (r.purchases || []).find(x => x.productIdentifier === ITEM && String(x.purchaseState) === n),
        p = got('1');
      st.paid = p ? 1 : 0;
      slow = !p && got('2') ? 1 : 0;
      known = 1;
      keep();
      if (p && p.isAcknowledged === false) N.acknowledgePurchase({ purchaseToken: p.purchaseToken }).catch(() => {});
      return 1;
    } catch (e) {
      return 0; /* no internet: what was true last time still is */
    }
  };
  /* before anybody's stopped: they could've paid on another phone, and Google may not have said yet. It gets three seconds */
  E.sure = async () => {
    if (!E.whole() && !known) await Promise.race([E.check(), UI.wait(3000)]);
    return E.whole();
  };
  const ask = async () => {
    try {
      const r = await soon(pay().getProducts({ productIdentifiers: [ITEM], productType: 'inapp' }), 20),
        p = (r.products || []).find(x => x.identifier === ITEM);
      price = p ? p.priceString : '';
    } catch (e) {
      /* no internet */
    }
  };
  /* what to say afterwards. Nothing, if it's paid for or they changed their mind */
  const buy = async () => {
    let er = null;
    try {
      await pay().purchaseProduct({ productIdentifier: ITEM, productType: 'inapp', quantity: 1 });
    } catch (e) {
      er = e;
    }
    await E.check();
    if (st.paid) return '';
    if (slow) return WORDS.store.stillChecking;
    const m = er ? `${er.code || ''} ${er.message || ''}` : 'pending';
    return /cancel/i.test(m) ? '' : /pending/i.test(m) ? WORDS.store.stillChecking : WORDS.store.couldNotFinish;
  };

  /* the page. o: { title, icon, top } is what it says first. It comes to 1 if the whole game's theirs by the end of it */
  E.page = async o => {
    let shut = 0,
      busy = 0,
      asked = price ? 1 : 0,
      said = '';
    const h = UI.open({ title: o.title, icon: o.icon || 'heart4', w: 46, on: {} }),
      show = () => {
        if (shut) return;
        const own = E.whole();
        h.set({
          keep: 1,
          html: `<div class="gap"><div>${own ? `<p>${st.paid ? WORDS.store.itsYours : WORDS.store.youTestedIt}</p>` : o.top}</div><div class="card row" style="align-items:flex-start"><div>${UI.bunny({ id: 'ivy' }, 'front', 1.1)}</div><div class="grow"><p><b>${WORDS.store.whereTheMoneyGoes}</b></p><p>${WORDS.store.theLuckyLopIs}</p></div></div>${own ? '' : said ? `<p><b>${said}</b></p>` : `<p class="soft-t">${price || !asked ? WORDS.store.youPayOnce : WORDS.store.needInternet}</p>`}</div>`,
          foot: own
            ? btn('yes', WORDS.store.playOn)
            : btn('again', WORDS.store.alreadyPaid, '', 'soft') + btn('close', WORDS.store.notNow, '', 'soft') + (price ? btn('buy', WORDS.store.getIt(price)) : ''),
          on: {
            yes: () => h.close(1),
            async buy() {
              if (busy) return;
              busy = 1;
              said = await buy();
              busy = 0;
              if (st.paid) A.play('trophy');
              show();
            },
            async again() {
              if (busy) return;
              busy = 1;
              said = !(await E.check()) ? WORDS.store.notAnswering : slow ? WORDS.store.stillChecking : WORDS.store.cannotFind;
              if (!price) await ask();
              busy = 0;
              show();
            }
          }
        });
      };
    h.wait.then(() => (shut = 1));
    show();
    if (!E.whole()) {
      if (!price) await ask();
      asked = 1;
      show();
    }
    await h.wait;
    return E.whole();
  };
  /* anybody who'd like to get it over with, from Settings or About */
  P.whole = async () => {
    const yes = await E.page({
      title: WORDS.store.theWholeGame,
      top: `<p>${WORDS.store.firstDaysFree(LL.IDS.demo)}</p><p>${WORDS.store.nothingElse}</p>`
    });
    /* or the title page would still be telling them about the free days */
    if (yes && UI.onTitle) P.title();
    return yes;
  };

  E.boot = () => {
    if (LL.Out.play() && LL.IDS.dev && !st.test) {
      st.test = 1;
      keep();
    }
    if (!E.on()) return;
    E.check();
    try {
      pay().addListener('transactionUpdated', () => E.check());
    } catch (e) {
      /* not on this phone */
    }
    document.addEventListener('visibilitychange', () => document.hidden || E.check());
  };
})(typeof LL !== 'undefined' ? LL : globalThis.LL);
