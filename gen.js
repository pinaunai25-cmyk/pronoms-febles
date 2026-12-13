/* Generadors de frases infinites per practicar pronoms febles.
   Tot el que es genera surt de llistes tancades, revisades a mà. */
(function (root) {
const R = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const ap = s => s.replace(/'/g, '’');

/* ---------- formes ---------- */
// ordre de cada llista: P (darrere de consonant o u), R (darrere de vocal), F (davant de consonant), E (davant de vocal)
const S = { em: ['-me', "'m", 'em', "m'"], et: ['-te', "'t", 'et', "t'"], es: ['-se', "'s", 'es', "s'"], ens: ['-nos', "'ns", 'ens', 'ens'], us: ['-vos', '-us', 'us', 'us'], li: ['-li', '-li', 'li', 'li'], elsCI: ['-los', "'ls", 'els', 'els'], el: ['-lo', "'l", 'el', "l'"], la: ['-la', '-la', 'la', "l'"], elsCD: ['-los', "'ls", 'els', 'els'], les: ['-les', '-les', 'les', 'les'], ho: ['-ho', '-ho', 'ho', 'ho'], en: ['-ne', "'n", 'en', "n'"], hi: ['-hi', '-hi', 'hi', 'hi'] };
const T = {
 em: { el: ["-me'l", "-me'l", "me'l", "me l'"], la: ['-me-la', '-me-la', 'me la', "me l'"], els: ["-me'ls", "-me'ls", "me'ls", "me'ls"], les: ['-me-les', '-me-les', 'me les', 'me les'], en: ["-me'n", "-me'n", "me'n", "me n'"], hi: ["-m'hi", "-m'hi", "m'hi", "m'hi"], ho: ["-m'ho", "-m'ho", "m'ho", "m'ho"] },
 et: { el: ["-te'l", "-te'l", "te'l", "te l'"], la: ['-te-la', '-te-la', 'te la', "te l'"], els: ["-te'ls", "-te'ls", "te'ls", "te'ls"], les: ['-te-les', '-te-les', 'te les', 'te les'], en: ["-te'n", "-te'n", "te'n", "te n'"], hi: ["-t'hi", "-t'hi", "t'hi", "t'hi"], ho: ["-t'ho", "-t'ho", "t'ho", "t'ho"] },
 es: { el: ["-se'l", "-se'l", "se'l", "se l'"], la: ['-se-la', '-se-la', 'se la', "se l'"], els: ["-se'ls", "-se'ls", "se'ls", "se'ls"], les: ['-se-les', '-se-les', 'se les', 'se les'], en: ["-se'n", "-se'n", "se'n", "se n'"], hi: ["-s'hi", "-s'hi", "s'hi", "s'hi"], ho: ["-s'ho", "-s'ho", "s'ho", "s'ho"] },
 ens: { el: ['-nos-el', "'ns-el", 'ens el', "ens l'"], la: ['-nos-la', "'ns-la", 'ens la', "ens l'"], els: ['-nos-els', "'ns-els", 'ens els', 'ens els'], les: ['-nos-les', "'ns-les", 'ens les', 'ens les'], en: ['-nos-en', "'ns-en", 'ens en', "ens n'"], hi: ['-nos-hi', "'ns-hi", 'ens hi', 'ens hi'], ho: ['-nos-ho', "'ns-ho", 'ens ho', 'ens ho'] },
 us: { el: ['-vos-el', '-us-el', 'us el', "us l'"], la: ['-vos-la', '-us-la', 'us la', "us l'"], els: ['-vos-els', '-us-els', 'us els', 'us els'], les: ['-vos-les', '-us-les', 'us les', 'us les'], en: ['-vos-en', '-us-en', 'us en', "us n'"], hi: ['-vos-hi', '-us-hi', 'us hi', 'us hi'], ho: ['-vos-ho', '-us-ho', 'us ho', 'us ho'] },
 li: { el: ["-l'hi", "-l'hi", "l'hi", "l'hi"], la: ['-la-hi', '-la-hi', 'la hi', 'la hi'], els: ['-los-hi', "'ls-hi", 'els hi', 'els hi'], les: ['-les-hi', '-les-hi', 'les hi', 'les hi'], en: ["-li'n", "-li'n", "li'n", "li n'"], hi: ['-li-hi', '-li-hi', 'li hi', 'li hi'], ho: ['-li-ho', '-li-ho', 'li ho', 'li ho'] },
 elsCI: { el: ['-los-el', "'ls-el", 'els el', "els l'"], la: ['-los-la', "'ls-la", 'els la', "els l'"], els: ['-los-els', "'ls-els", 'els els', 'els els'], les: ['-los-les', "'ls-les", 'els les', 'els les'], en: ['-los-en', "'ls-en", 'els en', "els n'"], hi: ['-los-hi', "'ls-hi", 'els hi', 'els hi'], ho: ['-los-ho', "'ls-ho", 'els ho', 'els ho'] },
 el: { en: ["-l'en", "-l'en", "l'en", "el n'"], hi: ["-l'hi", "-l'hi", "l'hi", "l'hi"] },
 la: { en: ["-la'n", "-la'n", "la'n", "la n'"], hi: ['-la-hi', '-la-hi', 'la hi', 'la hi'] },
 elsCD: { en: ['-los-en', "'ls-en", 'els en', "els n'"], hi: ['-los-hi', "'ls-hi", 'els hi', 'els hi'] },
 les: { en: ['-les-en', '-les-en', 'les en', "les n'"], hi: ['-les-hi', '-les-hi', 'les hi', 'les hi'] },
 en: { hi: ["-n'hi", "-n'hi", "n'hi", "n'hi"] }
};
const col = k => k === 'elsCD' ? 'els' : k;
const form = (a, b, i) => b ? (T[a] && T[a][col(b)] ? T[a][col(b)][i] : null) : S[a][i];
// informal (només s'accepta en registre informal)
function informal(a, b, i) {
  if (a === 'li' && (b === 'la' || b === 'ho')) return T.li.el[i];
  if (a === 'li' && b === 'en') return T.en.hi[i];
  if (a === 'elsCI' && ['el', 'la', 'elsCD', 'les', 'ho'].includes(b)) return T.li.els[i];
  return null;
}
const V = /[aeiouàèéíïòóúü]/;
function posOf(word, post) {
  if (post) return /[aeioàèéíïòóú]$/.test(word) ? 1 : 0; // acabat en u o consonant: forma plena
  return /^h?[aeiouàèéíïòóúü]/i.test(word) ? 3 : 2;
}
function attach(f, word, post) {
  if (post) return word + f;
  return /'$/.test(f) ? f + word : f + ' ' + word;
}
const NAME = { em: 'em', et: 'et', es: 'es', ens: 'ens', us: 'us', li: 'li', elsCI: 'els', el: 'el', la: 'la', elsCD: 'els', les: 'les', ho: 'ho', en: 'en', hi: 'hi' };

/* ---------- lèxic ---------- */
const NOUNS = [['llibre', 'm', 's'], ['regal', 'm', 's'], ['pastís', 'm', 's'], ['cotxe', 'm', 's'], ['mòbil', 'm', 's'], ['diari', 'm', 's'], ['paquet', 'm', 's'], ['quadre', 'm', 's'], ['rellotge', 'm', 's'], ['jersei', 'm', 's'],
 ['carta', 'f', 's'], ['moto', 'f', 's'], ['clau', 'f', 's'], ['motxilla', 'f', 's'], ['revista', 'f', 's'], ['foto', 'f', 's'], ['jaqueta', 'f', 's'], ['pilota', 'f', 's'], ['guitarra', 'f', 's'], ['bicicleta', 'f', 's'],
 ['llibres', 'm', 'p'], ['regals', 'm', 'p'], ['paquets', 'm', 'p'], ['apunts', 'm', 'p'], ['mitjons', 'm', 'p'], ['documents', 'm', 'p'], ['bombons', 'm', 'p'], ['discos', 'm', 'p'], ['caramels', 'm', 'p'], ['croissants', 'm', 'p'],
 ['cartes', 'f', 'p'], ['claus', 'f', 'p'], ['fotos', 'f', 'p'], ['revistes', 'f', 'p'], ['galetes', 'f', 'p'], ['flors', 'f', 'p'], ['entrades', 'f', 'p'], ['sabates', 'f', 'p'], ['maduixes', 'f', 'p'], ['postals', 'f', 'p']];
const MASS = [['diners', 'm', 'p'], ['aigua', 'f', 's'], ['sucre', 'm', 's'], ['fruita', 'f', 's'], ['pa', 'm', 's'], ['llet', 'f', 's'], ['xocolata', 'f', 's'], ['paper', 'm', 's']];
const ART = { ms: 'el', fs: 'la', mp: 'els', fp: 'les' };
const DEM = { ms: 'aquest', fs: 'aquesta', mp: 'aquests', fp: 'aquestes' };
const POS = { ms: 'el seu', fs: 'la seva', mp: 'els seus', fp: 'les seves' };
const KEY = { ms: 'el', fs: 'la', mp: 'elsCD', fp: 'les' };
const NUM = { ms: ['un'], fs: ['una'], mp: ['dos', 'tres', 'quatre', 'cinc'], fp: ['dues', 'tres', 'quatre', 'cinc'] };
function cdDet() { const [n, g, nb] = R(NOUNS); const gn = g + nb; const d = R([ART, ART, DEM, POS]); return { txt: d[gn] + ' ' + n, k: KEY[gn], kind: 'det', why: 'CD determinat' }; }
function cdIndet() { const [n] = R(NOUNS.filter(x => x[2] === 'p').concat(MASS)); return { txt: n, k: 'en', kind: 'indet', why: 'CD indeterminat' }; }
function cdNum() { const [n, g, nb] = R(NOUNS); const q = R(NUM[g + nb]); return { txt: q + ' ' + n, k: 'en', rest: ' ' + q, kind: 'num', why: 'CD amb numeral (es repeteix el número)' }; }
function cdNeu() { return { txt: R(['això', 'allò']), k: 'ho', kind: 'neu', why: 'CD neutre' }; }

const CI3 = [['a la Maria', 'li'], ['a en Pere', 'li'], ['a l’àvia', 'li'], ['al professor', 'li'], ['a la Laia', 'li'], ['a en Marc', 'li'], ['a la veïna', 'li'], ['al meu cosí', 'li'], ['a la Júlia', 'li'], ['al director', 'li'],
 ['als nens', 'elsCI'], ['a les nenes', 'elsCI'], ['als avis', 'elsCI'], ['als alumnes', 'elsCI'], ['a les meves amigues', 'elsCI'], ['als veïns', 'elsCI'], ['als jugadors', 'elsCI'], ['a les cosines', 'elsCI']];
const CI12imp = [['a mi', 'em'], ['a nosaltres', 'ens']];
const CI12inf = [['a tu', 'et'], ['a vosaltres', 'us']];
const VDIT = [
 { p1: 'dono', imp: 'dona', impv: 'doneu', inf: 'donar' }, { p1: 'porto', imp: 'porta', impv: 'porteu', inf: 'portar' },
 { p1: 'deixo', imp: 'deixa', impv: 'deixeu', inf: 'deixar' }, { p1: 'regalo', imp: 'regala', impv: 'regaleu', inf: 'regalar' },
 { p1: 'torno', imp: 'torna', impv: 'torneu', inf: 'tornar' }, { p1: 'envio', imp: 'envia', impv: 'envieu', inf: 'enviar' },
 { p1: 'ensenyo', imp: 'ensenya', impv: 'ensenyeu', inf: 'ensenyar' }, { p1: 'ofereixo', imp: 'ofereix', impv: 'oferiu', inf: 'oferir' },
 { p1: 'compro', imp: 'compra', impv: 'compreu', inf: 'comprar' }, { p1: 'presto', imp: 'presta', impv: 'presteu', inf: 'prestar' }];
const TENSE = { p1: 'present', imp: 'imperatiu (tu)', impv: 'imperatiu (vosaltres)', inf: 'infinitiu', per: 'perífrasi' };

/* Munta la frase amb pronoms donada una funció de forma i el temps */
function assemble(tense, v, fn, rest) {
  // fn(i) retorna la forma a la posició i; v: objecte del verb
  rest = rest || '';
  const out = [];
  if (tense === 'p1') { const w = v.p1; out.push(cap(attach(fn(posOf(w, 0)), w, 0)) + rest); }
  else if (tense === 'imp' || tense === 'impv') { const w = v[tense]; out.push(cap(attach(fn(posOf(w, 1)), w, 1)) + rest); }
  else if (tense === 'inf') { const w = v.inf; out.push('Vull ' + attach(fn(posOf(w, 1)), w, 1) + rest); out.push(cap(attach(fn(2), 'vull', 0)) + ' ' + w + rest); }
  else if (tense === 'per') { const w = v.inf; out.push(cap(attach(fn(2), 'va', 0)) + ' ' + w + rest); out.push('Va ' + attach(fn(posOf(w, 1)), w, 1) + rest); }
  return out.map(s => ap(s + '.'));
}
function verbPhrase(tense, v) { return tense === 'p1' ? cap(v.p1) : tense === 'imp' || tense === 'impv' ? cap(v[tense]) : tense === 'inf' ? 'Vull ' + v.inf : 'Va ' + v.inf; }

/* Distractors: claus alternatives + formes ingènues */
function distract(tense, v, a, b, rest, answers, extra) {
  const c = [];
  const alt = (x, y) => { const ok = form(x, y, 0) != null; if (ok) c.push(assemble(tense, v, i => form(x, y, i), rest)[0]); };
  const swapCD = { el: ['la', 'en'], la: ['el', 'en'], elsCD: ['les', 'en'], les: ['elsCD', 'en'], en: ['el', 'les'], ho: ['el', 'en'], hi: ['en'] };
  const swapB2 = { hi: ['en'], en: ['hi'] };
  if (b) {
    (swapCD[b] || []).forEach(y => alt(a, y));
    (swapB2[b] || []).forEach(y => alt(a, y));
    if (a === 'li') alt('elsCI', b); if (a === 'elsCI') alt('li', b);
    if (['el', 'la', 'elsCD', 'les'].includes(a)) ({ el: ['la'], la: ['el'], elsCD: ['les'], les: ['elsCD'] })[a].forEach(x => alt(x, b));
    const inf = informal(a, b, 0); if (inf) c.push(assemble(tense, v, i => informal(a, b, i), rest)[0]);
    // ingènua: li sense convertir, o pronoms en ordre invers
    if (a === 'li' && ['el', 'la', 'elsCD', 'les'].includes(b)) c.push(assemble(tense, v, i => i >= 2 ? 'li ' + S[b][2] : '-li' + S[b][0].replace(/^-/, '-'), rest)[0]);
    c.push(assemble(tense, v, i => i >= 2 ? (S[b][2] + ' ' + S[a][2]) : (S[b][i] + S[a][0]), rest)[0]);
    if (tense === 'per') { const f2 = form(a, b, 2), fp = form(a, b, posOf(v.inf, 1)); c.push(ap(cap(attach(f2, 'va', 0)) + ' ' + v.inf + fp + rest + '.')); }
  }
  (extra || []).forEach(x => c.push(x));
  const seen = new Set(answers.map(norm));
  const out = [];
  for (const s of shuf(c)) { const k = norm(s); if (!seen.has(k)) { seen.add(k); out.push(s); } }
  return out.slice(0, 3);
}
function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`´]/g, "'").replace(/\s*-\s*/g, '-').replace(/\s*'\s*/g, "'").replace(/[.,;:!?¡¿«»"()]/g, '').replace(/\s+/g, ' ').trim(); }

/* ---------- COMBINACIONS ---------- */
function combo() {
  const kind = R(['ci', 'ci', 'ci', 'ci', 'cca', 'ccde', 'pred', 'nom', 'crv']);
  return ({ ci: comboCI, cca: comboCCa, ccde: comboCCde, pred: comboPred, nom: comboNom, crv: comboCRV })[kind]();
}
function pack(q, answers, opts, why, informalAns, tag) { return { q, a: answers[0], acc: answers, o: shuf([answers[0], ...opts]), ex: why, inf: informalAns || null, tag: tag || 'Combinacions' }; }
function comboCI() {
  const tense = R(['p1', 'p1', 'imp', 'impv', 'inf', 'per']); const v = R(VDIT);
  const cd = R([cdDet, cdDet, cdDet, cdIndet, cdNum, cdNeu])();
  let ci = R(CI3);
  if ((tense === 'imp' || tense === 'impv') && Math.random() < .25) ci = R(CI12imp);
  if (tense === 'inf' && Math.random() < .25) ci = R(CI12inf);
  const [ciTxt, a] = ci, b = cd.k, rest = cd.rest || '';
  const q = `${verbPhrase(tense, v)} [${cd.txt}] [${ciTxt}].`;
  const answers = assemble(tense, v, i => form(a, b, i), rest);
  const why = `${cd.why} → ${NAME[b]} · CI ${ciTxt} → ${NAME[a]}. ` + (a === 'li' && ['el', 'la', 'elsCD', 'les'].includes(b) ? 'Li passa a hi davant d’un CD determinat: ' : 'Combinació: ') + ap(form(a, b, 2)) + '.';
  const inf = informal(a, b, 0) ? assemble(tense, v, i => informal(a, b, i), rest) : null;
  return pack(q, answers, distract(tense, v, a, b, rest, answers), why, inf);
}
const VPOS = [{ p1: 'poso', imp: 'posa', impv: 'poseu', inf: 'posar' }, { p1: 'guardo', imp: 'guarda', impv: 'guardeu', inf: 'guardar' }, { p1: 'deixo', imp: 'deixa', impv: 'deixeu', inf: 'deixar' }, { p1: 'amago', imp: 'amaga', impv: 'amagueu', inf: 'amagar' }];
const LLOCA = ['a la taula', 'al calaix', 'a la motxilla', 'a l’armari', 'a la nevera', 'al cotxe', 'a la prestatgeria', 'a la capsa'];
function comboCCa() {
  const tense = R(['p1', 'imp', 'impv', 'inf', 'per']); const v = R(VPOS);
  const cd = R([cdDet, cdDet, cdIndet])(); const ll = R(LLOCA);
  const a = cd.k, b = 'hi';
  const q = `${verbPhrase(tense, v)} [${cd.txt}] [${ll}].`;
  const answers = assemble(tense, v, i => form(a, b, i));
  const why = `${cd.why} → ${NAME[a]} · CC de lloc → hi: ${ap(form(a, b, 2))}.`;
  let ds = distract(tense, v, a, b, '', answers);
  if (ds.length < 3) { const one = k => assemble(tense, v, i => S[k][i])[0]; [one('hi'), one('en'), assemble(tense, v, i => form('el', 'hi', i))[0]].forEach(x => { if (x && !answers.includes(x) && !ds.includes(x) && ds.length < 3) ds.push(x); }); }
  return pack(q, answers, ds, why);
}
const VTREU = [{ p1: 'trec', imp: 'treu', impv: 'traieu', inf: 'treure' }, { p1: 'agafo', imp: 'agafa', impv: 'agafeu', inf: 'agafar' }];
const LLOCDE = ['de la nevera', 'del calaix', 'de la capsa', 'de l’armari', 'de la motxilla', 'del cotxe', 'del rebost', 'de la prestatgeria'];
function comboCCde() {
  const tense = R(['p1', 'imp', 'impv', 'inf', 'per']); const v = R(VTREU);
  const cd = cdDet(); const ll = R(LLOCDE);
  const a = cd.k, b = 'en';
  const q = `${verbPhrase(tense, v)} [${cd.txt}] [${ll}].`;
  const answers = assemble(tense, v, i => form(a, b, i));
  const why = `${cd.why} → ${NAME[a]} · CC de lloc amb «de» → en: ${ap(form(a, b, 2))}.`;
  return pack(q, answers, distract(tense, v, a, b, '', answers), why);
}
const PRED = [['la porta', 'fs', ['oberta', 'tancada']], ['les finestres', 'fp', ['obertes', 'tancades']], ['el cotxe', 'ms', ['brut', 'net']], ['els papers', 'mp', ['desordenats', 'escampats']], ['la camisa', 'fs', ['bruta', 'descordada']], ['els pantalons', 'mp', ['trencats', 'bruts']], ['la feina', 'fs', ['endarrerida', 'acabada']], ['el llum', 'ms', ['encès', 'apagat']], ['les sabates', 'fp', ['brutes', 'mullades']]];
const VPRED = [{ p1: 'deixo', imp: 'deixa', impv: 'deixeu', inf: 'deixar', t: ['p1', 'imp', 'impv', 'inf', 'per'] }, { p1: 'trobo', inf: 'trobar', t: ['p1', 'per'] }, { p1: 'tinc', inf: 'tenir', t: ['p1', 'per'] }, { p1: 'porto', imp: 'porta', impv: 'porteu', inf: 'portar', t: ['p1', 'per'] }];
function comboPred() {
  const v = R(VPRED); const tense = R(v.t); const [n, gn, adjs] = R(PRED); const adj = R(adjs);
  const a = KEY[gn], b = 'hi';
  const q = `${verbPhrase(tense, v)} [${n}] [${adj}].`;
  const answers = assemble(tense, v, i => form(a, b, i));
  const why = `CD ${n} → ${NAME[a]} · predicatiu (${adj}, concorda amb el CD) → hi: ${ap(form(a, b, 2))}.`;
  return pack(q, answers, distract(tense, v, a, b, '', answers), why);
}
const NOMP = [['la Joana', 'fs'], ['en Pere', 'ms'], ['la Marta', 'fs'], ['en Jordi', 'ms'], ['les noies', 'fp'], ['els nois', 'mp'], ['l’Anna', 'fs'], ['l’Arnau', 'ms']];
const ROLE = { delegat: { ms: 'delegat', fs: 'delegada', mp: 'delegats', fp: 'delegades' }, president: { ms: 'president', fs: 'presidenta', mp: 'presidents', fp: 'presidentes' }, capita: { ms: 'capità', fs: 'capitana', mp: 'capitans', fp: 'capitanes' }, director: { ms: 'director', fs: 'directora', mp: 'directors', fp: 'directores' } };
function comboNom() {
  const [p, gn] = R(NOMP); const role = R(Object.values(ROLE))[gn]; const vb = R(['van nomenar', 'van elegir', 'han nomenat', 'han elegit']);
  const a = KEY[gn], b = 'en';
  const q = `${cap(vb)} [${role}] [${p}].`;
  const f = form(a, b, posOf(vb, 0));
  const answers = [ap(cap(attach(f, vb, 0)) + '.')];
  if (vb.startsWith('van')) { const inf = vb.split(' ')[1]; answers.push(ap('Van ' + inf + form(a, b, 0) + '.')); }
  const wrong = [ap(cap(attach(f, vb, 0)) + ' ' + role + '.'), ap(cap(attach(form(a, 'hi', posOf(vb, 0)), vb, 0)) + '.'), ap(cap(attach(S[a][posOf(vb, 0)], vb, 0)) + ' ' + role + '.'), ap(cap(attach(form(({ el: 'la', la: 'el', elsCD: 'les', les: 'elsCD' })[a], 'en', posOf(vb, 0)), vb, 0)) + '.')];
  const why = `CD ${p} → ${NAME[a]} · predicatiu de nomenar o elegir → en: ${ap(f)}. No repeteixis «${role}»: el pronom ja el substitueix.`;
  return pack(q, answers, shuf(wrong.filter(x => !answers.map(norm).includes(norm(x)))).slice(0, 3), why);
}
const TOPIC = ['de música', 'del viatge', 'de l’examen', 'de política', 'de les vacances', 'del partit', 'de la pel·lícula'];
function comboCRV() {
  const tense = R(['p1', 'imp', 'inf', 'per']); const v = { p1: 'parlo', imp: 'parla', impv: 'parleu', inf: 'parlar' };
  const [ciTxt, a] = R(CI3); const t = R(TOPIC); const b = 'en';
  const q = `${verbPhrase(tense, v)} [${t}] [${ciTxt}].`;
  const answers = assemble(tense, v, i => form(a, b, i));
  const why = `CRV amb «de» → en · CI → ${NAME[a]}: ${ap(form(a, b, 2))}.`;
  const inf = informal(a, b, 0) ? assemble(tense, v, i => informal(a, b, i)) : null;
  return pack(q, answers, distract(tense, v, a, b, '', answers), why, inf);
}

/* ---------- UN SOL PRONOM / FUNCIÓ ---------- */
const SUBJ = ['La Laia', 'En Marc', 'La Júlia', 'En Pau', 'La meva germana', 'El professor', 'La Clara', 'En Biel'];
// verbs transitius en 3a persona (forma, comença per vocal?)
const VTR = ['compra', 'llegeix', 'busca', 'porta', 'mira', 'necessita', 'agafa', 'endreça', 'obre', 'vol', 'guarda'];
function pre(k, verb) { return attach(S[k][posOf(verb, 0)], verb, 0); }
function one(onlyPron) {
  const g = R(onlyPron ? ONE_P : ONE_F)();
  return g;
}
function item(q, fn, pr, out, why) { return { q, fn, pr, out: ap(out), ex: why + ' → ' + ap(out) }; }
const GEN1 = {
  cdDet() { const s = R(SUBJ), v = R(VTR), c = cdDet(); return item(`${s} ${v} [${c.txt}].`, 'CD', NAME[c.k], `${s} ${pre(c.k, v)}.`, 'CD determinat'); },
  cdIndet() { const s = R(SUBJ), v = R(['compra', 'busca', 'porta', 'necessita', 'agafa', 'vol', 'guarda']), c = R([cdIndet, cdNum])(); return item(`${s} ${v} [${c.txt}].`, 'CD', 'en', `${s} ${pre('en', v)}${c.rest || ''}.`, c.why); },
  cdNeu() { const s = R(SUBJ); const [v, o] = R([['diu', 'que plourà'], ['sap', 'que vindràs'], ['vol', 'que estudiïs'], ['explica', 'això'], ['pensa', 'que és fàcil'], ['diu', 'allò'], ['entén', 'el que li dius']]); return item(`${s} ${v} [${o}].`, 'CD', 'ho', `${s} ${pre('ho', v)}.`, 'CD neutre o oració subordinada'); },
  cdTrampa() { const [s, v, o, k] = R([['Aquesta música', 'molesta', 'els veïns', 'elsCD'], ['La notícia', 'preocupa', 'la Maria', 'la'], ['El soroll', 'molesta', 'el nadó', 'el'], ['Aquests temes', 'interessen', 'les alumnes', 'les'], ['La pel·lícula', 'impressiona', 'els nens', 'elsCD'], ['La resposta', 'sorprèn', 'el professor', 'el'], ['El viatge', 'cansa', 'l’àvia', 'la'], ['Aquest pintor', 'apassiona', 'la Laia', 'la']]); return item(`${s} ${v} [${o}].`, 'CD', NAME[k], `${s} ${pre(k, v)}.`, 'Aquest verb és transitiu: porta CD, no CI'); },
  ci() { const s = R(SUBJ); const [v, o] = R([['escriu', 'una carta'], ['dona', 'un regal'], ['porta', 'flors'], ['explica', 'un conte'], ['envia', 'un missatge'], ['compra', 'un pastís'], ['ensenya', 'les fotos']]); const [c, k] = R(CI3); return item(`${s} ${v} ${o} [${c}].`, 'CI', NAME[k], `${s} ${pre(k, v)} ${o}.`, k === 'li' ? 'CI singular' : 'CI plural'); },
  ciVerb() { const s = R(SUBJ); const v = R(['telefona', 'truca', 'escriu']); const [c, k] = R(CI3); return item(`${s} ${v} [${c}].`, 'CI', NAME[k], `${s} ${pre(k, v)}.`, `${v === 'escriu' ? 'Escriure a algú' : 'Telefonar i trucar demanen'} CI`); },
  crvDe() { const s = R(SUBJ); const [v, o, out] = R([['parla', 'de música', 'en parla'], ['es queixa', 'del soroll', 'se’n queixa'], ['s’oblida', 'de les claus', 'se n’oblida'], ['es recorda', 'de l’àvia', 'se’n recorda'], ['es burla', 'dels companys', 'se’n burla'], ['s’adona', 'de l’error', 'se n’adona'], ['es penedeix', 'del que va dir', 'se’n penedeix'], ['depèn', 'dels pares', 'en depèn']]); return item(`${s} ${v} [${o}].`, 'CRV', 'en', `${s} ${out}.`, 'CRV amb «de» → en'); },
  crvHi() { const s = R(SUBJ); const [v, o, out] = R([['confia', 'en els amics', 'hi confia'], ['pensa', 'en les vacances', 'hi pensa'], ['s’acostuma', 'al soroll', 's’hi acostuma'], ['renuncia', 'al premi', 'hi renuncia'], ['insisteix', 'en el tema', 'hi insisteix'], ['compta', 'amb la Laia', 'hi compta'], ['es dedica', 'a la música', 's’hi dedica'], ['s’interessa', 'per la història', 's’hi interessa']]); return item(`${s} ${v} [${o}].`, 'CRV', 'hi', `${s} ${out}.`, 'CRV amb una preposició que no és «de» → hi'); },
  atrHo() { const [s, g] = R([['La Laia', 'fs'], ['En Marc', 'ms'], ['Les noies', 'fp'], ['Els nens', 'mp']]); const pl = g[1] === 'p'; const v = R(pl ? ['són', 'semblen', 'estan'] : ['és', 'sembla', 'està']); const adj = R([{ ms: 'cansat', fs: 'cansada', mp: 'cansats', fp: 'cansades' }, { ms: 'simpàtic', fs: 'simpàtica', mp: 'simpàtics', fp: 'simpàtiques' }, { ms: 'content', fs: 'contenta', mp: 'contents', fp: 'contentes' }, { ms: 'nerviós', fs: 'nerviosa', mp: 'nerviosos', fp: 'nervioses' }])[g]; return item(`${s} ${v} [${adj}].`, 'Atribut', 'ho', `${s} ${pre('ho', v)}.`, 'Atribut no determinat (adjectiu) → ho'); },
  atrDet() { const [s, v, o, k] = R([['La Laia', 'és', 'la delegada', 'la'], ['En Marc', 'és', 'el capità', 'el'], ['Aquests nois', 'són', 'els guanyadors', 'elsCD'], ['Aquelles noies', 'són', 'les millors', 'les'], ['Aquest', 'és', 'el meu germà', 'el'], ['Aquella', 'és', 'la teva professora', 'la']]); return item(`${s} ${v} [${o}].`, 'Atribut', NAME[k], `${s} ${pre(k, v)}.`, 'Atribut determinat → el, la, els, les'); },
  pred() { const [s, g] = R([['La Laia', 'fs'], ['En Marc', 'ms'], ['Les noies', 'fp'], ['Els nens', 'mp']]); const pl = g[1] === 'p'; const v = R(pl ? ['arriben', 'caminen', 'tornen', 'dormen', 'viuen'] : ['arriba', 'camina', 'torna', 'dorm', 'viu']); const adj = R([{ ms: 'cansat', fs: 'cansada', mp: 'cansats', fp: 'cansades' }, { ms: 'tranquil', fs: 'tranquil·la', mp: 'tranquils', fp: 'tranquil·les' }, { ms: 'content', fs: 'contenta', mp: 'contents', fp: 'contentes' }, { ms: 'xop', fs: 'xopa', mp: 'xops', fp: 'xopes' }])[g]; return item(`${s} ${v} [${adj}].`, 'Predicatiu', 'hi', `${s} ${pre('hi', v)}.`, 'Predicatiu (adjectiu que concorda, amb verb no copulatiu) → hi'); },
  predEn() { const [s, v, o, out] = R([['En Jordi', 'es diu', 'Jordi Puig', 'se’n diu'], ['La Marta', 'es fa', 'vegetariana', 'se’n fa'], ['El meu cosí', 'es fa', 'metge', 'se’n fa'], ['La nena', 'es diu', 'Aina', 'se’n diu']]); return item(`${s} ${v} [${o}].`, 'Predicatiu', 'en', `${s} ${out}.`, 'Predicatiu de dir-se o fer-se → en'); },
  ccHi() { const s = R(SUBJ); const [v, o, t] = R([['dina', 'a la cuina', 'lloc'], ['estudia', 'a la biblioteca', 'lloc'], ['viu', 'a Girona', 'lloc'], ['treballa', 'a l’hospital', 'lloc'], ['parla', 'amb calma', 'manera'], ['camina', 'de pressa', 'manera'], ['escriu', 'amb llapis', 'instrument'], ['pinta', 'amb ceres', 'instrument'], ['va', 'al cine', 'lloc'], ['condueix', 'amb compte', 'manera'], ['camina', 'de puntetes', 'manera']]); return item(`${s} ${v} [${o}].`, 'CC', 'hi', `${s} ${pre('hi', v)}.`, `CC de ${t}` + (t === 'manera' && o.startsWith('de') ? ' (tots els de manera fan hi, encara que portin «de»)' : '') + ' → hi'); },
  ccEn() { const s = R(SUBJ); const [v, o] = R([['torna', 'de l’escola'], ['ve', 'del cine'], ['surt', 'de la platja'], ['torna', 'del mercat'], ['surt', 'del metro'], ['ve', 'de Lleida']]); return item(`${s} ${v} [${o}].`, 'CC', 'en', `${s} ${pre('en', v)}.`, 'CC de lloc amb «de» → en'); },
  cn() { const s = R(SUBJ); const [v, n, o] = R([['recorda', 'el nom', 'de la cançó'], ['veu', 'el cim', 'del turó'], ['coneix', 'l’autor', 'del llibre'], ['llegeix', 'el final', 'de la novel·la'], ['mira', 'la portada', 'del diari']]); return item(`${s} ${v} ${n} [${o}].`, 'CN', 'en', `${s} ${pre('en', v)} ${n}.`, 'CN amb «de» → en'); },
  subjIndet() { const [v, o] = R([['Han arribat', 'cartes'], ['Falten', 'cadires'], ['Queden', 'galetes'], ['Han vingut', 'turistes'], ['Surten', 'notícies'], ['Hi ha', 'entrades']]); const out = v === 'Hi ha' ? 'N’hi ha' : cap(pre('en', v.charAt(0).toLowerCase() + v.slice(1))); return item(`${v} [${o}].`, 'Subjecte', 'en', out + '.', 'Subjecte indeterminat → en'); },
  subjAgr() { const [ci, v, o] = R([['A la Laia', 'li agraden', 'les maduixes'], ['Als nens', 'els agrada', 'el futbol'], ['A en Marc', 'li importen', 'les notes'], ['A mi', 'em fa por', 'la foscor'], ['A l’àvia', 'li molesta', 'el soroll']]); return { q: `${ci} ${v} [${o}].`, fn: 'Subjecte', pr: null, out: '', ex: 'Amb agradar, importar o molestar (en aquest ús), el que agrada és el subjecte: concorda amb el verb.' }; },
  cadj() { const [s, v, a, o] = R([['La Laia', 'està', 'contenta', 'de la nota'], ['El problema', 'és', 'difícil', 'de resoldre'], ['En Marc', 'està', 'cansat', 'de la feina'], ['La capsa', 'és', 'plena', 'de galetes'], ['Els nens', 'estan', 'farts', 'de deures']]); return { q: `${s} ${v} ${a} [${o}].`, fn: 'C. Adj.', pr: null, out: '', ex: `Complementa l’adjectiu «${a}» → complement de l’adjectiu.` }; }
};
const ONE_P = [GEN1.cdDet, GEN1.cdDet, GEN1.cdIndet, GEN1.cdNeu, GEN1.cdTrampa, GEN1.ci, GEN1.ciVerb, GEN1.crvDe, GEN1.crvHi, GEN1.atrHo, GEN1.atrDet, GEN1.pred, GEN1.predEn, GEN1.ccHi, GEN1.ccEn, GEN1.cn, GEN1.subjIndet];
const ONE_F = ONE_P.concat([GEN1.subjAgr, GEN1.cadj]);
const FN = ['Subjecte', 'CD', 'CI', 'CRV', 'Atribut', 'Predicatiu', 'CC', 'CN', 'C. Adj.'];
const PRN = ['el', 'la', 'els', 'les', 'en', 'ho', 'hi', 'li'];
function genPronom() { const g = one(true); const o = shuf([g.pr, ...shuf(PRN.filter(x => x !== g.pr)).slice(0, 3)]); return { q: g.q, a: g.pr, acc: [g.pr], o, ex: g.ex, tag: 'Quin pronom?' }; }
function genFuncio() { const g = one(false); const o = shuf([g.fn, ...shuf(FN.filter(x => x !== g.fn)).slice(0, 3)]); return { q: g.q, a: g.fn, acc: [g.fn], o, ex: g.ex, tag: 'Quina funció?' }; }

/* ---------- FORMES ---------- */
const VF_POST = [['porta', 'imperatiu'], ['compra', 'imperatiu'], ['agafa', 'imperatiu'], ['mira', 'imperatiu'], ['renta', 'imperatiu'], ['tanca', 'imperatiu'], ['escolta', 'imperatiu'], ['deixa', 'imperatiu'], ['envia', 'imperatiu'], ['veure', 'infinitiu'], ['fes', 'imperatiu'], ['beu', 'imperatiu'], ['treu', 'imperatiu'], ['escriu', 'imperatiu'], ['doneu', 'imperatiu'], ['porteu', 'imperatiu'], ['compreu', 'imperatiu'], ['mireu', 'imperatiu'], ['comprar', 'infinitiu'], ['portar', 'infinitiu'], ['llegir', 'infinitiu'], ['obrir', 'infinitiu'], ['fer', 'infinitiu'], ['mirant', 'gerundi'], ['comprant', 'gerundi'], ['llegeix', 'imperatiu'], ['dient', 'gerundi']];
const VF_PRE = ['compro', 'porto', 'mirem', 'veig', 'dono', 'tanco', 'busco', 'llegeixo', 'agafo', 'obro', 'escolto', 'envio', 'he vist', 'hem comprat', 'explico', 'amago', 'he trobat'];
const PRF = ['el', 'la', 'elsCD', 'les', 'en', 'ho', 'hi', 'em', 'et', 'ens', 'us', 'li'];
function genForma() {
  const post = Math.random() < .6; const k = R(PRF);
  let w, lab;
  if (post) { [w, lab] = R(VF_POST); } else { w = R(VF_PRE); lab = 'davant del verb'; }
  if (post && k === 'em' && /eu$/.test(w)) { /* ok: doneu-me */ }
  const i = posOf(w, post), f = S[k][i];
  const ans = ap(attach(f, w, post));
  const c = new Set();
  S[k].forEach((x, j) => { if ((j < 2) === post) c.add(ap(attach(x, w, post))); else c.add(ap(post ? w + (j === 3 ? "'" + NAME[k] : '-' + NAME[k]) : (x.endsWith("'") ? x + w : x + ' ' + w))); });
  c.add(ap(post ? w + '-' + NAME[k] : NAME[k] + "'" + w));
  c.add(ap(post ? w + "'" + NAME[k] : NAME[k] + '-' + w));
  c.add(ap(post ? attach(S[k][1 - i], w, 1) : attach(S[k][5 - i], w, 0)));
  if (post) { c.add(ap(NAME[k] + ' ' + w)); c.add(ap(w + ' ' + NAME[k])); } else { c.add(ap(w + '-' + NAME[k])); c.add(ap(NAME[k] + w)); }
  c.delete(ans);
  const names = ['Plena: darrere de consonant o u', 'Reduïda: darrere de vocal', 'Reforçada: davant de consonant', 'Elidida: davant de vocal o h'];
  const q = post ? `«${w}» (${lab}) + ${NAME[k]}` : `${NAME[k]} + «${w}» (pronom davant)`;
  return { q, a: ans, acc: [ans], o: shuf([ans, ...shuf([...c].filter(x => norm(x) !== norm(ans))).slice(0, 3)]), ex: names[i] + (S[k][0] === S[k][1] && S[k][2] === S[k][3] ? ' (aquest pronom no canvia de forma)' : '') + ' → ' + ans + '.', tag: 'La forma correcta' };
}

/* ---------- REGISTRE FORMAL ---------- */
function genFormal() {
  const t = R(['elshi', 'lis', 'lhiho', 'nhi', 'lhila', 'elshiho', 'sho', 'dup', 'sen']);
  let q, a, w, ex;
  if (t === 'elshi') { const [v, o] = R([['dic', 'la veritat'], ['porto', 'el dinar'], ['explico', 'la lliçó'], ['envio', 'una postal'], ['regalo', 'un llibre'], ['dono', 'les notes']]); const c = R(['als nens', 'a les nenes', 'als alumnes', 'als avis']); q = `Els hi ${v} ${o} (${c}).`; a = `Els ${v} ${o}.`; w = [`Els hi ${v} ${o}.`, `Li ${v} ${o}.`, `Se’ls ${v} ${o}.`]; ex = 'Només hi ha CI plural: «els». «Els hi» és col·loquial.'; }
  else if (t === 'lis') { const [v, o] = R([['dir', 'la veritat'], ['portar', 'el sopar'], ['explicar', 'el problema'], ['donar', 'les gràcies'], ['enviar', 'el missatge']]); q = `Vull ${v}-lis ${o}.`; a = `Vull ${v}-los ${o}.`; w = [`Vull ${v}-li ${o}.`, `Vull ${v}-los-hi ${o}.`, `Vull ${v}’ls ${o}.`]; ex = '«Lis» no existeix: CI plural darrere de consonant = -los.'; }
  else if (t === 'lhiho') { const v = R(['diré', 'portaré', 'explicaré', 'deixaré', 'enviaré']); q = `Això, l’hi ${v} demà (a la Laia).`; a = `Això, li ho ${v} demà.`; w = [`Això, l’hi ${v} demà.`, `Això, s’ho ${v} demà.`, `Això, li’l ${v} demà.`]; ex = 'CI li + CD ho: en formal, «li ho». «L’hi» és informal.'; }
  else if (t === 'nhi') { const [n, v] = [R(['Pomes', 'Caramels', 'Galetes', 'Diners', 'Flors']), R(['porto', 'compro', 'dono', 'envio', 'ofereixo'])]; const vow = /^[aeiou]/.test(v); q = `${n}? N’hi ${v} tres (a l’àvia).`; a = vow ? `${n}? Li n’${v} tres.` : `${n}? Li’n ${v} tres.`; w = [`${n}? N’hi ${v} tres.`, `${n}? Li les ${v} tres.`, `${n}? En li ${v} tres.`]; ex = 'CI li + CD indeterminat en: formal «li’n» (davant de vocal, «li n’»). «N’hi» és informal.'; }
  else if (t === 'lhila') { const [n, k] = R([['La moto', 'la'], ['La bicicleta', 'la'], ['La clau', 'la'], ['La carta', 'la']]); const v = R(['deixo', 'porto', 'torno', 'dono']); q = `${n}, l’hi ${v} demà (a en Pere).`; a = `${n}, la hi ${v} demà.`; w = [`${n}, l’hi ${v} demà.`, `${n}, li la ${v} demà.`, `${n}, se la ${v} demà.`]; ex = 'CD la + CI li → la hi. En formal no s’apostrofa.'; }
  else if (t === 'elshiho') { const v = R(['explico', 'dic', 'demano', 'prometo']); q = `Això, els hi ${v} (als alumnes).`; a = `Això, els ho ${v}.`; w = [`Això, els hi ${v}.`, `Això, li ho ${v}.`, `Això, se’ls ${v}.`]; ex = 'CI els + CD ho → els ho. «Els hi» és col·loquial.'; }
  else if (t === 'sho') { const v = R(['dic', 'porto', 'envio', 'explico', 'dono']); q = `S’ho ${v} ara mateix (a en Marc).`; a = `Li ho ${v} ara mateix.`; w = [`S’ho ${v} ara mateix.`, `L’hi ${v} ara mateix.`, `Se li ho ${v} ara mateix.`]; ex = 'CI a una altra persona = li (no «se»). Formal: li ho.'; }
  else if (t === 'dup') { const [p, v, o] = R([['Li', 'dir', 'la veritat'], ['Els', 'comentar', 'les notícies'], ['Li', 'explicar', 'el problema'], ['Els', 'portar', 'el dinar']]); const post = p === 'Li' ? '-li' : '-los'; q = `${p} vaig ${v}${post} ${o}.`; a = `${p} vaig ${v} ${o}.`; w = [`${p} vaig ${v}${post} ${o}.`, `${p} hi vaig ${v} ${o}.`, `Vaig ${v}${post}-hi ${o}.`]; ex = 'El pronom va davant o darrere de la perífrasi, mai als dos llocs.'; }
  else { const [x, y, z] = R([['No s’enrecorda mai.', 'No se’n recorda mai.', 'No s’en recorda mai.'], ['T’empenediràs.', 'Te’n penediràs.', 'T’en penediràs.'], ['M’enrecordo sempre.', 'Me’n recordo sempre.', 'M’en recordo sempre.'], ['S’enva demà.', 'Se’n va demà.', 'S’en va demà.'], ['Ens enrecordem sempre.', 'Ens en recordem sempre.', 'Ens n’recordem sempre.']]); q = x; a = y; w = [x, z]; ex = 'Recordar-se’n, penedir-se’n, anar-se’n: dos pronoms separats (se + en).'; }
  return { q, a, acc: [a], o: shuf([a, ...w.filter(x => norm(x) !== norm(a))]), ex, tag: 'Passa-ho a formal' };
}

/* ---------- ANÀLISI ---------- */
const SUBS = [['La Laia', 'fs'], ['En Marc', 'ms'], ['Les meves cosines', 'fp'], ['Els alumnes', 'mp'], ['El professor', 'ms'], ['La meva mare', 'fs'], ['Els veïns', 'mp'], ['La Júlia', 'fs']];
const VV = (s, p) => ({ s, p });
const AD = { cansat: { ms: 'cansat', fs: 'cansada', mp: 'cansats', fp: 'cansades' }, content: { ms: 'content', fs: 'contenta', mp: 'contents', fp: 'contentes' }, simpatic: { ms: 'simpàtic', fs: 'simpàtica', mp: 'simpàtics', fp: 'simpàtiques' }, xop: { ms: 'xop', fs: 'xopa', mp: 'xops', fp: 'xopes' }, nervios: { ms: 'nerviós', fs: 'nerviosa', mp: 'nerviosos', fp: 'nervioses' }, tranquil: { ms: 'tranquil', fs: 'tranquil·la', mp: 'tranquils', fp: 'tranquil·les' } };
function genAnalisi() {
  const [s, gn] = R(SUBS); const pl = gn[1] === 'p'; const vb = x => pl ? x.p : x.s;
  const T2 = R(['ditr', 'cop', 'crv', 'pred', 'cn', 'agr', 'elegir', 'ccm']);
  if (T2 === 'ditr') { const v = R([VV('regala', 'regalen'), VV('envia', 'envien'), VV('porta', 'porten'), VV('dona', 'donen')]); const c = cdDet(); const [ci] = R(CI3.filter(x => x[0].slice(2).toLowerCase() !== s.toLowerCase().replace(/^(els|les|el|la) /, '').trim() && !s.toLowerCase().endsWith(x[0].replace(/^a (la |l’|en )?|^als |^al /, '')))); return [[s, 'Subjecte'], [vb(v), 'Verb'], [c.txt, 'CD'], [ci, 'CI'], [R(['cada Nadal', 'ahir', 'a la tarda', 'cada dia', 'dissabte']), 'CC']]; }
  if (T2 === 'cop') { const v = R([VV('és', 'són'), VV('sembla', 'semblen'), VV('està', 'estan')]); return [[s, 'Subjecte'], [vb(v), 'Verb'], [R(['molt ', '', 'força ']) + R(Object.values(AD))[gn], 'Atribut']]; }
  if (T2 === 'crv') { const [v, o] = R([[VV('confia', 'confien'), 'en els seus amics'], [VV('parla', 'parlen'), 'de l’examen'], [VV('pensa', 'pensen'), 'en les vacances'], [VV('renuncia', 'renuncien'), 'al premi'], [VV('s’adona', 's’adonen'), 'de l’error']]); return [[s, 'Subjecte'], [vb(v), 'Verb'], [o, 'CRV']]; }
  if (T2 === 'pred') { const v = R([VV('arriba', 'arriben'), VV('torna', 'tornen'), VV('camina', 'caminen')]); return [[s, 'Subjecte'], [vb(v), 'Verb'], [R([AD.cansat, AD.content, AD.xop, AD.tranquil])[gn], 'Predicatiu'], [R(['a casa', 'a l’escola', 'al poble']), 'CC']]; }
  if (T2 === 'cn') { return R([
    [['La casa', 'Subjecte'], ['de la platja', 'CN'], ['és', 'Verb'], ['molt gran', 'Atribut']],
    [['El germà', 'Subjecte'], ['de la Laia', 'CN'], ['viu', 'Verb'], ['a Girona', 'CC']],
    [['La companyia', 'Subjecte'], ['de Sabadell', 'CN'], ['ha actuat', 'Verb'], ['al teatre', 'CC']],
    [['El professor', 'Subjecte'], ['de música', 'CN'], ['toca', 'Verb'], ['el piano', 'CD'], ['cada tarda', 'CC']],
    [['Els amics', 'Subjecte'], ['d’en Marc', 'CN'], ['juguen', 'Verb'], ['a futbol', 'CRV'], ['els dissabtes', 'CC']],
    [['El cim', 'Subjecte'], ['del turó', 'CN'], ['sembla', 'Verb'], ['molt alt', 'Atribut']],
    [['La porta', 'Subjecte'], ['de l’escola', 'CN'], ['està', 'Verb'], ['oberta', 'Atribut']]]); }
  if (T2 === 'agr') { const [ci, cl] = R([['A la Laia', 'li'], ['Als nens', 'els'], ['A en Marc', 'li'], ['A les meves cosines', 'els']]); const [o, opl] = R([['la música', 0], ['les pel·lícules de por', 1], ['el futbol', 0], ['les maduixes', 1]]); return [[ci, 'CI'], [cl + ' ' + (opl ? 'agraden' : 'agrada'), 'Verb'], [o, 'Subjecte']]; }
  if (T2 === 'elegir') { const [p, g2] = R(NOMP.slice(0, 6)); const role = R(Object.values(ROLE))[g2]; return [[s, 'Subjecte'], [pl ? 'van elegir' : 'va elegir', 'Verb'], [p, 'CD'], [role, 'Predicatiu']]; }
  const v = R([VV('escriu', 'escriuen'), VV('llegeix', 'llegeixen'), VV('fa', 'fan')]); const o = { escriu: 'una carta', escriuen: 'una carta', llegeix: 'el diari', llegeixen: 'el diari', fa: 'els deures', fan: 'els deures' }[vb(v)]; return [[s, 'Subjecte'], [vb(v), 'Verb'], [o, 'CD'], [R(['amb calma', 'de pressa', 'amb molta cura', 'en silenci']), 'CC']];
}

const API = { combo, genPronom, genFuncio, genForma, genFormal, genAnalisi, form, informal, posOf, attach, S, T, norm, ap, cap, R, shuf, FN, PRN };
if (typeof module !== 'undefined') module.exports = API; else root.GEN = API;
})(this);
