# Sunrise Circles, Swaps & Stays

An interactive prototype of three solutions for **Sunrise Senior Living**, from a Stanford d.school needfinding project (Fall 2026) by Dylan Sih, Jacob Yu and Min Jung.

**Live prototype:** https://dylansih.github.io/SunriseSolutions/

## The app is a vessel

These solutions are business models, not a digital product. They're shown as one mobile app because that makes them easy to picture and click through. What Sunrise would actually run:

| Solution | What Sunrise runs | Facet |
| --- | --- | --- |
| **Sunrise Circles** | Resident-led interest groups on every campus and across the whole Sunrise network, with staff help to turn them into real gatherings | Build relationships |
| **Sunrise Swaps** | A transfer program between communities. Residents who want a change join a private list and a matching model finds swaps (including multi-way swaps), based on real feedback from the people who live there now | Maintain relationships |
| **Sunrise Stays** | A few guest rooms set aside at each campus, and Sunrise drivers between communities, so residents can stay near family and friends without staying under the same roof | Maintain relationships |

## Where it came from

We studied RV travelers 65+, a group that defines freedom through movement, and synthesized six "mantras of freedom" and a needs hierarchy under each. Our insight:

> One of the most important manifestations of freedom is successfully building and maintaining relationships, and the key to both is the ability to leave. To get out of a social situation that isn't working, or to end a visit before they overstay their welcome.

The solutions are for every resident joining Sunrise, not only former RV travelers. On wide screens, a **Behind this screen** panel next to the phone shows the finding, need and design principle each screen answers, plus what Sunrise would operate behind it.

## Designed for older users

- [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/), a typeface made for low-vision readers, at an 18px base size
- A text size setting (Regular, Large, Largest) on the Me tab
- Tap targets of 56px or more, a labeled tab bar, and a "Back" button with words, not just an arrow
- Few steps per task, ready-made date choices instead of a calendar picker, and one review screen with "Change" links
- No swipe-only gestures, no hidden menus, high-contrast colors
- Multi-step tasks (Stays, Swaps) are broken into short steps with a progress bar, and written answers come with tap-to-add starters
- Gentle motion that turns off when the device's reduce-motion setting is on

## Photos

Post photos, circle covers and room photos load from `assets/photos/`. See [assets/photos/README.md](assets/photos/README.md) for file names and the prompts used to generate them. Missing images fall back gracefully.

## Running it

Open `index.html` in a browser. No build step and no dependencies.

URL options:

- `?embed=1` shows just the phone, for embedding in a portfolio page with an iframe
- `?tab=swaps` or `?tab=stays` opens on that tab

## Files

```
index.html       page shell, phone frame, side panel
css/styles.css   all styles
js/data.js       sample residents, circles, gatherings and campuses (all fictional)
js/notes.js      "Behind this screen" notes (findings, needs and principles quoted from the final presentation)
js/app.js        screens, navigation and interactions
assets/photos/   post, circle cover and room photos
```
