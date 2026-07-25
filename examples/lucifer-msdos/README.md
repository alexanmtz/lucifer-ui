# Lucifer MS-DOS (terminal example)

Faithful port of the [lucifer-msdos](https://github.com/alexanmtz/lucifer-msdos) web algorithm, built **only as an example** that **consumes** `lucifer-ui` components. Not part of the library public API.

## Run

```bash
npm run build
node examples/lucifer-msdos/index.mjs
node examples/lucifer-msdos/index.mjs --demo
node examples/lucifer-msdos/index.mjs --locale pt-BR
```

## How the algorithm works (secret)

1. Type normally to fill the question field.
2. Press **`;`** to enter **mask mode**.
3. While masked, each keystroke is stored as the **real answer**, but the screen shows polite “gentle words”.
4. Press **Enter** to leave mask mode; finish typing the visible question.
5. Press **Enter** again — Lucifer reveals the secret answer (or a rude preset if you never masked).

This matches the web `main.js` behavior used on [lucifer-msdos.com](https://www.lucifer-msdos.com).
