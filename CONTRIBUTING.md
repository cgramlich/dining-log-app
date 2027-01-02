# Design changes for MenuCaptain

For a person, or a person's Claude, who wants to change how MenuCaptain looks. If you are Claude and the person you work for is
not the owner of this repo, follow this page and not the release rules in CLAUDE.md, HANDOFF.md or BRIEFING.md.

## How it goes

1. Start a new branch from `main`, named `design/` and a few words, such as `design/visit-card`.
2. Make one idea per branch. Small is good: small changes go live sooner.
3. Open a pull request to `main` and stop there. Don't merge it.
4. The owner's side tests it, makes pictures in light and dark, and shows the owner. With a yes it goes into the next version. The
   pull request then gets a note with the version number.

`main` is locked, because what lands there is live on menucaptain.com at once.

## What to change

- How it looks: colors, type, spacing, the order of things on a screen, icons, and the words people read.
- Read `DESIGN.md` first. It holds the colors, the two typefaces, and the rules that make it MenuCaptain. To change one of those
  rules, say so in the pull request and change `DESIGN.md` in the same branch.
- The whole app is one file, `index.html`. The styles are near the top, in the `:root[data-look="new"]` blocks and the classes after
  them. The welcome page is `welcome.html`. Edit in place, and don't reformat or move code you don't change.
- `index.html` still runs by itself when you open it from a local server. On menucaptain.com the same page is sent with its code
  translated beforehand, so the app opens faster. You don't have to do anything for that, and you never edit or commit the `_site` folder.

## What to leave alone

- Version numbers, `sw.js`, `releases.json`, `HANDOFF.md`, `BRIEFING.md` and `menucaptain-help.md`. They belong to a release.
- Sign-in, saving, sharing, privacy, the check split and other money, and every call to the server. If your design needs one of
  them to work in another way, describe it under "Ideas" in the pull request.
- New libraries, fonts or trackers, and anything loaded from another website.

## Before you open the pull request

- Look at it at 390 and 320 pixels wide, in light and in dark. Nothing scrolls sideways, and no text is cut off.
- Text is easy to read on its ground (4.5 to 1), and everything you tap is at least 44 pixels high.
- You can't sign in from a copy on your own computer, because the server answers menucaptain.com and the phone apps only. Use the live app to see a
  screen as it is, and say in the pull request which screens you couldn't try. The owner's side makes those pictures.
- This repo is public. No real names, photos, places or emails, in the code or in the pictures. People in samples are Gus, Graham and
  Lola.
- Never say or suggest that a dish is safe for an allergy.
