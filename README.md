# Alice & Andrea — 12 giugno 2027 · versione famiglia 🧡

Sito one-page per gli invitati al matrimonio — **versione "orange", per la famiglia**.
È identico alla versione "green" per gli amici ([aliceandreamarried-green](https://github.com/soundwave00/aliceandreamarried-green) → https://soundwave00.github.io/aliceandreamarried-green/), ma senza la sezione goliardica "Quanto metto nella busta?": al suo posto c'è una piccola sezione sobria "Il nostro regalo" con solo l'IBAN.

Sito pubblicato: https://soundwave00.github.io/aliceandreamarried-orange/

HTML + CSS + JS statici, nessuna build necessaria — funziona con GitHub Pages.

## ⚠️ Due siti, due repo

Le modifiche comuni (IBAN, link del form, orari, foto, FAQ…) vanno fatte **in entrambi i repo**: `aliceandreamarried-orange` (famiglia) e `aliceandreamarried-green` (amici).

## Prima di mandare il link agli invitati

Nel file `index.html` ci sono ancora dei segnaposto:

1. **IBAN** — cerca `XXXXXXXXXXXXXX` nella sezione "Il nostro regalo" e mettici l'IBAN vero (il bottone "Copia IBAN" lo legge automaticamente dal testo).
2. **Link Google Form** — ✅ fatto: il bottone `📝 Compila il form` punta a https://forms.gle/oW3vMU45WHAnvGrY9 (per cambiarlo, modificare l'`href`).
3. **Foto** — in `assets/` ci sono 6 foto: `main.jpg` (sfondo hero) e `stupida3.jpg` (footer) sono quelle in uso; `main2.jpg`, `main3.jpg`, `stupida.jpg`, `stupida2.jpg` sono di scorta. Le illustrazioni del viaggio di nozze sono in `assets/viaggio/`. Per cambiarle basta sostituire il file mantenendo lo stesso nome, oppure cambiare il percorso nell'HTML.

## Anteprima in locale

Basta un server statico qualsiasi, per esempio:

```
npx serve .
```

oppure `python3 -m http.server` (meglio di aprire `index.html` con doppio clic: da `file://` Chrome blocca i font locali).

## Font e illustrazioni

Stessi di green:

- **Bristol** (`assets/fonts/Bristol.otf`, licenza SIL OFL in `Bristol-OFL.txt`) → solo per "Alice & Andrea".
- **Bimbo Sharpie** (`assets/fonts/BimboSharpie.ttf`, Zetafonts, CC BY-NC: il credito nel footer è obbligatorio) → titoletti. Versione *Trial*: numeri, `!`, `@` e lettere accentate sono esclusi con `unicode-range`.
- **Cocomat Pro** (`assets/fonts/CocomatPro-*.woff2`) → testi generici.
- **Lexend** (Google Fonts) → countdown, dove & quando, viaggio di nozze, FAQ.
- **Oche** (`assets/illustrazioni/oche-vinile.svg`) → nella line-up, con il "si balla".
- **Viaggio di nozze** (`assets/viaggio/*.webp`).

## Struttura

```
index.html   → la pagina
styles.css   → gli stili
script.js    → line-up (lato A / lato B), countdown, "Save the date" (.ics), copia IBAN, FAQ
assets/      → foto, font, illustrazioni
```
