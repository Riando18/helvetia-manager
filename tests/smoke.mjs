import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
for (const marker of ['Helvetia Manager','Créer ma société','Cahier des charges','Contrats et appels d’offres','Concurrence dans le canton','Mois suivant','helvetia-manager-1']) {
  assert(html.includes(marker), 'Marqueur absent: ' + marker);
}
assert(!html.includes('undefined</'), 'Texte undefined visible suspect');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
new vm.Script(script); // syntaxe JS

const sandbox = { module: { exports: {} }, console, Math, JSON };
vm.createContext(sandbox);
vm.runInContext(script, sandbox);
const game = sandbox.module.exports;
let seed = 42;
const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

for (const sector of Object.keys(game.SECTORS)) {
  const s = game.createState({ name: 'Test ' + sector, sector, canton: 'Vaud', capital: 50000 }, rng);
  assert.equal(s.offers.length, 3);
  assert.equal(s.rivals.length, 3);
  const offer = s.offers[0];
  const chance = game.bidChance(s, offer);
  assert(chance >= 8 && chance <= 94, 'Chance hors bornes');
  game.bid(s, offer.id, () => 0); // signe
  assert.equal(s.contracts.length, 1);
  for (let i = 0; i < 24; i++) {
    game.advanceMonth(s, rng);
    assert(Number.isFinite(s.cash), 'Trésorerie non finie');
    assert(Number.isFinite(s.marketShare), 'Part de marché non finie');
    assert(s.reputation >= 0 && s.reputation <= 100, 'Réputation hors bornes');
    if (s.pendingEvent) s.pendingEvent = null;
    if (s.gameOver) break;
  }
  const restored = game.normalize(JSON.parse(JSON.stringify(s)));
  assert(restored && restored.company.sector === sector, 'Sauvegarde/restauration');
}
console.log('Helvetia Manager smoke OK: création, offres, contrat, 24 mois par secteur, sauvegarde.');
