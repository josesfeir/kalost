// Pruebas de la lógica RPG (public/rpg.js) sin navegador ni dependencias: node scripts/test-rpg.js
const assert = require('assert');
const path = require('path');
const D = require(path.join(__dirname, '..', 'public', 'rpg-data.js'));
const R = require(path.join(__dirname, '..', 'public', 'rpg.js'))(D);

let n = 0;
function t(name, fn) { fn(); n++; console.log('ok', name); }
const base = (o) => Object.assign({ xp: 0, km: 0, attrs: { foco: 0, calma: 0, cuerpo: 0, vinculos: 0 }, lies: [false, false, false, false], sessions: 0, focusMin: 0, slept: 0, blasones: {} }, o || {});
const clone = (o) => JSON.parse(JSON.stringify(o));
const D1 = '2026-12-01', D2 = '2026-12-02';

t('migración sin mentiras: nada vencido, nada visto antes de 10 km', () => {
  const S = base(); R.ensure(S, D1);
  assert.strictEqual(R.wonCount(S), 0);
  assert.deepStrictEqual(R.refresh(S, D1), []);
});
t('migración con 2 y con 4 mentiras vencidas', () => {
  const S = base({ km: 50, lies: [true, true, false, false] }); R.ensure(S, D1);
  assert.strictEqual(R.wonCount(S), 2);
  assert.deepStrictEqual(R.refresh(S, D1), ['devorador']);
  const S4 = base({ km: 70, lies: [true, true, true, true] }); R.ensure(S4, D1);
  assert.strictEqual(R.wonCount(S4), 4);
  assert.ok(R.act1Done(S4));
  assert.deepStrictEqual(R.refresh(S4, D1), [], 'las regiones esperan a que llegues en el mapa');
  S4.km = 120; assert.deepStrictEqual(R.refresh(S4, D1), ['manana'], 'solo el Reino del Foco');
});
t('cada región se avista al llegar a ella con sus km y sus generales vencidos', () => {
  const S = base({ km: 300, lies: [true, true, true, true] }); R.ensure(S, D1);
  assert.deepStrictEqual(R.refresh(S, D1), ['manana'], 'con 300 km pero 4 vencidos solo se abre el Foco');
  ['manana', 'perfeccionista'].forEach(id => { S.rpg.b[id] = { st: 'vencido', at: {} }; });
  assert.deepStrictEqual(R.refresh(S, D1), ['espectro']);
  S.km = 150; ['espectro', 'hidra'].forEach(id => { S.rpg.b[id] = { st: 'vencido', at: {} }; });
  assert.deepStrictEqual(R.refresh(S, D1), [], 'el Bosque está libre pero faltan km para las Cumbres');
});
t('los generales avistados antes de tiempo vuelven a quedar ocultos', () => {
  const S = base({ km: 70, lies: [true, true, true, true] }); R.ensure(S, D1);
  ['manana', 'espectro', 'carcelero', 'cuervo'].forEach(id => { S.rpg.b[id] = { st: 'visto', at: { visto: D1 } }; S.rpg.inbox.push({ t: 'visto', id: id, d: D1 }); });
  S.km = 120; R.ensure(S, D1);
  assert.strictEqual(R.stateOf(S, 'manana'), 'visto', 'el Foco ya se alcanzó');
  ['espectro', 'carcelero', 'cuervo'].forEach(id => assert.strictEqual(R.stateOf(S, id), 'oculto'));
  assert.deepStrictEqual(S.rpg.inbox.map(m => m.id), ['manana']);
});
t('la migración es idempotente', () => {
  const S = base({ km: 70, lies: [true, false, true, false] }); R.ensure(S, D1); R.refresh(S, D1);
  const a = clone(S); R.ensure(S, D1); R.refresh(S, D1);
  assert.deepStrictEqual(S, a);
});
t('el código anterior conserva las mentiras: S.lies no cambia al migrar', () => {
  const S = base({ km: 70, lies: [true, true, false, false] }); R.ensure(S, D1);
  assert.deepStrictEqual(S.lies, [true, true, false, false]);
});
t('flujo completo del Acto I: visto, reconocido, desafío, cumplido, cobrado', () => {
  const S = base({ km: 10 }); R.ensure(S, D1); R.refresh(S, D1);
  assert.strictEqual(R.stateOf(S, 'susurrador'), 'visto');
  assert.ok(R.recognize(S, 'susurrador', D1));
  assert.ok(R.accept(S, 'susurrador', D1).ok);
  assert.strictEqual(R.tick(S, D1), null);
  S.slept = 1;
  assert.deepStrictEqual(R.tick(S, D1), { id: 'susurrador', train: false });
  assert.strictEqual(R.stateOf(S, 'susurrador'), 'cumplido');
  assert.strictEqual(S.lies[0], false, 'la mentira cae al cobrar, no antes');
  assert.ok(R.claim(S, 'susurrador', D1));
  assert.strictEqual(S.lies[0], true);
  assert.strictEqual(R.claim(S, 'susurrador', D1), null, 'no se cobra dos veces');
});
t('el Acto I va en orden: cada general aparece al vencer al anterior', () => {
  const S = base({ km: 70 }); R.ensure(S, D1);
  assert.deepStrictEqual(R.refresh(S, D1), ['susurrador'], 'con 70 km y nada vencido solo aparece el primero');
  S.lies[0] = true; assert.deepStrictEqual(R.refresh(S, D1), ['hipnotizador']);
  S.lies[1] = true; S.km = 40; assert.deepStrictEqual(R.refresh(S, D1), [], 'el tercero también pide sus 45 km');
});
t('solo un desafío activo a la vez y pausa sin pérdidas', () => {
  const S = base({ km: 120, lies: [true, true, true, true] }); R.ensure(S, D1); R.refresh(S, D1);
  R.recognize(S, 'manana', D1);
  assert.ok(R.accept(S, 'manana', D1).ok);
  assert.deepStrictEqual(R.accept(S, 'susurrador', D1), { ok: false, reason: 'active', active: 'manana' }, 'ni siquiera para entrenar');
  assert.ok(R.pause(S, 'manana'));
  assert.strictEqual(R.stateOf(S, 'manana'), 'reconocido');
  assert.ok(R.accept(S, 'susurrador', D1).ok);
});
t('cada prueba se mide con lo que se hace después de aceptar', () => {
  const S = base({ km: 70, lies: [true, true, true, false] }); R.ensure(S, D1); R.refresh(S, D1);
  R.ev(S, 'quest', { attr: 'foco' }, D1); // antes de aceptar: no cuenta
  R.recognize(S, 'eterno', D1); R.accept(S, 'eterno', D1);
  assert.strictEqual(R.progress(S, 'eterno', D1).have, 0);
  R.ev(S, 'quest', { attr: 'foco' }, D2);
  R.ev(S, 'quest', { attr: 'foco' }, D2);
  assert.strictEqual(R.progress(S, 'eterno', D2).have, 1, 'dos misiones el mismo día cuentan un día');
  R.ev(S, 'quest', { attr: 'foco' }, '2026-12-04');
  assert.strictEqual(R.tick(S, '2026-12-04'), null, 'con 2 días todavía no');
  R.ev(S, 'quest', { attr: 'foco' }, '2026-12-09');
  assert.ok(R.tick(S, '2026-12-09'), 'el tercer día, aunque no sea seguido');
});
t('sesiones de 15 y de 25, descanso, tarde, misión nueva y día ligero', () => {
  const S = base(); R.ensure(S, D1);
  R.ev(S, 'session', { len: 15 }, D1); R.ev(S, 'session', { len: 45, late: true }, D1); R.ev(S, 'rest', {}, D1);
  R.ev(S, 'quest', { attr: 'cuerpo', fresh: true }, D1); R.ev(S, 'calmday', {}, D1); R.ev(S, 'calmday', {}, D1);
  assert.strictEqual(R.val(S, 's15'), 1); assert.strictEqual(R.val(S, 's25'), 1);
  assert.strictEqual(R.val(S, 'rests'), 1); assert.strictEqual(R.val(S, 'late'), 1);
  assert.strictEqual(R.val(S, 'fresh'), 1); assert.strictEqual(R.val(S, 'cuerpo'), 1);
  assert.strictEqual(R.val(S, 'calmday'), 1, 'el día ligero cuenta una vez por día');
});
t('el Señor del Mañana se renueva cada día sin pérdidas', () => {
  const S = base({ km: 120, lies: [true, true, true, true] }); R.ensure(S, D1); R.refresh(S, D1);
  R.recognize(S, 'manana', D1); R.accept(S, 'manana', D1);
  S.sessions = 1; // expedición el mismo día
  assert.strictEqual(R.progress(S, 'manana', D1).have, 1);
  const S2 = base({ km: 120, lies: [true, true, true, true] }); R.ensure(S2, D1); R.refresh(S2, D1);
  R.recognize(S2, 'manana', D1); R.accept(S2, 'manana', D1);
  S2.sessions = 0;
  assert.strictEqual(R.progress(S2, 'manana', D2).have, 0, 'al día siguiente empieza de nuevo');
  S2.sessions = 1;
  assert.strictEqual(R.progress(S2, 'manana', D2).have, 1);
  assert.strictEqual(R.stateOf(S2, 'manana'), 'desafio', 'sigue activo, no falla');
});
t('el segundo general de una región aparece al vencer al primero; el Rey con los 12', () => {
  const S = base({ km: 120, lies: [true, true, true, true] }); R.ensure(S, D1); R.refresh(S, D1);
  assert.strictEqual(R.stateOf(S, 'perfeccionista'), 'oculto');
  R.recognize(S, 'manana', D1); R.accept(S, 'manana', D1); S.sessions = 1; R.tick(S, D1); R.claim(S, 'manana', D1);
  R.refresh(S, D1);
  assert.strictEqual(R.stateOf(S, 'perfeccionista'), 'visto');
  D.BOSSES.forEach(b => { if (!R.isWon(S, b)) { S.rpg.b[b.id] = { st: 'vencido', at: {} }; } });
  R.refresh(S, D1);
  assert.strictEqual(R.stateOf(S, 'rey'), 'oculto', 'con los 12 pero sin llegar a la Torre, el Rey no aparece');
  S.km = D.REY.km; R.refresh(S, D1);
  assert.strictEqual(R.stateOf(S, 'rey'), 'oculto', 'el Lord Vampiro le cierra el paso');
  S.rpg.b.vampiro.st = 'vencido'; R.refresh(S, D1);
  assert.strictEqual(R.stateOf(S, 'rey'), 'visto');
  assert.strictEqual(R.regionsFree(S), 4);
});
t('la Gran Expedición pide los 4 atributos y una expedición', () => {
  const S = base({ km: D.REY.km, lies: [true, true, true, true] }); R.ensure(S, D1);
  D.BOSSES.forEach(b => { S.rpg.b[b.id] = { st: 'vencido', at: {} }; }); S.rpg.b.vampiro = { st: 'vencido', at: {} }; R.refresh(S, D1);
  R.recognize(S, 'rey', D1); R.accept(S, 'rey', D1);
  ['foco', 'calma', 'cuerpo'].forEach(a => R.ev(S, 'quest', { attr: a }, D1));
  S.sessions = 3;
  assert.strictEqual(R.progress(S, 'rey', D1).have, 4);
  R.ev(S, 'quest', { attr: 'vinculos' }, D2);
  assert.deepStrictEqual(R.tick(S, D2), { id: 'rey', train: false });
});
t('entrenar en una mazmorra vencida no da recompensa y suma una repetición', () => {
  const S = base({ km: 10, lies: [true, false, false, false] }); R.ensure(S, D1);
  assert.ok(R.accept(S, 'susurrador', D1).train);
  S.slept = 1;
  assert.deepStrictEqual(R.tick(S, D1), { id: 'susurrador', train: true, mith: true });
  assert.strictEqual(R.reps(S), 1);
  assert.deepStrictEqual(S.rpg.claim, []);
});
t('los rangos suben de uno en uno, varios a la vez, y nunca bajan', () => {
  const S = base({ xp: 1000, sessions: 12, attrs: { foco: 12, calma: 8, cuerpo: 0, vinculos: 0 }, lies: [true, true, true, false] }); R.ensure(S, D1);
  for (let i = 1; i <= 6; i++) R.ev(S, 'quest', { attr: 'foco' }, '2026-11-0' + i);
  assert.deepStrictEqual(R.checkRank(S).map(r => r.id), ['D', 'C']);
  S.xp = 0;
  assert.deepStrictEqual(R.checkRank(S), []);
  assert.strictEqual(R.rank(S).id, 'C');
});
t('semanales: rotación estable, cobro único, bono y sin nada negativo en una semana vacía', () => {
  const S = base(); R.ensure(S, D1);
  const w = R.weekly(S, D1);
  assert.strictEqual(w.items.length, 3);
  assert.strictEqual(new Set(w.items.map(i => i.id)).size, 3);
  assert.deepStrictEqual(R.weekly(S, '2026-12-06').items.map(i => i.id), w.items.map(i => i.id), 'misma semana, mismas misiones');
  assert.ok(w.items.every(i => !i.done && !i.paid));
  // completar las 3 de esta semana
  for (const k of ['2026-11-30', '2026-12-01', '2026-12-02']) {
    R.ev(S, 'quest', { attr: 'cuerpo', late: true }, k); R.ev(S, 'quest', { attr: 'vinculos' }, k); R.ev(S, 'quest', { attr: 'calma' }, k);
    R.ev(S, 'session', { len: 25 }, k); R.ev(S, 'rest', {}, k);
  }
  const ids = R.weekly(S, D2).items.map(i => i.id);
  assert.ok(R.weekly(S, D2).items.every(i => i.done), JSON.stringify(R.weekly(S, D2).items));
  assert.strictEqual(R.payWeekly(S, ids[0], D2), D.WEEKLY_XP);
  assert.strictEqual(R.payWeekly(S, ids[0], D2), 0, 'no se cobra dos veces');
  R.payWeekly(S, ids[1], D2);
  assert.strictEqual(R.payWeekly(S, ids[2], D2), D.WEEKLY_XP + D.WEEKLY_BONUS);
  assert.strictEqual(R.weekly(S, '2026-12-08').items.every(i => !i.paid), true, 'la semana siguiente empieza limpia');
});
t('especiales por tramos sobre los atributos', () => {
  const S = base({ attrs: { foco: 16, calma: 0, cuerpo: 0, vinculos: 0 } }); R.ensure(S, D1);
  assert.strictEqual(R.paySpecial(S, 'foco'), D.SPECIAL_XP);
  assert.strictEqual(R.paySpecial(S, 'foco'), D.SPECIAL_XP, 'el segundo tramo (15) también está cumplido');
  assert.strictEqual(R.paySpecial(S, 'foco'), 0);
  assert.strictEqual(R.paySpecial(S, 'calma'), 0);
});
t('el regreso solo cuenta tras 3 días o más', () => {
  const S = base(); R.ensure(S, D1);
  assert.strictEqual(R.returnCheck(S, D2), 0);
  assert.strictEqual(R.returnCheck(S, '2026-12-06'), 4);
  assert.strictEqual(S.rpg.cnt.returns, 1);
});
t('el registro diario se recorta a 120 días sin perder el total de días', () => {
  const S = base(); R.ensure(S, D1);
  for (let i = 0; i < 150; i++) { const d = new Date(Date.UTC(2026, 0, 1) + i * 86400000).toISOString().slice(0, 10); R.ev(S, 'quest', { attr: 'foco' }, d); }
  assert.strictEqual(Object.keys(S.rpg.log).length, 120);
  assert.strictEqual(R.daysCount(S), 150);
});
t('el Dullahan aparece de improviso tras 8 generales, es opcional y no cuenta como general', () => {
  const S = base(); R.ensure(S, D1);
  const won = n => D.BOSSES.slice(0, n).forEach(b => { S.rpg.b[b.id] = { st: 'vencido', at: {} }; if (b.act === 1) S.lies[b.lie] = true; });
  const dayOk = k => Math.floor(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8)) / 86400000) % 3 === 0;
  const days = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'], yes = days.find(dayOk), no = days.find(k => !dayOk(k));
  won(7); assert.ok(!R.refresh(S, yes).includes('dullahan'), 'con 7 generales no aparece');
  won(8); assert.ok(!R.refresh(S, no).includes('dullahan'), 'no aparece todos los días');
  assert.ok(R.refresh(S, yes).includes('dullahan'));
  assert.strictEqual(R.stateOf(S, 'dullahan'), 'visto', 'trae mentira: hay que reconocerla');
  assert.strictEqual(R.wonCount(S), 8);
  S.rpg.b.dullahan.st = 'vencido'; assert.strictEqual(R.wonCount(S), 8, 'vencerlo no suma generales');
});
t('el Dullahan no aparece si el Rey ya cayó', () => {
  const S = base(); R.ensure(S, D1);
  D.BOSSES.forEach(b => { S.rpg.b[b.id] = { st: 'vencido', at: {} }; if (b.act === 1) S.lies[b.lie] = true; });
  S.rpg.b.rey = { st: 'vencido', at: {} };
  ['2026-12-01', '2026-12-02', '2026-12-03'].forEach(k => assert.ok(!R.refresh(S, k).includes('dullahan')));
});
t('el Lord Vampiro sale tras los 12 generales, se vence de noche y abre el paso al Rey', () => {
  const S = base({ km: D.REY.km, lies: [true, true, true, true] }); R.ensure(S, D1);
  const win = bs => bs.forEach(b => { S.rpg.b[b.id] = { st: 'vencido', at: {} }; });
  win(D.BOSSES.slice(0, 11)); assert.ok(!R.refresh(S, D1).includes('vampiro'), 'con 11 no aparece');
  assert.ok(!R.lordBlocks(S));
  win(D.BOSSES); let news = R.refresh(S, D1);
  assert.ok(news.includes('vampiro') && !news.includes('rey')); assert.ok(R.lordBlocks(S));
  R.recognize(S, 'vampiro', D1); assert.ok(R.accept(S, 'vampiro', D1).ok);
  R.ev(S, 'quest', { attr: 'foco' }, D1); R.ev(S, 'quest', { attr: 'foco', late: true }, D1); R.ev(S, 'session', { len: 15, late: true }, D1);
  assert.strictEqual(R.tick(S, D1), null, 'solo cuentan las de después de las 18:00');
  R.ev(S, 'quest', { attr: 'calma', late: true }, D2);
  assert.deepStrictEqual(R.tick(S, D2), { id: 'vampiro', train: false });
  assert.ok(!R.refresh(S, D2).includes('rey'), 'el Rey espera a que se cobre');
  R.claim(S, 'vampiro', D2); assert.ok(R.refresh(S, D2).includes('rey')); assert.ok(!R.lordBlocks(S));
  assert.strictEqual(R.wonCount(S), 12, 'no cuenta como general');
});
t('el Lord Vampiro no bloquea a quien ya había avistado o vencido al Rey', () => {
  const S = base({ km: D.REY.km, lies: [true, true, true, true] }); R.ensure(S, D1);
  D.BOSSES.forEach(b => { S.rpg.b[b.id] = { st: 'vencido', at: {} }; });
  S.rpg.b.rey = { st: 'visto', at: {} }; assert.ok(R.refresh(S, D1).includes('vampiro'), 'aparece, pero es opcional');
  assert.ok(!R.lordBlocks(S)); assert.strictEqual(R.stateOf(S, 'rey'), 'visto');
  delete S.rpg.b.vampiro; S.rpg.b.rey.st = 'vencido'; assert.ok(!R.refresh(S, D1).includes('vampiro'));
});
t('el mithril: 1 al día por entrenar, y Brann forja cada pieza una sola vez', () => {
  const S = base({ km: 10, lies: [true, false, false, false] }); R.ensure(S, D1);
  const train = d => { assert.ok(R.accept(S, 'susurrador', d).train); S.slept++; return R.tick(S, d).mith; };
  assert.strictEqual(train(D1), true); assert.strictEqual(train(D1), false, 'el segundo del día no da');
  assert.strictEqual(S.rpg.mith, 1); assert.strictEqual(train(D2), true);
  assert.strictEqual(R.forge(S, 'collar', D2), null, 'con 2 no alcanza'); assert.strictEqual(S.rpg.mith, 2);
  S.rpg.mith = 4; assert.strictEqual(R.forge(S, 'collar', D2).id, 'collar');
  assert.strictEqual(S.rpg.mith, 1); assert.strictEqual(S.rpg.forge.collar, D2);
  S.rpg.mith = 9; assert.strictEqual(R.forge(S, 'collar', D2), null, 'no se forja dos veces'); assert.strictEqual(R.forge(S, 'nada', D2), null);
  R.ensure(S, D2); assert.strictEqual(S.rpg.mith, 9, 'ensure no lo borra');
  const sp = require(path.join(__dirname, '..', 'public', 'assets', 'characters', 'sprites.json'));
  D.FORGE.forEach(p => assert.ok(sp.mithril.rows.includes(p.id)));
});
t('las bestias despiertan de una en una tras la Coronación y se vencen con su prueba', () => {
  const S = base(); R.ensure(S, D1);
  assert.ok(!R.refresh(S, D1).some(id => R.BY[id].ally), 'sin Coronación no despierta ninguna');
  S.coronado = true;
  assert.deepStrictEqual(R.refresh(S, D1).filter(id => R.BY[id].ally), ['grifo']);
  assert.strictEqual(R.stateOf(S, 'grifo'), 'reconocido', 'sin mentira: directa a la prueba');
  assert.ok(R.accept(S, 'grifo', D1).ok);
  for (let i = 0; i < 6; i++) R.ev(S, 'quest', { attr: 'foco' }, D1);
  assert.strictEqual(R.tick(S, D1), null);
  R.ev(S, 'quest', { attr: 'foco' }, D2);
  assert.deepStrictEqual(R.tick(S, D2), { id: 'grifo', train: false });
  assert.ok(!R.refresh(S, D2).includes('coloso'), 'la siguiente espera a que se cobre');
  assert.strictEqual(R.claim(S, 'grifo', D2).id, 'grifo');
  assert.deepStrictEqual(R.refresh(S, D2), ['coloso']);
  assert.strictEqual(R.BEASTS.map(b => b.id).join(), 'grifo,coloso,wyvern,oso,sleipnir,kitsune,kirin,manticora,fenrir');
});
t('cada bestia del Bestiario está completa y tiene su hoja', () => {
  const sp = require(path.join(__dirname, '..', 'public', 'assets', 'characters', 'sprites.json'));
  const all = D.BOSSES.concat([D.REY], D.EXTRA);
  assert.strictEqual(new Set(all.map(b => b.id)).size, all.length, 'ids únicos');
  assert.strictEqual(new Set(all.map(b => b.n)).size, all.length, 'números únicos');
  R.BEASTS.forEach(b => {
    ['name', 'dungeon', 'say', 'truth', 'story', 'scene', 'trial', 'reward'].forEach(k => assert.ok(b[k], b.id + ' sin ' + k));
    assert.ok(b.region || b.where, b.id + ' sin region ni where');
    assert.ok(sp[b.scene], b.id + ': no existe el escenario ' + b.scene);
    assert.deepStrictEqual((sp['jefe-' + b.id] || {}).rows, ['idle', 'ataque', 'golpe', 'aliado'], b.id + ' sin hoja jefe-' + b.id);
  });
});
console.log(n + ' pruebas correctas');
