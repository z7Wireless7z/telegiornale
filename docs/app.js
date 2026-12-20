// =====================================================================
//  IL MIO TELEGIORNALE — app per il telefono (PWA)
//  Chiede le notizie al fattorino SOLO per quello che apri o che ha la stellina.
// =====================================================================
'use strict';

const FATTORINO = (window.CONFIG && window.CONFIG.fattorino || '').replace(/\/$/, '');
const MEMORIA_MINUTI = 10;
const STELLE_INIZIALI = ['paese:CN', 'categoria:crypto', 'categoria:banche-centrali', 'categoria:oro-forex'];

// ---------- memoria del telefono (localStorage) ----------
const memoria = {
  leggi(k, predefinito) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : predefinito; } catch { return predefinito; }
  },
  scrivi(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* memoria piena o non disponibile */ }
  },
};

const stato = {
  stelle: memoria.leggi('stelle', STELLE_INIZIALI),
  ore: memoria.leggi('ore', 24),
  asset: 'tutti',
  soloForti: false,
  elenco: memoria.leggi('elenco', null),
  cercaPaese: '',
  caricamento: false,
};

const $ = (s) => document.querySelector(s);
const contenuto = $('#contenuto');

function sicuro(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function linkSicuro(u) {
  return /^https?:\/\//i.test(u || '') ? u : '#';
}

// ---------- tempo in italiano ----------
function quantoFa(ms) {
  const min = Math.round((Date.now() - ms) / 60000);
  if (min < 1) return 'adesso';
  if (min < 60) return `${min} min fa`;
  const ore = Math.floor(min / 60);
  if (ore < 24) return ore === 1 ? '1 ora fa' : `${ore} ore fa`;
  return ore < 48 ? 'ieri' : new Date(ms).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });
}
function orario(ms) {
  return new Date(ms).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
}

// ---------- dialogo con il fattorino ----------
function fattorinoPronto() {
  return FATTORINO && !FATTORINO.includes('TUO-NOME');
}

async function chiedi(percorso) {
  const r = await fetch(FATTORINO + percorso, { cache: 'no-store' });
  if (!r.ok) throw new Error(`Il fattorino ha risposto ${r.status}`);
  return r.json();
}

async function caricaElenco() {
  if (stato.elenco && Date.now() - (stato.elenco.quando || 0) < 24 * 3600e3) return stato.elenco;
  try {
    const dati = await chiedi('/elenco');
    stato.elenco = { ...dati, quando: Date.now() };
    memoria.scrivi('elenco', stato.elenco);
  } catch (e) {
    if (!stato.elenco) throw e;
  }
  return stato.elenco;
}

// voce = "paese:CN" oppure "categoria:crypto"
async function notizieDi(voce, forza) {
  const [tipo, id] = voce.split(':');
  const chiave = `notizie:${voce}`;
  const salvate = memoria.leggi(chiave, null);
  if (!forza && salvate && Date.now() - salvate.quando < MEMORIA_MINUTI * 60e3) return { ...salvate.dati, voce };
  try {
    const dati = await chiedi(`/${tipo}/${encodeURIComponent(id)}`);
    memoria.scrivi(chiave, { quando: Date.now(), dati });
    return { ...dati, voce };
  } catch (e) {
    if (salvate) return { ...salvate.dati, voce, senzaRete: true };
    return { notizie: [], errori: [{ fonte: nomeVoce(voce), errore: e.message }], voce, senzaRete: true };
  }
}

function infoVoce(voce) {
  const [tipo, id] = voce.split(':');
  const el = stato.elenco || { paesi: [], categorie: [] };
  if (tipo === 'paese') {
    const p = el.paesi.find((x) => x.codice === id);
    return { simbolo: p ? p.bandiera : '🏳️', nome: p ? p.nome : id };
  }
  const c = el.categorie.find((x) => x.id === id);
  return { simbolo: c ? c.icona : '•', nome: c ? c.nome : id };
}
const nomeVoce = (v) => infoVoce(v).nome;

// ---------- stelline ----------
function haStella(voce) { return stato.stelle.includes(voce); }
function cambiaStella(voce) {
  stato.stelle = haStella(voce) ? stato.stelle.filter((x) => x !== voce) : [...stato.stelle, voce];
  memoria.scrivi('stelle', stato.stelle);
}
function bottoneStella(voce) {
  const accesa = haStella(voce);
  return `<button class="stella ${accesa ? 'accesa' : ''}" data-stella="${sicuro(voce)}" aria-label="${accesa ? 'Togli dalla Home' : 'Metti nella Home'}">${accesa ? '★' : '☆'}</button>`;
}

// ---------- disegno delle notizie ----------
function coloreAsset(et) {
  const a = (stato.elenco && stato.elenco.asset || []).find((x) => x.etichetta === et);
  return a ? a.colore : '#888';
}
function schedaNotizia(n, mostraVoce) {
  const etichette = (n.asset || []).map((a) => {
    const c = coloreAsset(a);
    return `<span class="etichetta" style="color:${c};border-color:${c}55;background:${c}18">${sicuro(a)}</span>`;
  }).join('');
  const simbolo = mostraVoce && n.voce ? `<span>${sicuro(infoVoce(n.voce).simbolo)}</span>` : '';
  return `<a class="notizia ${n.forte ? 'forte' : ''}" href="${sicuro(linkSicuro(n.link))}" target="_blank" rel="noopener noreferrer">
    <div class="sopra">${simbolo}<span class="giornale">${sicuro(n.giornale)}</span><span class="quando">${quantoFa(n.data)}</span></div>
    <h3>${sicuro(n.titolo)}</h3>
    ${etichette || n.forte ? `<div class="etichette">${n.forte ? '<span class="fulmine">⚡ importante</span>' : ''}${etichette}</div>` : ''}
  </a>`;
}

function filtriNotizie() {
  const ore = [[1, 'Ultima ora'], [6, '6 ore'], [24, '24 ore'], [48, '48 ore']];
  const asset = (stato.elenco && stato.elenco.asset) || [];
  return `<div class="filtri">${ore.map(([o, t]) => `<button class="chip ${stato.ore === o ? 'attivo' : ''}" data-ore="${o}">${t}</button>`).join('')}
    <button class="chip ${stato.soloForti ? 'attivo' : ''}" data-forti="1">⚡ Solo importanti</button></div>
    <div class="filtri"><button class="chip ${stato.asset === 'tutti' ? 'attivo' : ''}" data-asset="tutti">Tutti gli asset</button>
    ${asset.map((a) => `<button class="chip ${stato.asset === a.etichetta ? 'attivo' : ''}" data-asset="${sicuro(a.etichetta)}"><span class="pallino" style="background:${a.colore}"></span>${sicuro(a.etichetta)}</button>`).join('')}</div>`;
}

function filtra(notizie) {
  const limite = Date.now() - stato.ore * 3600e3;
  return notizie.filter((n) => n.data >= limite
    && (stato.asset === 'tutti' || (n.asset || []).includes(stato.asset))
    && (!stato.soloForti || n.forte));
}

function riepilogo(risposte) {
  const errori = risposte.flatMap((r) => r.errori || []);
  const quando = Math.min(...risposte.map((r) => r.aggiornato || Date.now()));
  const offline = risposte.some((r) => r.senzaRete);
  let s = `<div class="stato"><span>${offline ? 'Senza rete: notizie salvate' : `Aggiornato alle ${orario(Number.isFinite(quando) ? quando : Date.now())}`}</span>`;
  if (errori.length) s += `<button data-mostra-errori="1">${errori.length} ${errori.length === 1 ? 'fonte non ha' : 'fonti non hanno'} risposto</button>`;
  s += '</div>';
  if (errori.length) s += `<div class="dettagli-errori" id="errori" hidden>${errori.map((e) => `${sicuro(e.fonte)}: ${sicuro(e.errore)}`).join('<br>')}</div>`;
  return s;
}

function scheletro() {
  return `<div class="caricamento">${'<div class="notizia"></div>'.repeat(5)}</div>`;
}

let ultimeRisposte = [];
let ultimaVista = null;

function disegnaLista(risposte, mostraVoce) {
  const viste = new Set();
  const tutte = [];
  for (const r of risposte) {
    for (const n of r.notizie || []) {
      const k = n.titolo.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '').slice(0, 70);
      if (viste.has(k)) continue;
      viste.add(k);
      tutte.push({ ...n, voce: r.voce });
    }
  }
  tutte.sort((a, b) => b.data - a.data);
  const visibili = filtra(tutte);
  const lista = visibili.length
    ? visibili.map((n) => schedaNotizia(n, mostraVoce)).join('')
    : `<div class="vuoto">Nessuna notizia con questi filtri.<br>Prova ad allargare il tempo o a scegliere "Tutti gli asset".</div>`;
  return filtriNotizie() + riepilogo(risposte) + lista;
}

// ---------- schermate ----------
async function schermataHome(forza) {
  impostaTestata('Il mio Telegiornale', false);
  if (!stato.stelle.length) {
    contenuto.innerHTML = `<div class="avviso"><strong>La Home è vuota.</strong><br>Vai su <b>Paesi</b> o <b>Categorie</b> e tocca la stellina ☆: quello che scegli comparirà qui.</div>`;
    return;
  }
  contenuto.innerHTML = filtriNotizie() + scheletro();
  const risposte = await Promise.all(stato.stelle.map((v) => notizieDi(v, forza)));
  ultimeRisposte = risposte; ultimaVista = 'home';
  if (rottaAttuale().sezione !== 'home') return;
  contenuto.innerHTML = `<div class="filtri">${stato.stelle.map((v) => `<a class="chip" href="#/${v.replace(':', '/')}">${sicuro(infoVoce(v).simbolo)} ${sicuro(infoVoce(v).nome)}</a>`).join('')}</div>` + disegnaLista(risposte, true);
}

async function schermataVoce(voce, forza) {
  const info = infoVoce(voce);
  impostaTestata(`${info.simbolo} ${info.nome}`, true, voce);
  contenuto.innerHTML = filtriNotizie() + scheletro();
  const r = await notizieDi(voce, forza);
  ultimeRisposte = [r]; ultimaVista = voce;
  if (rottaAttuale().voce !== voce) return;
  contenuto.innerHTML = disegnaLista([r], false);
}

function schermataPaesi() {
  impostaTestata('Paesi', false);
  const paesi = (stato.elenco && stato.elenco.paesi) || [];
  const q = stato.cercaPaese.trim().toLowerCase();
  const filtrati = paesi.filter((p) => !q || p.nome.toLowerCase().includes(q));
  const riga = (p) => `<div class="voce"><a href="#/paese/${sicuro(p.codice)}"><span class="bandiera">${sicuro(p.bandiera)}</span><span class="nome">${sicuro(p.nome)}</span></a>${bottoneStella('paese:' + p.codice)}</div>`;
  const preferiti = filtrati.filter((p) => haStella('paese:' + p.codice));
  const altri = filtrati.filter((p) => !haStella('paese:' + p.codice)).sort((a, b) => a.nome.localeCompare(b.nome, 'it'));
  contenuto.innerHTML = `<input class="cerca" id="cerca" type="search" placeholder="Cerca un paese…" value="${sicuro(stato.cercaPaese)}" autocomplete="off">`
    + (preferiti.length ? `<div class="sezione">Nella Home</div>${preferiti.map(riga).join('')}` : '')
    + `<div class="sezione">Tutti i paesi</div>${altri.map(riga).join('') || '<div class="vuoto">Nessun paese trovato.</div>'}`
    + `<div class="avviso">Le notizie di un paese si scaricano solo quando lo apri o se ha la stellina.</div>`;
  const cerca = $('#cerca');
  cerca.addEventListener('input', () => {
    stato.cercaPaese = cerca.value;
    const pos = cerca.selectionStart;
    schermataPaesi();
    const nuovo = $('#cerca'); nuovo.focus(); nuovo.setSelectionRange(pos, pos);
  });
}

function schermataCategorie() {
  impostaTestata('Categorie', false);
  const cat = (stato.elenco && stato.elenco.categorie) || [];
  contenuto.innerHTML = cat.map((c) => `<div class="voce"><a href="#/categoria/${sicuro(c.id)}"><span class="bandiera">${sicuro(c.icona)}</span><span class="nome">${sicuro(c.nome)}</span></a>${bottoneStella('categoria:' + c.id)}</div>`).join('');
}

// ---------- agenda ----------
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
function inizioGiorno(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
function traQuanto(ms) {
  const giorni = Math.round((inizioGiorno(ms) - inizioGiorno(Date.now())) / 864e5);
  if (giorni === 0) return 'oggi';
  if (giorni === 1) return 'domani';
  return `tra ${giorni} giorni`;
}
function prossimaData(e) {
  const oggi = inizioGiorno(Date.now());
  const date = (e.date || []).map((d) => ({ ms: new Date(d.data + 'T12:00:00').getTime(), certezza: d.certezza }))
    .filter((d) => d.ms >= oggi.getTime()).sort((a, b) => a.ms - b.ms);
  if (date.length) return date[0];
  if (e.settimanale) {
    const d = new Date(oggi);
    const voluto = e.settimanale % 7; // 7 = domenica = 0
    while (d.getDay() !== voluto) d.setDate(d.getDate() + 1);
    return { ms: d.getTime(), certezza: 'regola' };
  }
  if (e.mensile) {
    const d = new Date(oggi);
    if (d.getDate() > e.mensile) d.setMonth(d.getMonth() + 1);
    d.setDate(e.mensile);
    return { ms: d.getTime(), certezza: 'circa' };
  }
  return null;
}

async function schermataAgenda() {
  impostaTestata('Agenda dei mercati', false);
  contenuto.innerHTML = scheletro();
  const [agenda, cal] = await Promise.all([
    chiedi('/agenda').catch(() => memoria.leggi('agenda', null)),
    chiedi('/calendario').catch(() => {
      // la copia salvata vale solo se ha ancora eventi futuri, altrimenti "nessun evento" sarebbe falso
      const salvato = memoria.leggi('calendario', null);
      return salvato && (salvato.eventi || []).some((e) => e.data > Date.now()) ? salvato : null;
    }),
  ]);
  if (agenda) memoria.scrivi('agenda', agenda);
  if (cal) memoria.scrivi('calendario', cal);
  if (rottaAttuale().sezione !== 'agenda') return;

  const assetOk = (lista) => stato.asset === 'tutti' || (lista || []).includes(stato.asset);
  const asset = (stato.elenco && stato.elenco.asset) || [];
  let html = `<div class="filtri"><button class="chip ${stato.asset === 'tutti' ? 'attivo' : ''}" data-asset="tutti">Tutti</button>${asset.map((a) => `<button class="chip ${stato.asset === a.etichetta ? 'attivo' : ''}" data-asset="${sicuro(a.etichetta)}"><span class="pallino" style="background:${a.colore}"></span>${sicuro(a.etichetta)}</button>`).join('')}</div>`;

  // Calendario della settimana
  html += '<div class="sezione">Calendario economico della settimana</div>';
  const eventi = ((cal && cal.eventi) || []).filter((e) => e.data >= Date.now() - 3600e3);
  if (!cal) html += '<div class="avviso">Calendario non disponibile in questo momento.</div>';
  else if (!eventi.length) html += '<div class="avviso">Nessun evento importante rimasto questa settimana.</div>';
  let giorno = '';
  for (const e of eventi) {
    const g = new Date(e.data);
    const etichettaGiorno = `${GIORNI[g.getDay()]} ${g.getDate()}`;
    if (etichettaGiorno !== giorno) { html += `<div class="giorno">${etichettaGiorno}</div>`; giorno = etichettaGiorno; }
    html += `<div class="evento"><div class="ora">${orario(e.data)}</div><div class="corpo"><div class="nome"><span class="impatto ${e.impatto}"></span>${sicuro(e.valuta)} · ${sicuro(e.titolo)}</div>
      ${e.previsione || e.precedente ? `<div class="dettaglio">Previsto ${sicuro(e.previsione || '–')} · Precedente ${sicuro(e.precedente || '–')}</div>` : ''}</div></div>`;
  }

  // Appuntamenti fissi
  html += '<div class="sezione">Appuntamenti fissi</div>';
  const fissi = ((agenda && agenda.eventi) || [])
    .filter((e) => assetOk(e.asset))
    .map((e) => ({ e, p: prossimaData(e) }))
    .sort((a, b) => (a.p ? a.p.ms : Infinity) - (b.p ? b.p.ms : Infinity));
  for (const { e, p } of fissi) {
    const data = p ? new Date(p.ms).toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' }) : 'data variabile';
    const incerto = p && p.certezza !== 'confermata' && p.certezza !== 'regola' ? `<span class="incerto">${p.certezza === 'circa' ? 'circa' : 'da verificare'}</span>` : '';
    html += `<div class="evento"><div class="corpo"><div class="nome">${sicuro(e.nome)}${incerto}</div>
      <div class="dettaglio">${sicuro(data)} · ore ${sicuro(e.ora)}${e.note ? ` · ${sicuro(e.note)}` : ''}</div>
      <div class="etichette">${(e.asset || []).map((a) => { const c = coloreAsset(a); return `<span class="etichetta" style="color:${c};border-color:${c}55;background:${c}18">${sicuro(a)}</span>`; }).join('')}</div></div>
      <div class="tra">${p ? traQuanto(p.ms) : ''}</div></div>`;
  }
  html += '<div class="avviso">Gli orari sono in ora italiana. Le date "da verificare" vanno controllate sul sito ufficiale.</div>';
  contenuto.innerHTML = html;
}

// ---------- navigazione ----------
function rottaAttuale() {
  const parti = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parti[0] === 'paese' || parti[0] === 'categoria') {
    return { sezione: parti[0] === 'paese' ? 'paesi' : 'categorie', voce: `${parti[0]}:${decodeURIComponent(parti[1] || '')}` };
  }
  return { sezione: ['home', 'paesi', 'categorie', 'agenda'].includes(parti[0]) ? parti[0] : 'home' };
}

function impostaTestata(titolo, conIndietro, voce) {
  $('#titolo').textContent = titolo;
  $('#indietro').hidden = !conIndietro;
  const esistente = document.querySelector('.testata .stella');
  if (esistente) esistente.remove();
  if (voce) $('#aggiorna').insertAdjacentHTML('beforebegin', bottoneStella(voce));
}

async function mostra(forza = false) {
  const r = rottaAttuale();
  document.querySelectorAll('.barra a').forEach((a) => a.classList.toggle('attiva', a.dataset.sezione === r.sezione));
  if (!fattorinoPronto()) {
    impostaTestata('Il mio Telegiornale', false);
    contenuto.innerHTML = `<div class="avviso"><strong>Manca l'indirizzo del fattorino.</strong><br>Apri il file <b>docs/config.js</b> e incolla l'indirizzo che Cloudflare ti ha dato (finisce con <b>.workers.dev</b>).</div>`;
    return;
  }
  const bottone = $('#aggiorna');
  bottone.classList.add('gira');
  try {
    if (!stato.elenco) contenuto.innerHTML = scheletro();
    await caricaElenco();
    if (r.voce) await schermataVoce(r.voce, forza);
    else if (r.sezione === 'paesi') schermataPaesi();
    else if (r.sezione === 'categorie') schermataCategorie();
    else if (r.sezione === 'agenda') await schermataAgenda();
    else await schermataHome(forza);
  } catch (e) {
    contenuto.innerHTML = `<div class="avviso"><strong>Il fattorino non risponde.</strong><br>${sicuro(e.message)}<br>Controlla la connessione e riprova con ↻.</div>`;
  } finally {
    bottone.classList.remove('gira');
  }
}

function ridisegna() {
  // cambia solo i filtri: niente nuove richieste al fattorino
  const r = rottaAttuale();
  if (r.sezione === 'agenda') return schermataAgenda();
  if ((r.voce && ultimaVista === r.voce) || (!r.voce && r.sezione === 'home' && ultimaVista === 'home')) {
    const home = !r.voce;
    const testa = home ? contenuto.querySelector('.filtri').outerHTML : '';
    contenuto.innerHTML = testa + disegnaLista(ultimeRisposte, home);
  } else mostra();
}

// ---------- tocchi ----------
document.addEventListener('click', (ev) => {
  const t = ev.target.closest('button');
  if (!t) return;
  if (t.dataset.stella) {
    cambiaStella(t.dataset.stella);
    const accesa = haStella(t.dataset.stella);
    document.querySelectorAll(`[data-stella="${CSS.escape(t.dataset.stella)}"]`).forEach((b) => { b.classList.toggle('accesa', accesa); b.textContent = accesa ? '★' : '☆'; });
    if (rottaAttuale().sezione === 'paesi' && !rottaAttuale().voce) schermataPaesi();
  } else if (t.dataset.ore) {
    stato.ore = Number(t.dataset.ore); memoria.scrivi('ore', stato.ore); ridisegna();
  } else if (t.dataset.asset) {
    stato.asset = t.dataset.asset; ridisegna();
  } else if (t.dataset.forti) {
    stato.soloForti = !stato.soloForti; ridisegna();
  } else if (t.dataset.mostraErrori) {
    const box = $('#errori'); if (box) box.hidden = !box.hidden;
  }
});
$('#aggiorna').addEventListener('click', () => mostra(true));
$('#indietro').addEventListener('click', () => (history.length > 1 ? history.back() : (location.hash = '#/home')));
window.addEventListener('hashchange', () => { window.scrollTo(0, 0); mostra(); });

// tira giù per aggiornare
let inizioY = null;
const tira = $('#tira');
window.addEventListener('touchstart', (e) => { inizioY = window.scrollY === 0 ? e.touches[0].clientY : null; }, { passive: true });
window.addEventListener('touchmove', (e) => { if (inizioY !== null) tira.classList.toggle('visibile', e.touches[0].clientY - inizioY > 70); }, { passive: true });
window.addEventListener('touchend', () => {
  if (tira.classList.contains('visibile')) { tira.classList.remove('visibile'); mostra(true); }
  inizioY = null;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
if (!location.hash) location.hash = '#/home';
mostra();
