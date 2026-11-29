# Il mio Telegiornale — istruzioni per accenderlo

Il codice è già pronto. Mancano tre cose che si possono fare solo dal tuo PC:

1. provare quali feed funzionano davvero;
2. accendere il "fattorino" su Cloudflare;
3. caricare l'app su GitHub, così la apri dal telefono.

Le fa Claude Code per te. Tu devi solo creare l'account Cloudflare e premere "Consenti" un paio di volte.

---

## Cosa c'è nella cartella

| cartella / file | cosa contiene |
|---|---|
| `docs/` | l'app che vedi sul telefono |
| `fattorino/` | il fattorino che va a prendere le notizie (vive su Cloudflare) |
| `dati/fonti.json` | la rubrica delle fonti: le due ricerche unite |
| `dati/parole_asset.json` | le parole che mettono le etichette ORO, USD, BTC, MEMECOIN, BGB... |
| `dati/appuntamenti.json` | l'agenda fissa: Fed, BCE, dati sul lavoro USA, scadenze... |
| `ricerche/fonti-unite.md` | le fonti unite in tabelle, da leggere |
| `strumenti/prova_feed.mjs` | prova tutti i feed e segna quelli che funzionano |
| `CLAUDE.md` | le regole del progetto per Claude Code |

---

## Cloudflare: cos'è e come si attiva

**Cos'è, in parole semplici.** Cloudflare è un'azienda che ha computer accesi giorno e notte in tutto il mondo. Con il piano gratuito ti presta un pezzetto di computer dove far vivere il fattorino. Quando sul telefono tocchi "Cina", il telefono chiama il fattorino su Cloudflare. Il fattorino va dai giornali cinesi, prende i titoli e te li rimanda. Quando non chiedi niente, il fattorino dorme e non consuma nulla.

**Perché serve.** Il telefono da solo non può leggere i siti dei giornali: il browser lo blocca per sicurezza. Il fattorino fa da intermediario.

**Quanto costa.** Niente. Il piano gratuito permette 100.000 richieste al giorno. Tu ne userai qualche centinaio.

### Passo 1 — Crea l'account (5 minuti, lo fai tu)

1. Vai su **dash.cloudflare.com/sign-up**.
2. Scrivi la tua email e una password, poi premi il pulsante per creare l'account.
3. Apri la tua email e conferma l'indirizzo cliccando il link che ti hanno mandato.
4. Se Cloudflare ti chiede di "aggiungere un sito" o un dominio, **salta**: non ti serve.

Fine: non devi fare altro sul sito.

### Passo 2 — Collega Claude Code (lo fa Claude Code, tu premi un pulsante)

Claude Code scriverà il comando `npx wrangler login`. Si apre il browser con la pagina di Cloudflare:

1. se te lo chiede, accedi con email e password;
2. premi **Allow** (Consenti).

Da quel momento Claude Code può caricare il fattorino sul tuo account.

### Passo 3 — Il tuo indirizzo

Al primo caricamento Cloudflare può chiederti un **nome** per il tuo spazio, per esempio `simone`. L'indirizzo del fattorino diventerà qualcosa come:

`https://telegiornale-fattorino.simone.workers.dev`

Claude Code lo copia nell'app (file `docs/config.js`).

**Per controllare i consumi:** su dash.cloudflare.com vai in **Workers & Pages** e apri `telegiornale-fattorino`. Lì vedi quante richieste ha fatto.

---

## Il prompt da dare a Claude Code

1. Scarica e scompatta `telegiornale.zip` sul PC.
2. Apri Claude Code **dentro la cartella `telegiornale`**.
3. Incolla questo messaggio:

```text
Ciao! Questa cartella è il progetto "Il mio Telegiornale". Leggi prima CLAUDE.md e ISTRUZIONI.md.
Il codice è già scritto, ma non è mai stato provato con la rete vera. Fai questi passi uno alla volta.
Spiegami cosa fai in italiano semplice e fermati quando serve una mia azione.

1. PROVA DEI FEED. Esegui "node strumenti/prova_feed.mjs --paesi" e fammi un riassunto del rapporto:
   quanti feed funzionano e quali categorie o paesi hanno poche fonti.
   Per i feed importanti che non funzionano (banche centrali, dati USA, crypto) cerca l'indirizzo giusto
   sul sito ufficiale, correggilo in dati/fonti.json e riprova.

2. PROVA DEL FATTORINO SUL PC. Entra in "fattorino", esegui "npm install" e poi "npx wrangler dev".
   Apri /paese/IT, /categoria/crypto e /calendario e controlla che arrivino notizie con le etichette giuste
   (ORO, USD, BTC, MEMECOIN, BGB). Controlla anche l'orario del calendario: i dati USA delle 8:30 di
   New York devono risultare alle 14:30 italiane.

3. CLOUDFLARE. Ho già creato l'account. In fattorino/wrangler.toml metti la mia email nel campo CONTATTO.
   Esegui "npx wrangler login" (consento io nel browser) e poi "npx wrangler deploy".
   Se dà errore per il blocco [cache], toglilo e riprova. Dimmi l'indirizzo che ti dà Cloudflare.

4. Metti quell'indirizzo in docs/config.js.

5. GITHUB. Crea sul mio account GitHub (z7Wireless7z) un repository pubblico chiamato "telegiornale",
   carica tutto e attiva GitHub Pages dalla cartella /docs del ramo main. Dammi il link dell'app.

6. Spiegami come installare l'app sul mio telefono Android.

Regole: tutto in italiano, niente intelligenza artificiale dentro l'app, niente API a pagamento,
le notizie si scaricano solo quando le apro o se hanno la stellina.
```

---

## Installare l'app sul telefono Android

1. Apri il link dell'app con **Chrome**.
2. Tocca i tre puntini in alto a destra.
3. Tocca **Aggiungi a schermata Home** (oppure **Installa app**).

Ora hai l'icona come un'app vera.

---

## Come si usa

- **Home**: le notizie di quello che ha la stellina ★. All'inizio ci sono Cina, Crypto, Banche centrali e Oro e forex. Le cambi quando vuoi.
- **Paesi** e **Categorie**: tocca un nome per leggere le notizie, tocca ☆ per metterlo nella Home.
- **Filtri**: ultima ora / 6 / 24 / 48 ore, un asset alla volta (es. solo ORO), oppure "⚡ Solo importanti".
- **⚡ importante**: il titolo contiene una parola forte per quell'asset (es. FOMC, CPI, hack, delisting).
- **Agenda**: il calendario economico della settimana e gli appuntamenti fissi che muovono i prezzi.
- **↻ o tira giù**: aggiorna. Per 10 minuti l'app riusa le notizie già scaricate, così non spreca richieste.

Una cosa onesta da sapere: un titolo arriva sull'app qualche minuto dopo il fatto. Usala per capire perché il prezzo si muove e per non entrare a mercato proprio mentre esce una notizia forte, non per battere il mercato sulla velocità.
