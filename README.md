# DJBruhh

A music studio that runs in your browser. Pick an instrument, record a sample, loop it, stack a few and download your track as an MP3.

## Put it online with GitHub Pages

1. Make a new **public** repository on GitHub, for example `DJBruhh`.
2. Choose **Add file > Upload files** and drag in everything from this folder. `index.html` must be at the top level, not inside another folder.
3. Press **Commit changes**.
4. Open **Settings > Pages**. Under **Branch** choose `main` and `/ (root)`, then **Save**.
5. Wait a minute or two. Your site is at `https://YOUR-USERNAME.github.io/DJBruhh/`.

To try it on your computer first, double-click `index.html`.

## How it works

| Mode | What you get |
| --- | --- |
| Beginner | Six instruments, one-tap ideas, timing tidied up for you, MP3 download |
| Pro type shi | All of that, plus importing MP3 or WAV samples, trimming, tempo, 4-bar samples, snap, tone, echo and WAV download |

Tap **Guide me** at any time for pop-ups that point at each button and walk you through a full track.

Tap **Look** to switch between black and white, pure black, and black with any colour from the colour wheel.

On a computer you can play with your keyboard. The letters are shown on the keys. Space plays and pauses.

Your track saves in the browser you made it in. Clearing that browser's site data deletes it.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The screens |
| `style.css` | The look. The three colour modes are at the top |
| `sounds.js` | The instruments, all generated in code |
| `app.js` | Recording, looping, arranging, downloading, the guide and the look switch |
| `anton.woff2` | The font for the big name ([Anton](https://fonts.google.com/specimen/Anton), OFL) |
| `lame.min.js` | [lamejs](https://github.com/zhuker/lamejs) 1.2.1, the MP3 encoder (LGPL) |
