// Lógica de la expansión RPG: migración, registro diario, contratos de los generales, rangos y encargos del gremio.
// Funciones puras sobre el estado S (sin DOM), para poder probarlas con Node: node scripts/test-rpg.js
(function (root) {
  function make(D) {
    var ALL = D.BOSSES.concat([D.REY]), EXTRA = D.EXTRA || [];
    var BY = {}; ALL.concat(EXTRA).forEach(function (b) { BY[b.id] = b; });
    var BEASTS = EXTRA.filter(function (b) { return b.ally; });

    function dnum(k) { var p = k.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000; }
    function dkey(n) { var d = new Date(n * 86400000); return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2); }
    function weekStart(k) { var n = dnum(k), dow = (new Date(n * 86400000).getUTCDay() + 6) % 7; return dkey(n - dow); }

    // ---------- Estado y migración ----------
    function ensure(S, today) {
      var r = S.rpg;
      if (!r || typeof r !== 'object') r = S.rpg = { v: 1 };
      if (!r.b || typeof r.b !== 'object') r.b = {};
      if (!r.cnt || typeof r.cnt !== 'object') r.cnt = {};
      if (!r.log || typeof r.log !== 'object') r.log = {};
      if (!r.old || typeof r.old !== 'object') r.old = { days: 0 };
      if (!Array.isArray(r.claim)) r.claim = [];
      if (!Array.isArray(r.inbox)) r.inbox = [];
      if (!r.seen || typeof r.seen !== 'object') r.seen = {};
      if (!r.spec || typeof r.spec !== 'object') r.spec = {};
      if (!r.week || typeof r.week !== 'object') r.week = { id: '', paid: [] };
      if (typeof r.mith !== 'number') r.mith = 0;
      if (!r.forge || typeof r.forge !== 'object') r.forge = {};
      if (!r.rank) r.rank = 'E';
      if (r.active === undefined) r.active = null;
      if (!r.lastOpen) r.lastOpen = today;
      if (r.active && (!r.b[r.active] || (r.b[r.active].st !== 'desafio' && !r.b[r.active].train))) r.active = null;
      // Acto I: S.lies sigue siendo la fuente de verdad de los 4 primeros generales.
      D.BOSSES.forEach(function (b) {
        if (b.act !== 1) return;
        var rec = r.b[b.id];
        if (S.lies && S.lies[b.lie]) {
          if (!rec) rec = r.b[b.id] = { at: { vencido: 'migrado' } };
          if (rec.st !== 'vencido') { rec.st = 'vencido'; rec.at = rec.at || {}; rec.at.vencido = rec.at.vencido || 'migrado'; }
          var ci = r.claim.indexOf(b.id); if (ci >= 0) r.claim.splice(ci, 1);
        }
      });
      // Los generales de las regiones solo se avistan al llegar a su región en el mapa.
      // Quien los vio antes de tiempo (versión anterior) los vuelve a tener ocultos: solo estaban «vistos».
      D.BOSSES.forEach(function (b) {
        var x = r.b[b.id];
        if (b.act !== 2 || !x || x.st !== 'visto' || canAppear(S, b)) return;
        delete r.b[b.id];
        r.inbox = r.inbox.filter(function (m) { return m.id !== b.id; });
      });
      return r;
    }
    function rec(S, id) { return S.rpg.b[id] || (S.rpg.b[id] = { st: 'oculto', at: {} }); }
    function isWon(S, b) { b = typeof b === 'string' ? BY[b] : b; if (b.act === 1 && S.lies && S.lies[b.lie]) return true; var x = S.rpg.b[b.id]; return !!x && x.st === 'vencido'; }
    function stateOf(S, b) { b = typeof b === 'string' ? BY[b] : b; if (isWon(S, b)) return 'vencido'; var x = S.rpg.b[b.id]; return x && x.st ? x.st : 'oculto'; }
    function wonCount(S) { return D.BOSSES.filter(function (b) { return isWon(S, b); }).length; }
    function regionBosses(rid) { return D.BOSSES.filter(function (b) { return b.region === rid; }); }
    function regionDone(S, rid) { return regionBosses(rid).every(function (b) { return isWon(S, b); }); }
    function regionsFree(S) { return D.REGIONS.filter(function (g) { return regionDone(S, g.id); }).length; }
    function act1Done(S) { return D.BOSSES.every(function (b) { return b.act !== 1 || isWon(S, b); }); }
    // El Lord Vampiro cierra el paso al Rey, salvo a quien ya lo había avistado antes de que existiera.
    function lordBlocks(S) { return !!BY.vampiro && wonCount(S) >= D.BOSSES.length && !isWon(S, 'vampiro') && stateOf(S, D.REY) === 'oculto'; }
    function canAppear(S, b, today) {
      if (b.kind === 'jinete') return wonCount(S) >= 8 && !isWon(S, D.REY) && !!today && dnum(today) % 3 === 0; // de improviso: no se sabe qué día
      if (b.kind === 'lord') return wonCount(S) >= D.BOSSES.length && !isWon(S, D.REY);
      if (b.ally) { var i = BEASTS.indexOf(b); return !!S.coronado && (i === 0 || isWon(S, BEASTS[i - 1])); } // de una en una
      if (b.act === 1) return S.km >= b.km && D.BOSSES.filter(function (x) { return x.act === 1 && isWon(S, x); }).length >= b.lie;
      if (b.act === 3) return wonCount(S) >= D.BOSSES.length && S.km >= b.km && !lordBlocks(S);
      var g = D.REGIONS.filter(function (x) { return x.id === b.region; })[0];
      if (!act1Done(S) || S.km < g.km || wonCount(S) < g.need) return false;
      if (b.order === 1) return true;
      return regionBosses(b.region).every(function (x) { return x.act === 1 || x.order !== 1 || isWon(S, x); });
    }
    // Avista a los generales cuyos requisitos ya se cumplen; devuelve los nuevos.
    function refresh(S, today) {
      var news = [];
      ALL.concat(EXTRA).forEach(function (b) {
        if (stateOf(S, b) !== 'oculto' || !canAppear(S, b, today)) return;
        var x = rec(S, b.id); x.st = 'visto'; x.at.visto = today; news.push(b.id);
        if (b.ally) { x.st = 'reconocido'; x.at.reconocido = today; } // las bestias no traen mentira: van directas a la prueba
        S.rpg.inbox.push({ t: 'visto', id: b.id, d: today });
      });
      if (S.rpg.inbox.length > 20) S.rpg.inbox.splice(0, S.rpg.inbox.length - 20);
      return news;
    }

    // ---------- Registro diario y contadores ----------
    function day(S, today) { var L = S.rpg.log[today]; if (!L) L = S.rpg.log[today] = { q: 0, qa: {}, s: 0, m: 0, r: 0, late: 0 }; return L; }
    function inc(o, k, n) { o[k] = (o[k] || 0) + (n || 1); }
    // type: 'quest' {attr, fresh, late} · 'session' {len, late} · 'rest' · 'calmday'
    function ev(S, type, data, today) {
      data = data || {}; var c = S.rpg.cnt, L = day(S, today);
      if (type === 'quest') { L.q++; inc(L.qa, data.attr); inc(c, 'q' + data.attr); if (data.fresh) inc(c, 'fresh'); if (data.late) { inc(c, 'late'); L.late++; } }
      else if (type === 'session') { L.s++; L.m += data.len || 0; if (data.len === 15) inc(c, 's15'); if (data.len >= 25) inc(c, 's25'); if (data.late) { inc(c, 'late'); L.late++; } }
      else if (type === 'rest') { inc(c, 'rests'); L.r++; }
      else if (type === 'calmday') { if (c.calmdayDay === today) return; c.calmdayDay = today; inc(c, 'calmday'); }
      prune(S);
    }
    function prune(S) {
      var keys = Object.keys(S.rpg.log).sort();
      while (keys.length > 120) { var k = keys.shift(); if (S.rpg.log[k].q > 0) S.rpg.old.days++; delete S.rpg.log[k]; }
    }
    function daysCount(S) { var L = S.rpg.log; return (S.rpg.old.days || 0) + Object.keys(L).filter(function (k) { return L[k].q > 0; }).length; }
    var ATTRS = ['foco', 'calma', 'cuerpo', 'vinculos'];
    function val(S, c) {
      var n = S.rpg.cnt;
      if (c === 'slept') return S.slept || 0;
      if (c === 'sessions') return S.sessions || 0;
      if (c === 'days') return daysCount(S);
      if (c === 'cuerpo') return n.qcuerpo || 0;
      if (c === 'vin') return n.qvinculos || 0;
      return n[c] || 0;
    }

    // ---------- Contratos ----------
    function snapNow(S, b, today) {
      if (b.trial.c === 'gran') { var a = {}; ATTRS.forEach(function (k) { a[k] = S.rpg.cnt['q' + k] || 0; }); return { a: a, s: S.sessions || 0, day: today }; }
      return { v: val(S, b.trial.c), day: today };
    }
    function progress(S, id, today) {
      var b = BY[id], x = S.rpg.b[id], need = b.trial.n;
      if (!x || !x.snap) return { have: 0, need: need };
      if (b.trial.sameDay && x.snap.day !== today) x.snap = snapNow(S, b, today); // el reto se renueva cada día, sin pérdidas
      var have;
      if (b.trial.c === 'gran') {
        have = ATTRS.filter(function (k) { return (S.rpg.cnt['q' + k] || 0) - (x.snap.a[k] || 0) >= 1; }).length + ((S.sessions || 0) - x.snap.s >= 1 ? 1 : 0);
      } else have = val(S, b.trial.c) - x.snap.v;
      return { have: Math.max(0, Math.min(need, have)), need: need };
    }
    function recognize(S, id, today) { var x = rec(S, id); if (x.st !== 'visto') return false; x.st = 'reconocido'; x.at.reconocido = today; return true; }
    function accept(S, id, today) {
      var b = BY[id], x = rec(S, id), won = isWon(S, b);
      if (S.rpg.active && S.rpg.active !== id) return { ok: false, reason: 'active', active: S.rpg.active };
      if (won) { x.train = true; x.snap = snapNow(S, b, today); S.rpg.active = id; return { ok: true, train: true }; }
      if (x.st !== 'reconocido') return { ok: false, reason: 'state' };
      x.st = 'desafio'; x.at.desafio = today; x.snap = snapNow(S, b, today); S.rpg.active = id;
      return { ok: true };
    }
    function pause(S, id) {
      var x = S.rpg.b[id]; if (!x) return false;
      if (x.train) x.train = false; else if (x.st === 'desafio') x.st = 'reconocido'; else return false;
      delete x.snap; if (S.rpg.active === id) S.rpg.active = null; return true;
    }
    // Revisa el desafío activo; devuelve {id, train} si se acaba de cumplir.
    function tick(S, today) {
      var id = S.rpg.active; if (!id) return null;
      var x = S.rpg.b[id], p = progress(S, id, today);
      if (p.have < p.need) return null;
      S.rpg.active = null; delete x.snap;
      if (x.train) { x.train = false; x.rep = (x.rep || 0) + 1;
        var mith = S.rpg.mithDay !== today; if (mith) { S.rpg.mith++; S.rpg.mithDay = today; } // 1 al día como máximo
        return { id: id, train: true, mith: mith };
      }
      x.st = 'cumplido'; x.at.cumplido = today; if (S.rpg.claim.indexOf(id) < 0) S.rpg.claim.push(id);
      return { id: id, train: false };
    }
    // Cobrar en el gremio: el general pasa a vencido. Devuelve el general (la recompensa la aplica la app) o null.
    function claim(S, id, today) {
      var x = S.rpg.b[id], i = S.rpg.claim.indexOf(id);
      if (!x || x.st !== 'cumplido' || i < 0) return null;
      S.rpg.claim.splice(i, 1); x.st = 'vencido'; x.at.vencido = today;
      var b = BY[id]; if (b.act === 1 && S.lies) S.lies[b.lie] = true;
      return b;
    }
    function reps(S) { var t = 0; Object.keys(S.rpg.b).forEach(function (k) { t += S.rpg.b[k].rep || 0; }); return t; }

    // ---------- Rangos ----------
    function level(S) { return Math.floor((S.xp || 0) / 100) + 1; }
    function reqVal(S, k) {
      if (k === 'level') return level(S);
      if (k === 'won') return wonCount(S);
      if (k === 'days') return daysCount(S);
      if (k === 'sessions') return S.sessions || 0;
      if (k === 'regions') return regionsFree(S);
      if (k === 'attrsum') return ATTRS.reduce(function (t, a) { return t + ((S.attrs && S.attrs[a]) || 0); }, 0);
      if (k === 'attrs25') return ATTRS.filter(function (a) { return (S.attrs && S.attrs[a] || 0) >= 25; }).length;
      if (k === 'blasones') return Object.keys(S.blasones || {}).length;
      if (k === 'rey') return isWon(S, D.REY) ? 1 : 0;
      return 0;
    }
    function rankIndex(id) { for (var i = 0; i < D.RANKS.length; i++) if (D.RANKS[i].id === id) return i; return 0; }
    function rankReqs(S, rank) { return rank.req.map(function (q) { return { k: q[0], need: q[1], have: Math.min(q[1], reqVal(S, q[0])), text: D.REQ_TEXT[q[0]] }; }); }
    function rankMet(S, rank) { return rankReqs(S, rank).every(function (q) { return q.have >= q.need; }); }
    // Sube de rango de uno en uno mientras se cumplan los requisitos. Nunca baja. Devuelve los rangos nuevos.
    function checkRank(S) {
      var got = [], i = rankIndex(S.rpg.rank);
      while (i + 1 < D.RANKS.length && rankMet(S, D.RANKS[i + 1])) { i++; got.push(D.RANKS[i]); }
      if (got.length) S.rpg.rank = D.RANKS[i].id;
      return got;
    }
    function rank(S) { return D.RANKS[rankIndex(S.rpg.rank)]; }
    function nextRank(S) { return D.RANKS[rankIndex(S.rpg.rank) + 1] || null; }

    // ---------- Semanales y especiales ----------
    function weekly(S, today) {
      var ws = weekStart(today), W = Math.floor(dnum(ws) / 7), len = D.WEEKLY.length;
      if (S.rpg.week.id !== ws) S.rpg.week = { id: ws, paid: [] };
      var sum = { days: 0, s: 0, m: 0, r: 0, late: 0, qa: {} };
      Object.keys(S.rpg.log).forEach(function (k) {
        if (k < ws || k > today) return; var L = S.rpg.log[k];
        if (L.q > 0) sum.days++; sum.s += L.s; sum.m += L.m; sum.r += L.r; sum.late += L.late;
        Object.keys(L.qa).forEach(function (a) { sum.qa[a] = (sum.qa[a] || 0) + L.qa[a]; });
      });
      var items = [0, 1, 2].map(function (k) {
        var t = D.WEEKLY[(W * 3 + k * 3) % len], have = t.k.indexOf('qa.') === 0 ? (sum.qa[t.k.slice(3)] || 0) : sum[t.k];
        return { id: t.id, text: t.text, need: t.n, have: Math.min(t.n, have), done: have >= t.n, paid: S.rpg.week.paid.indexOf(t.id) >= 0 };
      });
      return { id: ws, items: items, allPaid: items.every(function (i) { return i.paid; }), bonusPaid: S.rpg.week.paid.indexOf('bonus') >= 0 };
    }
    // Cobra una semanal; si con ella se completan las tres, añade el bono. Devuelve la XP o 0.
    function payWeekly(S, id, today) {
      var w = weekly(S, today), it = w.items.filter(function (i) { return i.id === id; })[0];
      if (!it || !it.done || it.paid) return 0;
      S.rpg.week.paid.push(id); var xp = D.WEEKLY_XP;
      if (weekly(S, today).allPaid && S.rpg.week.paid.indexOf('bonus') < 0) { S.rpg.week.paid.push('bonus'); xp += D.WEEKLY_BONUS; }
      return xp;
    }
    function specials(S) {
      return ATTRS.map(function (a) {
        var tier = S.rpg.spec[a] || 0, goal = D.SPECIAL_TIERS[tier], have = (S.attrs && S.attrs[a]) || 0;
        return { attr: a, tier: tier, goal: goal || null, have: goal ? Math.min(goal, have) : have, ready: !!goal && have >= goal, done: !goal };
      });
    }
    function paySpecial(S, a) { var s = specials(S).filter(function (x) { return x.attr === a; })[0]; if (!s || !s.ready) return 0; S.rpg.spec[a] = s.tier + 1; return D.SPECIAL_XP; }

    // ---------- Forja de Brann ----------
    // Gasta el mithril y guarda la pieza para siempre. Devuelve la pieza o null.
    function forge(S, id, today) {
      var p = D.FORGE.filter(function (x) { return x.id === id; })[0];
      if (!p || S.rpg.forge[id] || S.rpg.mith < p.cost) return null;
      S.rpg.mith -= p.cost; S.rpg.forge[id] = today; return p;
    }

    // ---------- Regreso ----------
    // Al abrir la app: si pasaron 3 días o más, cuenta un regreso (nunca un reproche). Devuelve los días o 0.
    function returnCheck(S, today) {
      var last = S.rpg.lastOpen, gap = last ? dnum(today) - dnum(last) : 0;
      S.rpg.lastOpen = today;
      if (gap >= 3) { inc(S.rpg.cnt, 'returns'); S.rpg.inbox.push({ t: 'regreso', d: today, gap: gap }); return gap; }
      return 0;
    }

    return { D: D, ALL: ALL, BY: BY, EXTRA: EXTRA, BEASTS: BEASTS, lordBlocks: lordBlocks, ensure: ensure, isWon: isWon, stateOf: stateOf, wonCount: wonCount, regionBosses: regionBosses, regionDone: regionDone,
      regionsFree: regionsFree, act1Done: act1Done, canAppear: canAppear, refresh: refresh, ev: ev, daysCount: daysCount, val: val, progress: progress,
      recognize: recognize, accept: accept, pause: pause, tick: tick, claim: claim, reps: reps, rankReqs: rankReqs, checkRank: checkRank, rank: rank,
      nextRank: nextRank, weekly: weekly, payWeekly: payWeekly, specials: specials, paySpecial: paySpecial, forge: forge, returnCheck: returnCheck, weekStart: weekStart };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = make;
  else root.KalostRPG = make(root.KALOST_RPG_DATA);
})(this);
