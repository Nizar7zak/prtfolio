# Nezar Zakout · Portfolio

Open Nezar.html in a modern browser. Keep the optional Nezar-Arcade.html beside it for offline gameplay. External sites open when you follow links. Sound starts when you turn it on.

## Explore

- The portrait opens in ASCII. Move the pointer over the letters or tap the portrait to send a ripple across it. Choose Photo to switch views. The pause control and your system’s reduced motion setting apply throughout the portfolio.
- The droplet in the console cycles through blue, mint and silver. On a phone, open the console from the top bar.
- Press `/` to focus the console. Type `help`, `projects`, `theme` or `cat`. Tab completes commands. The arrow keys recall past commands. The console runs a fixed list of local interactions.
- Choose Arcade in the top bar or type `play` to open the game menu.
- The photos in About link to the teaching and internship entries in the timeline. Open `#experience/gsg` or `#experience/all-tech` directly and select the photo to see the full frame. Escape closes the viewer.
- Ahmed Abdelrahman’s recommendation leads the section in About. Expand the row below to read Laurent Rime’s and Tom Duggan’s excerpts.
- The heart tab opens `#impact` for Gaza Connect, teaching and mentoring with TAP. Hover over a story or focus its link with the keyboard to change the pixel illustration.

## Projects

- Swipe, drag, use the arrows or select a name to browse all 15 projects. Select the counter to jump to any project. When the carousel has focus, use the left and right arrow keys to move between projects. Home and End jump to the first and last projects. Back to carousel returns to the slide you opened.
- The console accepts project names, numbers and shortcuts. The first five shortcuts are `ec`, `builder`, `cowork`, `wardyn` and `evnno`.
- Gaza Connect leads with a globe, a capture of the public portal and a matching example. Builder and Cowork use animated concepts with fictional data. Wardyn has an explanatory diagram. AZR uses a wordmark because its site was unavailable. The other projects use screenshots from their public sites.
- Select a preview to open the larger viewer. Tap a detail to zoom in or use the magnifying glass. At fit size, swipe or use the arrow keys to change views. Escape closes the viewer.
- Use the named tabs below the preview to switch screens. Gaza Connect, Builder, Cowork and evnno have local demonstrations. These use fictional data and perform no transactions.
- Use `#projects/` followed by the project ID, for example `#projects/wardyn`. From disk, Copy link copies the fragment alone to keep local paths private. A localhost link only works on this computer.

## Run the editable source

Use Node.js 22 or later. Run `npm ci`, then `npm run dev -- --hostname 127.0.0.1`. For production, use `npm run build` then `npm run start -- --hostname 127.0.0.1`.

Run `node offline.mjs` to rebuild Nezar.html in the project directory. It bundles the fonts, images, CV and German language certificate. Review contact information and personal documents before sharing.

## Arcade

The launcher opens a dialog. Only Play game creates the game iframe and loads its physics, models, textures and WebGL renderer. Exiting removes the iframe. The best time is stored in the current browser. Move with WASD or arrow keys, jump with Space and leave with Escape. Phones use the touch joystick and Jump button.

The ready-to-use game under public/arcade is a local build of Nezar’s BounceGame. The editable game-source directory has its own dependencies. To change it, run `npm ci` then `npm run build` inside game-source. Copy its portable folder contents into public/arcade, keeping the relative paths. From the project root run `node arcade-offline.mjs` to regenerate the offline game. Run `node offline.mjs` separately for the portfolio.

## Edit

Personal data, work history and project links live in data/portfolio.ts. Edit the project stories and screen order in app/content.ts. Store WebP captures in public/screens and original SVG illustrations in public/concepts. The carousel and picker are in app/ProjectIndex.tsx. Project details and their galleries are in app/Projects.tsx and app/Gallery.tsx. The four interactive examples are in app/Examples.tsx.

Career stories live in app/Experience.tsx, the console in app/Console.tsx and the personal stories in app/Impact.tsx. Recommendation excerpts live with their authors in data/portfolio.ts. The first entry stays visible in app/Chapters.tsx. The clock uses Africa/Cairo.

The portrait, recommendations and language certificate come from the original portfolio. The CV is Nezar’s latest one-page copy with the Egyptian telephone number. See ARTWORK.md for image credits and licenses/ for fonts.
