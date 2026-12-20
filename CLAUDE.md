# Il mio Telegiornale — note per Claude Code

App personale di notizie per Simone, pensata soprattutto per il trading (oro XAU/USD e crypto su Bitget: BTC, BGB, PEPE, BONK, PUMP).

## Regole fisse
- Tutto quello che vede Simone (app, messaggi, spiegazioni) è **in italiano**. Spiegazioni semplici, con esempi concreti.
- **Niente intelligenza artificiale** dentro l'app e **niente API a pagamento**: solo feed RSS/Atom gratuiti, Google News RSS, GDELT e Bing News RSS (riserva: Google e GDELT di solito rifiutano Cloudflare; campo `riserva` in fonti.json).
- Le notizie si scaricano **solo su richiesta**: quando Simone apre un paese/categoria o quando ha la stellina (Home). Nessun lavoro automatico in sottofondo.
- Mostrare solo titolo e link, mai il testo intero degli articoli (uso personale).

## Struttura
- `dati/fonti.json` — rubrica delle fonti (unione delle ricerche di Claude e Gemini), paesi e categorie. Campo `stato`: da_provare / funziona / non_funziona.
- `dati/parole_asset.json` — parole chiave che mettono le etichette ORO, USD, EUR, JPY, BTC, MEMECOIN, BGB (e il fulmine ⚡ per le notizie forti). Le sigle maiuscole fino a 3 lettere contano solo se scritte maiuscole.
- `dati/appuntamenti.json` — agenda fissa (Fed, BCE, NFP, CPI...). Le date "da_verificare" vanno controllate sui siti ufficiali.
- `fattorino/` — Cloudflare Worker (piano gratuito). `src/index.js` legge i feed senza librerie. Indirizzi: `/elenco`, `/paese/XX`, `/categoria/id`, `/agenda`, `/calendario`.
- `docs/` — l'app PWA (HTML/CSS/JS semplici, nessun framework), pubblicata con GitHub Pages dalla cartella `docs`. L'indirizzo del fattorino sta in `docs/config.js`.
- `strumenti/prova_feed.mjs` — prova tutti i feed e aggiorna `stato` in fonti.json.
- `ricerche/` — le due ricerche originali.

## Limiti del piano gratuito Cloudflare
100.000 richieste al giorno, 10 ms di calcolo per richiesta, massimo 50 richieste esterne per richiesta. Per questo il fattorino legge al massimo 40 feed per volta e solo i primi 200.000 caratteri di ogni feed. Se compare l'errore 1102 (calcolo esaurito) su una categoria, dividere la categoria in due o togliere i feed meno utili.

## Memoria
- Memoria di Cloudflare davanti al Worker (`[cache] enabled = true` in wrangler.toml, Cache-Control max-age=600).
- Memoria di riserva dentro il Worker (Map) e nel telefono (localStorage, 10 minuti).
