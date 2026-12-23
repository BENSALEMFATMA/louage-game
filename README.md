# Louage! لواج

An anime-style browser game about three friends crossing Tunisia by louage, the shared minibus that only leaves when it is full.

**Play it:** https://bensalemfatma.github.io/louage-game/

## The trips
1. **Tunis to Sidi Bou Said** - bargain in the medina, serve lablebi, fill the louage, dodge potholes and sheep, catch bambalouni, and find the right blue door before the wedding.
2. **Zaghouan** - drive past the Roman aqueduct, pick nesri roses, distil their water, trade it for ka'ak warka, and bring water back to Carthage.

## Controls
| | Computer | Phone |
|---|---|---|
| Walk, change lane | Arrow keys | On-screen buttons |
| Jump | Space | On-screen button |
| Talk | E | Talk button |
| Switch girl | 1, 2, 3 | Tap a face |
| Sound | M | Sound button |

## Run it
Download `index.html` and open it in a browser. Nothing to install.

## Change it
The game is plain JavaScript on a canvas, with no libraries.

- `src/` - the code, one file per part of the game
- `assets/` - the three heroines
- `tools/build.py` - joins everything into `index.html`

After a change, run `python tools/build.py` (Python 3, no packages needed) and reload the page.
To test a whole playthrough, serve the folder, load `tools/bot.js` in the browser console, then run `await bot(true, 1)`. The first value is playing well or badly, the second is the chapter.

Ideas for new cities, better Tunisian expressions and corrections are welcome: open an issue or a pull request.

## License
- **Code:** [MIT](LICENSE), copyright the Louage! team.
- **The three heroines:** all rights reserved. See [CHARACTERS-LICENSE.md](CHARACTERS-LICENSE.md).
