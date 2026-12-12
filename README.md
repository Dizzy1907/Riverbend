# Riverbend

A calm pixel-art puzzle game. Turn the river tiles until the water from the spring reaches every flower.

- Levels that grow from 3x3 to 7x7, plus a new daily river
- Flowers to collect, and a pond of your own to fill with them and with animals
- English, Turkish, Spanish, German, French and Portuguese

## Play

Open `index.html` in a browser. The whole game is in that one file; there is nothing to install.

## Test

Needs [Node.js](https://nodejs.org).

```
cd app
npm test
```

This runs the rule tests, then the screen checks: a hidden Chrome or Edge opens `index.html?uitest` and clicks through the game like a player (gift, levels, win card, lives, undo, settings, flower book, pond and store, daily river). Your own save is put back afterwards.

## Android app

`app/` wraps the game with [Capacitor](https://capacitorjs.com). Needs Node.js and Android Studio. On Windows:

```
cd app
npm install
npm run apk
```

The ad IDs in `index.html` (`REWARD_AD`) and `app/android/app/src/main/res/values/strings.xml` (`admob_app_id`) are Google's public test IDs. Put your own there before a release.

## More

The rules and design are in [riverbend-design.md](riverbend-design.md).

## Fonts

The page carries two fonts inside it, so it looks right offline: [Jersey 10](https://fonts.google.com/specimen/Jersey+10) and [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans), both under the [SIL Open Font License 1.1](https://openfontlicense.org).

## License

Copyright (c) 2026 Dizzy1907. All rights reserved. The code is here to read; please ask before you copy, change or sell it.
