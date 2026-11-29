# Fonti unite: ricerca di Claude + ricerca di Gemini

Unione del 29 novembre 2026. **129 feed** in tutto: 30 trovati da tutte e due le ricerche, 75 solo da Gemini, 21 solo da Claude, 3 aggiunti dal piano (intelligenza artificiale e Il Sole 24 Ore).

Nessun feed è ancora stato provato dal vivo: lo fa Claude Code con `node strumenti/prova_feed.mjs`. Il file che usa l'app è `dati/fonti.json`; questo è il riassunto da leggere.

Dove le due ricerche non erano d'accordo:

- **CoinDesk**: indirizzo nuovo con `?outputType=xml` (Gemini); il vecchio `/feed/` non funziona più.
- **FXStreet**: tenuto `/rss/news` (Gemini); Claude indicava `/rss`.
- **OPEC**: Claude propone `news.rss` da verificare, Gemini dice che il feed è fermo. Tenuto, lo decide la prova.
- **Reuters, Kitco, Bitget, Binance, Whale Alert**: nessun RSS per entrambe. Si usano ricerche Google News al loro posto.
- **Calendario**: entrambe consigliano Forex Factory. Il fattorino usa la versione JSON perché contiene il fuso orario.

## Categorie

### 🏦 Banche centrali e dati

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Federal Reserve - Monetary Policy](https://www.federalreserve.gov/feeds/press_monetary.xml) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [Federal Reserve - Speeches & Testimony](https://www.federalreserve.gov/feeds/speeches_and_testimony.xml) | EN | Istantaneo (al rilascio testo) | alta | Claude + Gemini |
| [BCE - Press Releases & Speeches](https://www.ecb.europa.eu/rss/press.html) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [BCE - Statistical Press Releases](https://www.ecb.europa.eu/rss/statpress.html) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [Bank of Japan - What's New (EN)](https://www.boj.or.jp/en/rss/whatsnew.xml) | EN | Istantaneo / pochi secondi | alta | Claude + Gemini |
| [Bank of Japan - What's New (JP)](https://www.boj.or.jp/rss/whatsnew.xml) | JP | Istantaneo (prima della versione EN) | alta | Gemini |
| [Bank of England - News & MPC](https://www.bankofengland.co.uk/rss/news) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [Bank of England - Speeches](https://www.bankofengland.co.uk/rss/speeches) | EN | Istantaneo (al rilascio testo) | alta | Claude + Gemini |
| [Swiss National Bank - Monetary Policy](https://www.snb.ch/public/rss/en/mopo) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [Swiss National Bank - All News](https://www.snb.ch/public/rss/en/news) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [People's Bank of China (PBoC)](http://www.pbc.gov.cn/goutongjiaoliu/113456/2986536/index.html) | ZH | Istantaneo (secondi) | alta | Gemini |
| [BIS - Central Bankers' Speeches](https://www.bis.org/doclist/cbspeeches.rss) | EN | Minuti / ore | alta | Gemini |
| [U.S. BLS - Principal Economic Indicators](https://www.bls.gov/feed/bls_latest.rss) | EN | Istantaneo (08:30 EST) | alta | Gemini |
| [U.S. BLS - CPI (Inflazione USA)](https://www.bls.gov/feed/cpi.rss) | EN | Istantaneo (08:30 EST) | alta | Claude + Gemini |
| [U.S. BLS - Employment Situation (NFP)](https://www.bls.gov/feed/empsit.rss) | EN | Istantaneo (08:30 EST) | alta | Claude + Gemini |
| [U.S. BLS - PPI](https://www.bls.gov/feed/ppi.rss) | EN | Istantaneo (08:30 EST) | alta | Gemini |
| [U.S. BLS - JOLTS](https://www.bls.gov/feed/jolts.rss) | EN | Istantaneo (10:00 EST) | alta | Gemini |
| [U.S. BEA - GDP & PCE Inflation](https://apps.bea.gov/rss/rss.xml) | EN | Istantaneo (08:30 EST) | alta | Claude + Gemini |
| [U.S. Census Bureau - Press Releases](https://www.census.gov/newsroom/press-releases.xml) | EN | Istantaneo (08:30 EST) | alta | Gemini |
| [Eurostat - News Releases](https://ec.europa.eu/eurostat/en/search?p_p_id=estatsearchportlet_WAR_estatsearchportlet&p_p_lifecycle=2&p_p_resource_id=atom&_estatsearchportlet_WAR_estatsearchportlet_collection=CAT_EURNEW) | EN | Istantaneo (11:00 CET) | alta | Gemini |
| [UK ONS (via GOV.UK Atom)](https://www.gov.uk/search/research-and-statistics.atom?content_store_document_type=statistics_published&organisations%5B%5D=office-for-national-statistics) | EN | Istantaneo / minuti | alta | Gemini |
| [Fed - tutti i comunicati](https://www.federalreserve.gov/feeds/press_all.xml) | EN | istantanea | alta | Claude |
| [BCE - pubblicazioni](https://www.ecb.europa.eu/rss/pub.html) | EN | ore | alta | Claude |
| [BNS - Comunicati](https://www.snb.ch/public/rss/en/pressrel) | EN | istantanea | alta | Claude |
| [BNS - Annunci ad hoc](https://www.snb.ch/public/rss/en/adhoc) | EN | istantanea | alta | Claude |

### 🥇 Oro e forex

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [investingLive (ex ForexLive) - All Breaking](https://investinglive.com/feed) | EN | 1-3 minuti (tra i piu veloci gratuiti) | alta | Claude + Gemini |
| [investingLive - Central Banks](https://investinglive.com/feed/centralbank) | EN | 1-3 minuti | alta | Gemini |
| [FXStreet - Latest News](https://www.fxstreet.com/rss/news) | EN | 1-5 minuti | alta | Claude + Gemini |
| [Bloomberg - Markets](https://feeds.bloomberg.com/markets/news.rss) | EN | 1-5 minuti | alta | Gemini |
| [Wall Street Journal - Markets](https://feeds.content.dowjones.io/public/rss/RSSMarketsMain) | EN | 2-10 minuti (spesso primo su leak Fed) | alta | Gemini |
| [MarketWatch - Top Stories](https://feeds.content.dowjones.io/public/rss/mw_topstories) | EN | 2-10 minuti | alta | Gemini |
| [Investing.com - Forex News](https://www.investing.com/rss/news_1.rss) | EN | 3-10 minuti | alta | Gemini |
| [Investing.com - Commodities & Futures](https://www.investing.com/rss/news_11.rss) | EN | 3-10 minuti | alta | Gemini |
| [MINING.COM](https://www.mining.com/feed/) | EN | 15-60 minuti | alta | Gemini |
| [Myfxbook - Streaming Forex News](https://www.myfxbook.com/rss/latest-forex-news) | EN | 5-15 minuti | media | Gemini |
| [Sky News - Business](https://feeds.skynews.com/feeds/rss/business.xml) | EN | minuti | media-alta | Claude |
| [Reuters Business (via Google News)](https://news.google.com/rss/search?q=site:reuters.com/business+when:1h&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |
| [Reuters oro (via Google News)](https://news.google.com/rss/search?q=gold+site:reuters.com+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |
| [Kitco oro (via Google News)](https://news.google.com/rss/search?q=site:kitco.com+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | media | Claude + Gemini |

### ₿ Crypto

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [SEC - Press Releases](https://www.sec.gov/news/pressreleases.rss) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [SEC EDGAR - Nuovi Filing S-1 (Atom)](https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=S-1&dateb=&owner=include&count=40&search_text=&output=atom) | EN | Istantaneo (minuti dal deposito) | alta | Gemini |
| [CFTC - Press Releases](https://www.cftc.gov/RSS/RSSGP/rssgp.xml) | EN | Istantaneo / minuti | alta | Claude + Gemini |
| [ESMA - News (MiCA UE)](https://www.esma.europa.eu/rss.xml) | EN | Istantaneo (al rilascio) | alta | Claude + Gemini |
| [EBA - News (MiCA Stablecoin UE)](https://www.eba.europa.eu/rss.xml) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [The Block](https://www.theblock.co/rss.xml) | EN | 2-10 minuti | alta | Claude + Gemini |
| [CoinDesk](https://www.coindesk.com/arc/outboundfeeds/rss/?outputType=xml) | EN | 2-10 minuti | alta | Claude + Gemini |
| [Wu Blockchain (Substack)](https://wublock.substack.com/feed) | EN | Minuti / giornaliero | alta | Gemini |
| [Decrypt](https://decrypt.co/feed) | EN | 5-15 minuti | alta | Claude + Gemini |
| [Protos](https://protos.com/feed) | EN | 10-30 minuti | alta | Gemini |
| [DL News](https://www.dlnews.com/arc/outboundfeeds/rss/) | EN | Ore (feed lento) | alta | Gemini |
| [CryptoSlate](https://cryptoslate.com/feed/) | EN | 5-15 minuti | alta | Gemini |
| [Bitcoin Magazine](https://bitcoinmagazine.com/feed) | EN | 10-30 minuti | media | Gemini |
| [investingLive - Cryptocurrency](https://investinglive.com/feed/cryptocurrency) | EN | 1-5 minuti | alta | Gemini |
| [Cointelegraph - Main](https://cointelegraph.com/rss) | EN | 2-10 minuti | media | Claude + Gemini |
| [Investing.com - Cryptocurrency](https://www.investing.com/rss/news_301.rss) | EN | 5-15 minuti | media | Gemini |
| [FXStreet - crypto](https://www.fxstreet.com/rss/crypto) | EN | minuti | media | Claude |
| [CFTC - enforcement](https://www.cftc.gov/RSS/RSSENF/rssenf.xml) | EN | istantanea | alta | Claude |

### 🛡️ Hack e sicurezza crypto

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Cointelegraph - Hacks](https://cointelegraph.com/rss/tag/hacks) | EN | 2-15 minuti | media | Gemini |
| [Rekt News](https://rekt.news/rss/feed.xml) | EN | Ore (post-mortem) | alta | Claude + Gemini |
| [Web3 is Going Just Great](https://web3isgoinggreat.com/feed.xml) | EN | Ore / 1 giorno | alta | Gemini |
| [Trail of Bits Blog](https://blog.trailofbits.com/feed/) | EN | Giorni (analisi tecniche) | alta | Gemini |

### 🐸 Memecoin e Solana

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Solana Forum - Latest](https://forum.solana.com/latest.rss) | EN | Istantaneo | alta | Gemini |
| [Ethereum Foundation Blog](https://blog.ethereum.org/feed.xml) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [Memecoin pump.fun BONK PEPE (via Google News)](https://news.google.com/rss/search?q=%22pump.fun%22+OR+BONK+OR+PEPE+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | media | Claude |
| [Balene e movimenti on-chain (via Google News)](https://news.google.com/rss/search?q=Lookonchain+OR+Arkham+OR+%22Whale+Alert%22+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | media | Claude + Gemini |

### 🏛️ Bitget e exchange

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [GlobeNewswire - Press Releases](https://www.globenewswire.com/RssFeed/subjectcode/72-Press%20Releases/feedTitle/GlobeNewswire%20-%20Press%20Releases) | EN | Istantaneo (al rilascio PR) | alta | Gemini |
| [Coinbase Global - SEC EDGAR (Atom)](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001679788&type=&dateb=&owner=include&count=40&output=atom) | EN | Istantaneo (al deposito SEC) | alta | Gemini |
| [Coinbase - Status](https://status.coinbase.com/history.rss) | EN | istantanea | alta | Claude |
| [Coinbase Exchange - Status](https://status.exchange.coinbase.com/history.rss) | EN | istantanea | alta | Claude |
| [Bitget e BGB (via Google News)](https://news.google.com/rss/search?q=Bitget+OR+BGB+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | media | Claude + Gemini |

### 🛢️ Petrolio e materie prime

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [EIA - Press Releases](https://www.eia.gov/rss/press_rss.xml) | EN | Istantaneo (al rilascio) | alta | Claude + Gemini |
| [EIA - What's New](https://www.eia.gov/about/new/wntest3.php) | EN | Istantaneo (mer 10:30 EST) | alta | Gemini |
| [EIA - Today in Energy](https://www.eia.gov/rss/todayinenergy.xml) | EN | Giornaliero (analisi) | alta | Claude + Gemini |
| [Oilprice.com - Main](https://oilprice.com/rss/main) | EN | 5-20 minuti | alta | Gemini |
| [Rigzone - Latest News](https://www.rigzone.com/news/rss/rigzone_latest.aspx) | EN | 15-45 minuti | alta | Gemini |
| [OPEC - notizie](https://www.opec.org/opec_web/en/news.rss) | EN | istantanea | alta | Claude |
| [Reuters materie prime (via Google News)](https://news.google.com/rss/search?q=(OPEC+OR+oil+OR+sanctions)+site:reuters.com+when:1h&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |

### 🌍 Geopolitica, sanzioni e dazi

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [WTO - Latest News](https://www.wto.org/library/rss/latest_news_e.xml) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [U.S. Federal Register - All Documents](https://www.federalregister.gov/api/v1/documents.rss) | EN | Istantaneo (alla pubblicazione) | alta | Gemini |
| [White House - Presidential Actions](https://www.whitehouse.gov/presidential-actions/feed/) | EN | Istantaneo (minuti) | alta | Gemini |
| [U.S. Dept. of Defense (Pentagono)](https://www.defense.gov/DesktopModules/ArticleCS/RSS.ashx?max=10&ContentType=1&Site=945) | EN | Minuti / ore | alta | Gemini |
| [Consiglio dell'Unione Europea - Press](https://www.consilium.europa.eu/en/rss/pressreleases.ashx) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [UK OFSI - Financial Sanctions (Atom)](https://www.gov.uk/search/all.atom?organisations%5B%5D=office-of-financial-sanctions-implementation) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [Sky News - World](https://feeds.skynews.com/feeds/rss/world.xml) | EN | minuti | media-alta | Claude |

### 🤖 Intelligenza artificiale

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Intelligenza artificiale (via Google News, italiano)](https://news.google.com/rss/search?q=%22intelligenza+artificiale%22+when:1d&hl=it&gl=IT&ceid=IT:it) | IT | minuti | media | aggiunta dal piano |
| [Intelligenza artificiale (via Google News, inglese)](https://news.google.com/rss/search?q=(OpenAI+OR+Anthropic+OR+%22Google+Gemini%22+OR+Nvidia)+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | media | aggiunta dal piano |

## Paesi con fonti proprie

Tutti i paesi della lista hanno anche l'edizione nazionale di Google News (o GDELT se Google non c'è). Questi hanno in più fonti scelte dalle ricerche:

### 🇮🇹 Italia

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [ANSA - Economia](https://www.ansa.it/sito/notizie/economia/economia_rss.xml) | IT | 2-10 minuti | alta | Gemini |
| [Il Sole 24 Ore - Finanza](https://www.ilsole24ore.com/rss/finanza.xml) | IT | minuti | alta | aggiunta dal piano |

### 🇺🇸 Stati Uniti

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Associated Press (via Flipboard)](https://flipboard.com/@associatedpress/top-stories-u7govdf1z.rss) | EN | 1-5 minuti | alta | Gemini |
| [CNBC - Top News](https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100003114) | EN | 1-5 minuti | alta | Gemini |
| [Wall Street Journal - US Business](https://feeds.content.dowjones.io/public/rss/WSJcomUSBusiness) | EN | 2-10 minuti | alta | Gemini |
| [Axios](https://api.axios.com/feed/) | EN | 2-10 minuti | alta | Gemini |
| [White House - News](https://www.whitehouse.gov/news/feed/) | EN | Istantaneo / minuti | alta | Gemini |
| [Federal Reserve - Monetary Policy](https://www.federalreserve.gov/feeds/press_monetary.xml) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [Federal Reserve - Speeches & Testimony](https://www.federalreserve.gov/feeds/speeches_and_testimony.xml) | EN | Istantaneo (al rilascio testo) | alta | Claude + Gemini |
| [U.S. BLS - Employment Situation (NFP)](https://www.bls.gov/feed/empsit.rss) | EN | Istantaneo (08:30 EST) | alta | Claude + Gemini |
| [U.S. BLS - CPI (Inflazione USA)](https://www.bls.gov/feed/cpi.rss) | EN | Istantaneo (08:30 EST) | alta | Claude + Gemini |
| [U.S. BEA - GDP & PCE Inflation](https://apps.bea.gov/rss/rss.xml) | EN | Istantaneo (08:30 EST) | alta | Claude + Gemini |
| [U.S. Census Bureau - Press Releases](https://www.census.gov/newsroom/press-releases.xml) | EN | Istantaneo (08:30 EST) | alta | Gemini |
| [SEC - Press Releases](https://www.sec.gov/news/pressreleases.rss) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [Reuters USA (via Google News)](https://news.google.com/rss/search?q=site:reuters.com+when:1h&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |

### 🇨🇳 Cina

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [South China Morning Post - China](https://www.scmp.com/rss/4/feed) | EN | 5-15 minuti | alta | Gemini |
| [South China Morning Post - Economy](https://www.scmp.com/rss/318421/feed) | EN | 5-15 minuti | alta | Gemini |
| [CGTN - Business](https://www.cgtn.com/subscribe/rss/section/business.xml) | EN | 5-15 minuti | media | Gemini |
| [Asia Times](https://asiatimes.com/feed/) | EN | 15-60 minuti | alta | Gemini |
| [People's Bank of China (PBoC)](http://www.pbc.gov.cn/goutongjiaoliu/113456/2986536/index.html) | ZH | Istantaneo (secondi) | alta | Gemini |
| [Banca Popolare Cinese (via Google News)](https://news.google.com/rss/search?q=PBOC+OR+%22loan+prime+rate%22+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |
| [Reuters Cina (via Google News)](https://news.google.com/rss/search?q=China+site:reuters.com+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |

### 🇯🇵 Giappone

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Kyodo News+](https://english.kyodonews.net/rss/kyodonews-fzone.xml) | EN | 1-5 minuti | alta | Gemini |
| [Nikkei Asia](https://asia.nikkei.com/rss/feed/nar) | EN | 2-10 minuti | alta | Gemini |
| [The Japan Times](https://www.japantimes.co.jp/feed) | EN | 5-15 minuti | alta | Gemini |
| [Ministero Finanze Giappone (MoF)](https://www.mof.go.jp/news.rss) | JP | Istantaneo (secondi) | alta | Gemini |
| [NHK News (JP)](https://www.nhk.or.jp/rss/news/cat0.xml) | JP | 1-5 minuti | alta | Gemini |
| [Bank of Japan - What's New (EN)](https://www.boj.or.jp/en/rss/whatsnew.xml) | EN | Istantaneo / pochi secondi | alta | Claude + Gemini |
| [Banca del Giappone e yen (via Google News)](https://news.google.com/rss/search?q=%22Bank+of+Japan%22+OR+Ueda+OR+%22yen+intervention%22+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |

### 🇬🇧 Regno Unito

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Financial Times - Home](https://www.ft.com/rss/home) | EN | 2-10 minuti | alta | Gemini |
| [HM Treasury (GOV.UK Atom)](https://www.gov.uk/search/news-and-communications.atom?organisations%5B%5D=hm-treasury) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [BBC News - Business](https://feeds.bbci.co.uk/news/business/rss.xml) | EN | 2-10 minuti | alta | Gemini |
| [Sky News - Home](https://feeds.skynews.com/feeds/rss/home.xml) | EN | 1-5 minuti | alta | Gemini |
| [Bank of England - News & MPC](https://www.bankofengland.co.uk/rss/news) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [UK ONS (via GOV.UK Atom)](https://www.gov.uk/search/research-and-statistics.atom?content_store_document_type=statistics_published&organisations%5B%5D=office-for-national-statistics) | EN | Istantaneo / minuti | alta | Gemini |
| [UK OFSI - Financial Sanctions (Atom)](https://www.gov.uk/search/all.atom?organisations%5B%5D=office-of-financial-sanctions-implementation) | EN | Istantaneo (al rilascio) | alta | Gemini |

### 🇩🇪 Germania

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Destatis (Statistica Germania)](https://www.destatis.de/SiteGlobals/Functions/RSSFeed/DE/RSSNewsfeed/Aktuell.xml) | DE | Istantaneo (al rilascio) | alta | Claude + Gemini |
| [Deutsche Bundesbank - Speeches](https://www.bundesbank.de/service/rss/en/633296/feed.rss) | EN | Istantaneo (al rilascio) | alta | Claude + Gemini |
| [Handelsblatt - Top-Themen](https://www.handelsblatt.com/contentexport/feed/top-themen/) | DE | 5-15 minuti | alta | Gemini |

### 🇨🇭 Svizzera

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [News Service Bund (Governo Svizzero)](https://www.newsd.admin.ch/newsd/feeds/rss?lang=de&org-nr=1&offer-nr=308) | DE | Istantaneo (al rilascio) | alta | Gemini |
| [SRF News (Svizzera)](https://www.srf.ch/news/bnf/rss/1926) | DE | 2-10 minuti | alta | Gemini |
| [SWI swissinfo.ch - Top News](https://cdn.prod.swi-services.ch/rss/fre/rssxml/top-news/rss) | FR | 5-20 minuti | alta | Gemini |
| [Swiss National Bank - Monetary Policy](https://www.snb.ch/public/rss/en/mopo) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [BNS - Annunci ad hoc](https://www.snb.ch/public/rss/en/adhoc) | EN | istantanea | alta | Claude |

### 🇪🇺 Unione Europea

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [BCE - Press Releases & Speeches](https://www.ecb.europa.eu/rss/press.html) | EN | Istantaneo (secondi) | alta | Claude + Gemini |
| [BCE - Statistical Press Releases](https://www.ecb.europa.eu/rss/statpress.html) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [Eurostat - News Releases](https://ec.europa.eu/eurostat/en/search?p_p_id=estatsearchportlet_WAR_estatsearchportlet&p_p_lifecycle=2&p_p_resource_id=atom&_estatsearchportlet_WAR_estatsearchportlet_collection=CAT_EURNEW) | EN | Istantaneo (11:00 CET) | alta | Gemini |
| [Consiglio dell'Unione Europea - Press](https://www.consilium.europa.eu/en/rss/pressreleases.ashx) | EN | Istantaneo (al rilascio) | alta | Gemini |
| [POLITICO Europe](https://www.politico.eu/feed/) | EN | 2-10 minuti | alta | Gemini |
| [ESMA - News (MiCA UE)](https://www.esma.europa.eu/rss.xml) | EN | Istantaneo (al rilascio) | alta | Claude + Gemini |
| [EBA - News (MiCA Stablecoin UE)](https://www.eba.europa.eu/rss.xml) | EN | Istantaneo (al rilascio) | alta | Gemini |

### 🇷🇺 Russia

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Banca Centrale di Russia (CBR)](http://www.cbr.ru/rss/RssPress) | RU | Istantaneo (al rilascio) | alta | Claude + Gemini |
| [TASS](https://tass.com/rss/v2.xml) | EN | 1-5 minuti | bassa | Gemini |
| [The Moscow Times](https://www.themoscowtimes.com/rss/news) | EN | 5-15 minuti | alta | Gemini |
| [Meduza (EN)](https://meduza.io/rss/en/all) | EN | 10-30 minuti | alta | Gemini |
| [Reuters Russia e sanzioni (via Google News)](https://news.google.com/rss/search?q=Russia+sanctions+site:reuters.com+when:1d&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |

### 🇺🇦 Ucraina

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [The Kyiv Independent](https://kyivindependent.com/news-archive/rss/) | EN | 5-15 minuti | alta | Gemini |

### 🕌 Medio Oriente

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Al Jazeera English](https://www.aljazeera.com/xml/rss/all.xml) | EN | 1-5 minuti | media | Claude + Gemini |
| [The Times of Israel](https://www.timesofisrael.com/feed/) | EN | 1-5 minuti | alta | Gemini |
| [Al-Monitor](https://www.al-monitor.com/rss) | EN | 5-20 minuti | alta | Gemini |
| [Iran International (EN)](https://www.iranintl.com/en/feed) | EN | 2-10 minuti | media | Gemini |
| [Middle East Eye](https://www.middleeasteye.net/rss) | EN | 2-10 minuti | media | Gemini |
| [Reuters Medio Oriente (via Google News)](https://news.google.com/rss/search?q=(Iran+OR+Israel+OR+Saudi)+site:reuters.com+when:1h&hl=en-US&gl=US&ceid=US:en) | EN | minuti | alta | Claude |

### 🇮🇱 Israele

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [The Times of Israel](https://www.timesofisrael.com/feed/) | EN | 1-5 minuti | alta | Gemini |

### 🇮🇷 Iran

| fonte | lingua | velocità | affidabilità | trovata da |
|---|---|---|---|---|
| [Iran International (EN)](https://www.iranintl.com/en/feed) | EN | 2-10 minuti | media | Gemini |

## Senza feed RSS (da seguire in altro modo)

| fonte | perché |
|---|---|
| Myfxbook Economic Calendar | Endpoint storico bloccato alla verifica diretta; preferire FairEconomy XML. |
| Kitco News | Endpoint kitconewsfeedextended inaccessibile in verifica remota (probabile blocco anti-bot); testare dal proprio IP o via Google News RSS. |
| World Gold Council / LBMA | Nessun RSS nativo pubblico verificato; i report su riserve auree ed ETF vengono ripresi subito da MINING.COM e Investing.com. |
| The Defiant / Unchained Crypto | URL storici (thedefiant.io/feed/, unchainedcrypto.com/feed/) citati in directory ma senza verifica di stato live recente; testare localmente. |
| Bitget Announcements / Morph Blog | Nessun RSS nativo esposto su bitget.com o blog.morph.network; monitorare tramite GlobeNewswire + Google News RSS (Bitget OR BGB OR Morph). |
| Binance Announcements / Coinbase Blog | Binance annunci protetto da Cloudflare/403 (RSS Binance News riservato a partner); Coinbase Blog RSS non risponde. Usare Google News RSS + The Block/CoinDesk. |
| SlowMist / Immunefi / Chainalysis | URL storici (slowmist.medium.com/feed, medium.com/feed/immunefi, chainalysis.com/feed/) presenti in directory ma non confermati live a fine 2026; testare localmente. |
| Whale Alert / Lookonchain / Arkham | Nessun RSS nativo gratuito (piani premium per API/alert); intercettare i movimenti principali via CoinDesk, The Block e Google News RSS (Lookonchain OR Arkham). |
| Solana Status / SolanaFloor / Helius | status.solana.com/history.atom inaccessibile alla verifica diretta; SolanaFloor non ha RSS XML nativo. |
| OPEC / IEA / U.S. OFAC / USTR / ISW | OPEC pressreleases.rss fermo dal 2022, OFAC ofac.xml ritirato, IEA blocca con 403 e mette l'OMR a pagamento per 3 mesi, ISW bridge inattivo. Usare Federal Register + Oilprice + Reuters via Google News RSS. |
| Xinhua / Global Times / Caixin / HKFP | Xinhua, Global Times e Caixin non offrono RSS XML nativi aperti (Feeder li genera via scraping web); Caixin ha paywall. Per HKFP testare localmente hongkongfp.com/feed/ o usare Google News RSS. |
| Neue Zurcher Zeitung (NZZ) | Gli URL nzz.ch/wirtschaft.rss e nzz.ch/recent.rss risultano bloccati in verifica remota; testare dal proprio IP. |

## Parole chiave per le etichette

- **ORO** (Oro (XAU/USD)). Forti ⚡: FOMC, rate cut, rate hike, taglio tassi, tagli dei tassi, rialzo tassi, CPI, Core CPI, NFP, nonfarm payrolls, payrolls, PCE, safe haven, bene rifugio, central bank gold, gold reserves, riserve auree, Hormuz, escalation. Normali: oro, gold, XAU, XAU/USD, bullion, Fed, Warsh, Powell, tassi, inflazione, inflation, real yields, rendimenti reali, Treasury yields, guerra, war, missile, ceasefire, cessate il fuoco, sanctions, sanzioni, tariffs, dazi, recession, recessione, dovish, hawkish, World Gold Council, SPDR Gold, Iran, Israele, Israel, occupazione, disoccupazione, debito USA.
- **USD** (Dollaro). Forti ⚡: FOMC, NFP, nonfarm payrolls, CPI, Core CPI, PCE, core PCE, jobless claims, retail sales, US GDP, PIL USA, dot plot, Beige Book, shutdown, debt ceiling. Normali: dollaro, dollar, USD, DXY, greenback, Fed, Warsh, Powell, Waller, Jefferson, Bowman, Bessent, tassi USA, inflazione USA, buste paga, sussidi, vendite al dettaglio, ISM, PMI, Treasury, Tesoro USA, Treasury auction, asta Treasury, bid-to-cover, tariff, Section 301, deficit, debito USA, hawkish, dovish, verbali Fed, FOMC minutes.
- **EUR** (Euro). Forti ⚡: BCE, ECB, Lagarde, deposit rate, HICP, flash HICP, Governing Council. Normali: euro, EUR, EUR/USD, Hernandez de Cos, de Cos, inflazione Eurozona, eurozone inflation, euro area inflation, German CPI, inflazione Germania, Destatis, Bundesbank, Bund, Bund yields, BTP, spread, IFO, ZEW, TTF, gas europeo, European gas, EU tariffs, dazi UE, PIL Germania, German GDP, PIL Eurozona, Commissione Europea, Brussels, Bruxelles.
- **JPY** (Yen). Forti ⚡: BoJ, Bank of Japan, Banca del Giappone, Ueda, yen intervention, intervento valutario, FX intervention, currency intervention, rate check. Normali: yen, JPY, USD/JPY, Takata, Tamura, MoF, Ministry of Finance, Ministero delle Finanze giapponese, Tokyo CPI, Japan CPI, CPI Giappone, Shunto, Tankan, JGB, JGB yields, carry trade, Outlook Report.
- **BTC** (Bitcoin). Forti ⚡: spot ETF, ETF inflow, ETF inflows, ETF outflow, ETF outflows, flussi ETF, SEC, CFTC, hack, hacked, exploit, halt withdrawals, withdrawals halted, prelievi sospesi, liquidations, liquidazioni, Strategic Bitcoin Reserve, riserva strategica, CLARITY Act, GENIUS Act. Normali: Bitcoin, BTC, ETF, BlackRock, IBIT, MicroStrategy, Saylor, Atkins, Selig, MiCA, stablecoin, Tether, USDT, USDC, breach, insolvency, insolvenza, options expiry, scadenza opzioni, max pain, capitulation, Coinbase, Binance, afflussi, deflussi, lawsuit, enforcement, outage, crypto, criptovalute.
- **MEMECOIN** (Memecoin (PEPE, BONK, PUMP)). Forti ⚡: delisting, delist, delists, Binance lists, Binance will list, Coinbase adds, Binance listing, Coinbase listing, rug pull, Solana outage, token unlock, cliff unlock. Normali: memecoin, memecoins, meme coin, meme coins, PEPE, BONK, pump.fun, Pumpfun, PUMP token, $PUMP, LetsBonk, Solana, SOL, Alpenglow, whale, whales, balena, balene, Lookonchain, Arkham, buyback, riacquisto, sblocco token, vesting, airdrop, Binance Alpha, Canary PEPE ETF, Bonkbot, Raydium, BONK burn, short squeeze, congestione Solana, listing.
- **BGB** (Bitget Token (BGB)). Forti ⚡: BGB burn, quarterly burn, burn trimestrale, Proof of Reserves, Protection Fund, security incident, withdrawals paused, withdrawals suspended, Bitget hack. Normali: Bitget, BGB, Gracy Chen, Morph Foundation, Morph unlock, sblocco BGB, Launchpool, Launchpad, Bitget Wallet, Bitget US, Bitget IPO, UEX, rToken, Kraken listing.

Titoli scartati come clickbait se contengono: price prediction, previsione prezzo, previsioni di prezzo, could hit, 100x, 1000x, presale, prevendita, sponsored, partner content, how to buy, come comprare, airdrop guide, best memecoin, best meme coin, top 5 coins, referral, will explode, to $1, podcast.
