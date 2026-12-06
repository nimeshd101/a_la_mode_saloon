# A La Mode Salon website

One-page static site (HTML5, CSS3, vanilla JS). No build step.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Confirm with the client before publishing
- Full opening hours (Google only shows "opens 8:30 AM").
- Actual service list (current six are taken from Google reviews).
- Address: Google says Tyre Junction, Peliyagoda 11300; Facebook says 131 Kandy Road, Dalugama (Tyre Junction), Kelaniya 11600. Pick one.
- Service names from Facebook highlights (H/Setting, G./L. H/Cut, etc.) were expanded by assumption.
- Google review link (the "Read reviews" button currently opens the Maps listing).
- Original photographs and a logo.

## Add your media
- Photos in `assets/images/`: bridal.jpg, bridal2.jpg, color1.jpg, color2.jpg, hair1.jpg, hair2.jpg, hair3.jpg, kids.jpg, wedding.jpg.
- Hero video: `assets/videos/hero.mp4` (H.264, no audio, under 8 MB; a 16:9 version crops best).
- Service cards without a photo (keratin, rebonding, hair setting, braiding, facial, manicure/pedicure) show a plain tile. Add `style="background-image:url('assets/images/NAME.jpg')"` to that card's `.ph` div.
- Logos are in `assets/logos/`, favicons in `assets/icons/`.

## Deploy on GitHub Pages
1. `git init && git add . && git commit -m "Initial site"`
2. Create a GitHub repository and `git remote add origin <url>` then `git push -u origin main`.
3. Repository Settings > Pages > Deploy from branch `main`, folder `/ (root)`.
4. The site appears at `https://<user>.github.io/<repo>/`.

## Testing status
See the delivery message: automated checks only; real-device and browser testing still needed.
