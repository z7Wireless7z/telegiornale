// Prova tutti i feed di dati/fonti.json e aggiorna il campo "stato".
// Uso (dalla cartella del progetto):  node strumenti/prova_feed.mjs
//   --paesi   prova anche le edizioni di Google News e GDELT di ogni paese
// Risultato: dati/fonti.json aggiornato + strumenti/rapporto_feed.md
import fs from 'node:fs';

const FILE = new URL('../dati/fonti.json', import.meta.url);
const RAPPORTO = new URL('./rapporto_feed.md', import.meta.url);
// Un feed fermo da piu di 100 giorni viene scartato. Non 7: le fonti ufficiali escono una volta
// al mese (CPI, NFP) o ogni tre mesi (BNS), e il fattorino mostra comunque solo le ultime 48 ore.
const GIORNI_MAX = 100;
const ATTESA_MS = 15000;
const IN_PARALLELO = 6;

const dati = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const UA = 'Mozilla/5.0 (compatible; TelegiornalePersonale/1.0; +telegiornale-personale@example.com)';

async function prova(url) {
  const inizio = Date.now();
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8' }, signal: AbortSignal.timeout(ATTESA_MS), redirect: 'follow' });
    const testo = await r.text();
    if (!r.ok) return { ok: false, motivo: `HTTP ${r.status}`, ms: Date.now() - inizio };
    const blocchi = testo.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
    if (!blocchi.length) return { ok: false, motivo: 'nessuna notizia trovata (forse non e un feed)', ms: Date.now() - inizio };
    let ultima = 0;
    for (const b of blocchi.slice(0, 50)) {
      const m = b.match(/<(pubDate|published|updated|dc:date|a10:updated)[^>]*>([\s\S]*?)<\/\1>/i);
      const d = m ? Date.parse(m[2].replace(/<!\[CDATA\[|\]\]>/g, '').trim()) : NaN;
      if (Number.isFinite(d) && d > ultima) ultima = d;
    }
    if (!ultima) return { ok: false, motivo: 'notizie senza data', notizie: blocchi.length, ms: Date.now() - inizio };
    const giorni = (Date.now() - ultima) / 864e5;
    if (giorni > GIORNI_MAX) return { ok: false, motivo: `fermo da ${Math.round(giorni)} giorni`, notizie: blocchi.length, ms: Date.now() - inizio };
    return { ok: true, notizie: blocchi.length, ultima: new Date(ultima).toISOString(), ms: Date.now() - inizio };
  } catch (e) {
    return { ok: false, motivo: e.name === 'TimeoutError' ? 'non risponde (oltre 15 secondi)' : e.message, ms: Date.now() - inizio };
  }
}

async function aGruppi(lista, fn) {
  const out = [];
  for (let i = 0; i < lista.length; i += IN_PARALLELO) {
    out.push(...await Promise.all(lista.slice(i, i + IN_PARALLELO).map(fn)));
    process.stdout.write(`\r${Math.min(i + IN_PARALLELO, lista.length)}/${lista.length} provati`);
  }
  console.log();
  return out;
}

const esiti = await aGruppi(dati.fonti, async (f) => ({ f, e: await prova(f.url) }));
for (const { f, e } of esiti) f.stato = e.ok ? 'funziona' : 'non_funziona';
fs.writeFileSync(FILE, JSON.stringify(dati, null, 1));

let righe = [`# Rapporto feed (${new Date().toLocaleString('it-IT')})`, ''];
const buoni = esiti.filter((x) => x.e.ok);
righe.push(`Funzionano: **${buoni.length}** su ${esiti.length}.`, '', '## Non funzionano', '', '| fonte | motivo | trovata da |', '|---|---|---|');
for (const { f, e } of esiti.filter((x) => !x.e.ok)) righe.push(`| ${f.nome} | ${e.motivo} | ${f.trovata_da.join(', ')} |`);
righe.push('', '## Funzionano', '', '| fonte | notizie | ultima notizia | tempo |', '|---|---|---|---|');
for (const { f, e } of buoni) righe.push(`| ${f.nome} | ${e.notizie} | ${e.ultima.slice(0, 16).replace('T', ' ')} | ${e.ms} ms |`);

// Categorie e paesi rimasti senza fonti funzionanti
const statoPer = new Map(dati.fonti.map((f) => [f.id, f.stato]));
righe.push('', '## Copertura', '');
for (const [id, c] of Object.entries(dati.categorie)) {
  const vive = c.fonti.filter((x) => statoPer.get(x) === 'funziona').length;
  righe.push(`- Categoria **${c.nome}**: ${vive} fonti funzionanti su ${c.fonti.length}${vive < 2 ? '  ⚠️ poche fonti' : ''}`);
}

if (process.argv.includes('--paesi')) {
  righe.push('', '## Edizioni Google News e GDELT per paese', '', '| paese | esito |', '|---|---|');
  const paesi = Object.entries(dati.paesi);
  const prove = await aGruppi(paesi, async ([cod, p]) => {
    let url = null;
    if (p.google) url = `https://news.google.com/rss?hl=${p.google.hl}&gl=${p.google.gl}&ceid=${encodeURIComponent(p.google.ceid)}`;
    else if (p.gdelt) url = `https://api.gdeltproject.org/api/v2/doc/doc?query=sourcecountry:${p.gdelt}&mode=artlist&format=rss&maxrecords=75&timespan=1d&sort=datedesc`;
    if (!url) return { cod, p, e: { ok: true, notizie: '-', motivo: 'solo fonti proprie' } };
    if (!p.google) await new Promise((r) => setTimeout(r, 6000)); // GDELT chiede di andare piano
    return { cod, p, e: await prova(url) };
  });
  for (const { p, e } of prove) righe.push(`| ${p.bandiera} ${p.nome} | ${e.ok ? `ok (${e.notizie} notizie)` : e.motivo} |`);
}

fs.writeFileSync(RAPPORTO, righe.join('\n') + '\n');
console.log(`Funzionano ${buoni.length} feed su ${esiti.length}. Rapporto: strumenti/rapporto_feed.md`);
