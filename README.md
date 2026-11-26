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
2. **Link Google Form** — cerca `📝 Compila il form`: l'`href="#"` va sostituito con l'URL del form, e va rimossa la riga `<p class="cta-note">Il link verrà aggiunto a breve.</p>` subito sotto.
3. **Foto** — in `assets/` ci sono 6 foto: `main.jpg` (sfondo hero), `main2.jpg` (viaggio di nozze) e `stupida3.jpg` (footer) sono quelle in uso; `main3.jpg`, `stupida.jpg`, `stupida2.jpg` sono di scorta. Per cambiarle basta sostituire il file mantenendo lo stesso nome, oppure cambiare il percorso nell'HTML.

## Anteprima in locale

Basta un server statico qualsiasi, per esempio:

```
npx serve .
```

oppure aprire direttamente `index.html` nel browser (le mappe/font richiedono connessione internet).

## Struttura

```
index.html   → la pagina
styles.css   → gli stili
script.js    → line-up, countdown, "Save the date", copia IBAN, FAQ
assets/      → le foto
```
