// =====================================================================
//  IL FATTORINO — Cloudflare Worker del Telegiornale personale
//  Va a prendere le notizie SOLO quando l'app le chiede.
//  Nessuna intelligenza artificiale: solo feed RSS e parole chiave.
//
//  Indirizzi:
//    /elenco                -> paesi, categorie e asset (per i menu dell'app)
//    /paese/IT              -> notizie di un paese (ultime 48 ore)
//    /categoria/crypto      -> notizie di una categoria (ultime 48 ore)
//    /agenda                -> appuntamenti fissi (Fed, BCE, NFP...)
//    /calendario            -> calendario economico della settimana (Forex Factory)
// =====================================================================

import FONTI from '../../dati/fonti.json';
import PAROLE from '../../dati/parole_asset.json';
import AGENDA from '../../dati/appuntamenti.json';

const MEMORIA_SECONDI = 600;          // 10 minuti
const MEMORIA_CALENDARIO = 6 * 3600;  // 6 ore (Forex Factory blocca chi scarica troppo)
const ORE_NOTIZIE = 48;
const MAX_NOTIZIE = 200;
const MAX_ELEMENTI_PER_FEED = 40;
const MAX_FEED_PER_RICHIESTA = 40;    // il piano gratuito permette 50 richieste esterne
const ATTESA_MASSIMA_MS = 8000;
const ATTESA_CON_RISERVA_MS = 3000;   // Google News e fonti con riserva: se non rispondono subito, inutile aspettare

const FONTE_PER_ID = new Map(FONTI.fonti.map((f) => [f.id, f]));

// ---------------------------------------------------------------------
//  Parole chiave -> espressioni regolari (preparate una sola volta)
// ---------------------------------------------------------------------
function escapa(s) {
  return s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
}
function compila(parole) {
  const sigle = parole.filter((p) => /^[A-Z0-9]{1,3}$/.test(p)); // es. SEC, SOL, BTC: solo maiuscole
  const altre = parole.filter((p) => !/^[A-Z0-9]{1,3}$/.test(p));
  const bordo = (lista, flag) =>
    lista.length
      ? new RegExp(`(?<![\\p{L}\\p{N}])(?:${lista.map(escapa).join('|')})(?![\\p{L}\\p{N}])`, flag)
      : null;
  return { sigle: bordo(sigle, 'u'), altre: bordo(altre, 'iu') };
}
function trova(re, testo) {
  return (re.sigle && re.sigle.test(testo)) || (re.altre && re.altre.test(testo));
}
const REGOLE_ASSET = Object.entries(PAROLE.asset).map(([etichetta, a]) => ({
  etichetta,
  forti: compila(a.forti),
  tutte: compila([...a.forti, ...a.normali]),
}));
const ESCLUSIONI = compila(PAROLE.esclusioni);

// Solo titoli in italiano o in inglese: Simone le altre lingue non le legge.
// Nessuna IA: si guardano gli alfabeti, le lettere accentate e le parolette tipiche delle altre lingue.
const ALTRO_ALFABETO = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Cyrillic}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Greek}\p{Script=Thai}\p{Script=Devanagari}\p{Script=Armenian}\p{Script=Georgian}]/u;
const LETTERE_STRANIERE = /[áâãäåæçêëîïñôõöøœßúûüýÿąćčďęěğıłńňőřśşšťůűźżžđ]/giu;
const PAROLE_STRANIERE = new Set([
  'der', 'das', 'und', 'für', 'nicht', 'ist', 'auf', 'bei', 'nach', 'sich', 'zum', 'zur', 'vom', 'wird', 'sind', 'eine', 'einen', 'dem', 'auch', 'noch', // tedesco
  'les', 'des', 'une', 'pour', 'avec', 'sur', 'dans', 'pas', 'aux', 'du', 'au', 'et', 'sont', 'ses', 'selon', 'cette', 'leur', // francese
  'los', 'las', 'el', 'para', 'por', 'que', 'pero', 'sus', 'sobre', 'según', 'muy', // spagnolo
  'não', 'os', 'dos', 'das', 'em', 'uma', 'ao', // portoghese
  'az', 'és', 'egy', 'hogy', 'nem', // ungherese
  'het', 'een', 'voor', 'niet', 'zijn', // olandese
]);
export function italianoOInglese(titolo) {
  if (ALTRO_ALFABETO.test(titolo)) return false;
  let punti = (titolo.match(LETTERE_STRANIERE) || []).length;
  for (const p of titolo.toLowerCase().split(/[^\p{L}]+/u)) if (PAROLE_STRANIERE.has(p)) punti++;
  return punti < 2; // un solo segno (es. "Erdoğan", "São Paulo") non basta per scartare
}

function etichetta(titolo) {
  const asset = [];
  let forte = false;
  for (const r of REGOLE_ASSET) {
    if (trova(r.tutte, titolo)) {
      asset.push(r.etichetta);
      if (trova(r.forti, titolo)) forte = true;
    }
  }
  return { asset, forte };
}

// ---------------------------------------------------------------------
//  Lettura dei feed (RSS 2.0, RSS 1.0 e Atom) senza librerie
// ---------------------------------------------------------------------
function decodifica(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
const REGEX_TAG = new Map();
function contenuto(blocco, nomi) {
  for (const n of nomi) {
    let re = REGEX_TAG.get(n);
    if (!re) {
      re = new RegExp(`<${n}(?:\\s[^>]*)?>([\\s\\S]*?)</${n}>`, 'i');
      REGEX_TAG.set(n, re);
    }
    const m = blocco.match(re);
    if (m && m[1].trim()) return m[1];
  }
  return '';
}
function collegamento(blocco) {
  const atom =
    blocco.match(/<link\b[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i) ||
    blocco.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']alternate["']/i) ||
    blocco.match(/<link\b[^>]*href=["']([^"']+)["']/i);
  const rss = contenuto(blocco, ['link']);
  const url = decodifica(rss) || (atom ? atom[1] : '') || decodifica(contenuto(blocco, ['guid']));
  return senzaBing(url.replace(/&amp;/g, '&'));
}
// Bing News fa passare i link da una sua pagina: prendiamo l'indirizzo vero del giornale
function senzaBing(url) {
  if (!/^https?:\/\/www\.bing\.com\/news\/apiclick/i.test(url)) return url;
  try { return new URL(url).searchParams.get('url') || url; } catch { return url; }
}

const MAX_CARATTERI_FEED = 200000; // alcuni feed contengono gli articoli interi: leggiamo solo l'inizio

export function leggiFeed(xml, fonte) {
  const blocchi = xml.slice(0, MAX_CARATTERI_FEED).match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  const notizie = [];
  for (const b of blocchi.slice(0, MAX_ELEMENTI_PER_FEED)) {
    let titolo = decodifica(contenuto(b, ['title']));
    if (!titolo) continue;
    const quando = Date.parse(decodifica(contenuto(b, ['pubDate', 'published', 'updated', 'dc:date', 'a10:updated'])).replace(/\s+[A-Z]{3,4}$/, (z) => ({ ' EST': ' -0500', ' EDT': ' -0400', ' CET': ' +0100', ' CEST': ' +0200' }[z] || z)));
    if (!Number.isFinite(quando)) continue;
    let giornale = decodifica(contenuto(b, ['source', 'News:Source']));
    if (fonte.url.includes('news.google.com')) {
      // Google News scrive "Titolo - Giornale"
      const pezzi = titolo.split(' - ');
      if (pezzi.length > 1) {
        const finale = pezzi.pop();
        giornale = giornale || finale;
        titolo = pezzi.join(' - ');
      }
    }
    notizie.push({
      titolo,
      link: collegamento(b),
      giornale: giornale || fonte.nome,
      data: quando,
      fonte: fonte.id,
    });
  }
  return notizie;
}

// ---------------------------------------------------------------------
//  Scarico di un feed
// ---------------------------------------------------------------------
function intestazioni(env) {
  const contatto = (env && env.CONTATTO) || 'telegiornale-personale@example.com';
  return {
    // La SEC chiede uno User-Agent con un contatto. Alcuni siti rifiutano i "bot" senza nome.
    'User-Agent': `Mozilla/5.0 (compatible; TelegiornalePersonale/1.0; +${contatto})`,
    Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
  };
}

// Memoria di Cloudflare solo per le risposte buone: un errore non va ricordato
function memoriaCf(secondi) {
  return { cacheEverything: true, cacheTtlByStatus: { '200-299': secondi, '300-599': 0 } };
}

// Google News e GDELT spesso rifiutano le richieste che arrivano da Cloudflare.
// In quel caso si usa Bing News RSS (gratuito, senza chiave), ultime 24 ore: campo "riserva" in fonti.json.
async function scaricaFeed(fonte, env) {
  if (!fonte.riserva) return scaricaUno(fonte, env, fonte.url.includes('news.google.com') ? ATTESA_CON_RISERVA_MS : ATTESA_MASSIMA_MS);
  try {
    return await scaricaUno(fonte, env, ATTESA_CON_RISERVA_MS);
  } catch (e) {
    const b = fonte.riserva;
    const mercato = b.lingua.includes('-') ? b.lingua : `${b.lingua}-${b.paese}`; // es. it-IT: senza, Bing tende a dare notizie in inglese
    const url = `https://www.bing.com/news/search?q=${encodeURIComponent(b.cerca)}&format=rss&setlang=${b.lingua}&cc=${b.paese}&mkt=${mercato}&qft=interval%3d%227%22`;
    try {
      return await scaricaUno({ ...fonte, nome: 'Bing News', url }, env, ATTESA_MASSIMA_MS);
    } catch (e2) {
      throw new Error(`${e.message}; riserva Bing: ${e2.message}`);
    }
  }
}

async function scaricaUno(fonte, env, attesa) {
  const r = await fetch(fonte.url, {
    headers: intestazioni(env),
    signal: AbortSignal.timeout(attesa),
    cf: memoriaCf(300),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return leggiFeed(await r.text(), fonte);
}

function chiave(titolo) {
  return titolo.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '').slice(0, 70);
}

async function raccogli(fonti, env) {
  const scelte = fonti.filter((f) => f && f.stato !== 'non_funziona').slice(0, MAX_FEED_PER_RICHIESTA);
  const risultati = await Promise.allSettled(scelte.map((f) => scaricaFeed(f, env)));
  const limite = Date.now() - ORE_NOTIZIE * 3600 * 1000;
  const viste = new Set();
  const notizie = [];
  const errori = [];
  risultati.forEach((r, i) => {
    if (r.status === 'rejected') {
      errori.push({ fonte: scelte[i].nome, errore: String(r.reason && r.reason.message || r.reason) });
      return;
    }
    for (const n of r.value) {
      if (n.data < limite || n.data > Date.now() + 3600 * 1000) continue;
      if (trova(ESCLUSIONI, n.titolo)) continue;
      if (!italianoOInglese(n.titolo)) continue;
      const k = chiave(n.titolo);
      if (viste.has(k)) continue;
      viste.add(k);
      Object.assign(n, etichetta(n.titolo));
      notizie.push(n);
    }
  });
  notizie.sort((a, b) => b.data - a.data);
  return { notizie: notizie.slice(0, MAX_NOTIZIE), fonti_lette: scelte.length, errori };
}

// ---------------------------------------------------------------------
//  Fonti di un paese o di una categoria
// ---------------------------------------------------------------------
function fontiPaese(codice) {
  const p = FONTI.paesi[codice];
  if (!p) return null;
  const lista = p.fonti.map((id) => FONTE_PER_ID.get(id));
  if (p.google) {
    const g = p.google;
    lista.unshift({
      id: `google-${codice}`,
      nome: `Google News ${p.nome}`,
      url: `https://news.google.com/rss?hl=${g.hl}&gl=${g.gl}&ceid=${encodeURIComponent(g.ceid)}`,
      riserva: p.riserva,
    });
  } else if (p.gdelt) {
    // Paesi senza edizione di Google News: GDELT, archivio pubblico gratuito
    lista.unshift({
      id: `gdelt-${codice}`,
      nome: `GDELT ${p.nome}`,
      url: `https://api.gdeltproject.org/api/v2/doc/doc?query=sourcecountry:${p.gdelt}&mode=artlist&format=rss&maxrecords=75&timespan=1d&sort=datedesc`,
      riserva: p.riserva,
    });
  }
  return lista;
}
function fontiCategoria(id) {
  const c = FONTI.categorie[id];
  return c ? c.fonti.map((x) => FONTE_PER_ID.get(x)) : null;
}

// ---------------------------------------------------------------------
//  Calendario economico (Forex Factory, versione JSON con fuso orario)
// ---------------------------------------------------------------------
// L'ultima copia buona resta nell'archivio KV: se il sito rifiuta, si usa quella.
async function calendario(env) {
  const copia = env.ARCHIVIO ? await env.ARCHIVIO.get('calendario', 'json') : null;
  if (copia && Date.now() - copia.scaricato < MEMORIA_CALENDARIO * 1000) return copia;
  try {
    const nuovo = await scaricaCalendario(env);
    nuovo.scaricato = Date.now();
    if (env.ARCHIVIO) await env.ARCHIVIO.put('calendario', JSON.stringify(nuovo));
    return nuovo;
  } catch (e) {
    // una copia con soli eventi passati farebbe credere che non ci sia niente in arrivo
    if (copia && copia.eventi.some((x) => x.data > Date.now())) return { ...copia, copia_vecchia: true };
    throw e;
  }
}
async function scaricaCalendario(env) {
  const url = FONTI.calendario.url.replace(/\.xml$/, '.json');
  const r = await fetch(url, { headers: intestazioni(env), signal: AbortSignal.timeout(ATTESA_MASSIMA_MS), cf: memoriaCf(MEMORIA_CALENDARIO) });
  if (!r.ok) throw new Error(`Calendario: HTTP ${r.status}`);
  const valute = new Set(['USD', 'EUR', 'JPY', 'GBP', 'CHF', 'CNY']);
  const eventi = (await r.json())
    .filter((e) => valute.has(e.country) && (e.impact === 'High' || e.impact === 'Medium'))
    .map((e) => ({ titolo: e.title, valuta: e.country, impatto: e.impact === 'High' ? 'alto' : 'medio', data: Date.parse(e.date), previsione: e.forecast || '', precedente: e.previous || '' }))
    .filter((e) => Number.isFinite(e.data))
    .sort((a, b) => a.data - b.data);
  return { eventi };
}

// ---------------------------------------------------------------------
//  Risposte
// ---------------------------------------------------------------------
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };

function rispondi(dati, secondi, stato = 200) {
  return new Response(JSON.stringify(dati), {
    status: stato,
    headers: {
      ...CORS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': secondi ? `public, max-age=${secondi}` : 'no-store',
      'Cloudflare-CDN-Cache-Control': secondi ? `max-age=${secondi}` : 'no-store',
    },
  });
}

// Memoria di riserva dentro il Worker (dura finche' Cloudflare tiene acceso il Worker)
const MEMORIA = new Map();
async function conMemoria(chiaveMemoria, secondi, calcola) {
  const m = MEMORIA.get(chiaveMemoria);
  if (m && Date.now() - m.quando < secondi * 1000) return { ...m.dati, dalla_memoria: true };
  const dati = await calcola();
  dati.aggiornato = Date.now();
  MEMORIA.set(chiaveMemoria, { quando: Date.now(), dati });
  if (MEMORIA.size > 80) MEMORIA.delete(MEMORIA.keys().next().value);
  return dati;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(request.url);
    const parti = url.pathname.split('/').filter(Boolean);

    try {
      if (parti.length === 0) {
        return rispondi({ messaggio: 'Fattorino del Telegiornale personale: funziona. Si aggiorna da solo da GitHub.', indirizzi: ['/elenco', '/paese/IT', '/categoria/crypto', '/agenda', '/calendario'] }, 60);
      }
      if (parti[0] === 'elenco') {
        return rispondi({
          paesi: Object.entries(FONTI.paesi).map(([codice, p]) => ({ codice, nome: p.nome, bandiera: p.bandiera })),
          categorie: Object.entries(FONTI.categorie).map(([id, c]) => ({ id, nome: c.nome, icona: c.icona })),
          asset: Object.entries(PAROLE.asset).map(([etichetta, a]) => ({ etichetta, nome: a.nome, colore: a.colore })),
        }, 3600);
      }
      if (parti[0] === 'agenda') return rispondi(AGENDA, 3600);
      if (parti[0] === 'calendario') {
        return rispondi(await conMemoria('calendario', MEMORIA_SECONDI, () => calendario(env)), MEMORIA_SECONDI);
      }
      if ((parti[0] === 'paese' || parti[0] === 'categoria') && parti[1]) {
        const id = parti[0] === 'paese' ? parti[1].toUpperCase() : parti[1].toLowerCase();
        const fonti = parti[0] === 'paese' ? fontiPaese(id) : fontiCategoria(id);
        if (!fonti) return rispondi({ errore: `Non conosco "${parti[1]}"` }, 0, 404);
        const dati = await conMemoria(`${parti[0]}/${id}`, MEMORIA_SECONDI, () => raccogli(fonti, env));
        return rispondi(dati, MEMORIA_SECONDI);
      }
      return rispondi({ errore: 'Indirizzo sconosciuto' }, 0, 404);
    } catch (e) {
      return rispondi({ errore: String(e && e.message || e) }, 0, 500);
    }
  },
};
