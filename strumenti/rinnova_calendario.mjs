// Scarica il calendario economico della settimana e lo scrive in un file, pronto per l'archivio KV.
// Lo usa GitHub una volta a settimana, perche' Forex Factory rifiuta le richieste di Cloudflare.
// Uso:  node strumenti/rinnova_calendario.mjs calendario.json
// Il formato deve restare uguale a quello di scaricaCalendario in fattorino/src/index.js.
import fs from 'node:fs';

const FONTI = JSON.parse(fs.readFileSync(new URL('../dati/fonti.json', import.meta.url), 'utf8'));
const url = FONTI.calendario.url.replace(/\.xml$/, '.json');
const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TelegiornalePersonale/1.0)' }, signal: AbortSignal.timeout(20000) });
if (!r.ok) throw new Error(`Calendario: HTTP ${r.status}`);
const valute = new Set(['USD', 'EUR', 'JPY', 'GBP', 'CHF', 'CNY']);
const eventi = (await r.json())
  .filter((e) => valute.has(e.country) && (e.impact === 'High' || e.impact === 'Medium'))
  .map((e) => ({ titolo: e.title, valuta: e.country, impatto: e.impact === 'High' ? 'alto' : 'medio', data: Date.parse(e.date), previsione: e.forecast || '', precedente: e.previous || '' }))
  .filter((e) => Number.isFinite(e.data))
  .sort((a, b) => a.data - b.data);
if (!eventi.length) throw new Error('Calendario vuoto: non sovrascrivo la copia buona');
fs.writeFileSync(process.argv[2], JSON.stringify({ eventi, scaricato: Date.now() }));
console.log(`${eventi.length} eventi, dal ${new Date(eventi[0].data).toISOString()} al ${new Date(eventi.at(-1).data).toISOString()}`);
