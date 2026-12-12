# Sito del Poliambulatorio Medica - Milano

Sito statico one-page (HTML + CSS + JavaScript vanilla), senza framework, senza build e senza risorse esterne.
Funziona anche aprendo `index.html` direttamente dal computer.

## Struttura

```
index.html            pagina principale (one-page con ancore)
privacy.html          informativa privacy
grazie.html           pagina di conferma dopo l'invio del modulo
assets/css/style.css  stile (tutti i colori sono variabili in :root)
assets/js/main.js     menu, copia numero, mappa al clic, validazione, dissolvenza
assets/img/           immagini ottimizzate, logo, favicon, immagine Open Graph
favicon.ico
robots.txt, sitemap.xml
(CNAME non presente: va creato solo per un dominio personalizzato)
.nojekyll             dice a GitHub Pages di pubblicare i file così come sono
_attivazione/         NON pubblicata (in .gitignore): attivazione del modulo
```

## Segnaposto da sostituire a mano

| Segnaposto | Dove si trova | Con cosa sostituirlo |
|---|---|---|
| `[URL_SITO]` | `index.html` (canonical, Open Graph, JSON-LD, campo `_next`), `privacy.html` (canonical), `robots.txt`, `sitemap.xml` | L'indirizzo pubblico del sito **senza barra finale**, es. `https://nomeutente.github.io/sito-medica` oppure `https://www.dominio.it` |

Per trovarli tutti: cercare `[URL_SITO]` in tutti i file.

Il modulo è già collegato a FormSubmit con l'alias `https://formsubmit.co/fb621d1d3a2996d013eb8f95ffffa78b` (attributo `action` in `index.html`).

## Attivare il modulo di contatto (FormSubmit)

1. Aprire `_attivazione/attiva.html` nel browser e seguire i 4 passi.
2. Confermare l'email che FormSubmit invia alla casella dello studio.
3. Nella prima email di FormSubmit c'è una stringa casuale ("random-like string"): l'alias è `https://formsubmit.co/` seguito da quella stringa.
4. Inserirlo nell'attributo `action` del modulo in `index.html` (fatto: vedi sopra).
5. Al primo invio dal sito pubblicato FormSubmit può chiedere una nuova conferma per il nuovo indirizzo: basta premere di nuovo "Activate Form".

L'indirizzo email dello studio non compare mai nei file del sito.

## Pubblicazione su GitHub Pages

1. Creare un repository su GitHub (es. `sito-medica`), pubblico.
2. Caricare il contenuto di questa cartella (la cartella `_attivazione/` e le foto originali sono escluse da `.gitignore`):
   ```
   git init
   git add .
   git commit -m "Sito Poliambulatorio Medica"
   git branch -M main
   git remote add origin https://github.com/NOMEUTENTE/sito-medica.git
   git push -u origin main
   ```
3. Su GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, ramo `main`, cartella `/ (root)`, **Save**.
4. Dopo 1-2 minuti il sito è online su `https://NOMEUTENTE.github.io/sito-medica/`.
5. Sostituire `[URL_SITO]` con quell'indirizzo (senza barra finale), fare commit e push.
6. Attivare **Enforce HTTPS** nella stessa pagina delle impostazioni.

### Dominio personalizzato (facoltativo)

Il file `CNAME` non è presente: GitHub Pages legge il suo contenuto come nome di dominio,
quindi va creato solo quando serve e non può contenere commenti.

- Per usare un dominio (es. `www.poliambulatoriomedica.it`): creare il file `CNAME` e scrivere **solo** il dominio,
  su una riga, senza `https://` e senza altro testo. Poi, dal pannello del registrar, creare un record
  `CNAME` per `www` che punta a `NOMEUTENTE.github.io`, e impostare lo stesso dominio in Settings → Pages.

Ricordarsi di aggiornare `[URL_SITO]` con il dominio definitivo.

## Palette colori (ricavata dal logo)

Colori misurati sul file del logo con Pillow: verde `#41DB00` (11,1% dei pixel), nero `#000000` (6,5%), bianco.


Stile minimale: bianco dominante, un solo verde profondo per pulsanti e link,
il verde originale del logo usato solo nel motivo della croce.

| Variabile CSS | Codice | Uso |
|---|---|---|
| `--verde-logo` | `#41DB00` | Verde originale del logo: solo le piccole croci decorative. Mai per il testo |
| `--accento` | `#1B5E34` | Pulsanti, link, icone |
| `--accento-hover` | `#134626` | Pulsanti al passaggio del mouse |
| `--accento-tenue` | `#F0F5F1` | Sfondo leggerissimo di alcuni riquadri |
| `--inchiostro` | `#161A17` | Testo e titoli (al posto del nero) |
| `--testo-2` | `#555C57` | Testo secondario |
| `--superficie` | `#F7F8F6` | Fasce alternate |
| `--bordo` | `#E3E6E2` | Bordi sottili |
| `--bordo-campi` | `#6B726D` | Bordi dei campi del modulo |
| `--errore` | `#A3150C` | Messaggi di errore |

Contrasti principali (WCAG):

| Accostamento | Rapporto |
|---|---|
| `--inchiostro` su bianco / superficie | 17,6 / 16,5 |
| `--testo-2` su bianco / superficie / accento tenue | 6,9 / 6,5 / 6,2 |
| `--accento` su bianco / superficie | 7,8 / 7,3 |
| Bianco su `--accento` (pulsanti) | 7,8 |
| `--bordo-campi` su bianco (bordi, minimo 3:1) | 4,9 |
| `--errore` su bianco | 7,9 |
| `--verde-logo` su bianco | 1,85 → solo decorativo |

## Forme

La croce del logo, divisa in quattro blocchi a L, è l'unico elemento grafico ricorrente:
segno sopra i titoli di sezione, punto elenco, piccolo marchio verde nelle icone SVG,
marchio appoggiato sulla foto di copertina.

## Note

- Nessun indirizzo email è presente nei file pubblicati.
- I numeri di telefono sono scritti in chiaro nell'HTML come link `tel:`.
- Le uniche risorse esterne sono la mappa di Google (caricata solo al clic) e l'invio del modulo a FormSubmit.
