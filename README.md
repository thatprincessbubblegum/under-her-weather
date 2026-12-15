# Under Her Weather

React + Vite site with three tabs:

- **Pictures**: the home page. It has a short About section, the photo collage, and Meet the People. Clicking the Pictures tab scrolls down to the photos.
- **Text**: a long-form written piece that you read from top to bottom, laid out like a newspaper feature, followed by About Us.
- **Video**: the same reading layout, built around videos, followed by About Us.

## Run it

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install
npm run dev        # opens a local preview, usually http://localhost:5173
npm run build      # makes the final site in /dist
npm run preview    # previews the /dist build
```

## Change the content

**All text, names, photos and videos are in `src/content.js`.** You shouldn't need to edit any other file.

| What | Where in `content.js` |
| --- | --- |
| Site name and tagline | `site` |
| Short about section (home) | `about` |
| Photos, with their hover title and caption | `gallery` |
| Group members (Meet the People and About Us) | `people`, `aboutUs` |
| Written piece (Text tab) | `story` |
| Videos (Video tab) | `videoPage` |

### Photos
1. Put your photos in `public/images/`, for example `public/images/beach.jpg`.
2. Add them in `content.js` like this: `{ src: img('beach.jpg'), title: '…', caption: '…' }`.
3. If you have an **odd** number of photos, the first one becomes the big wide tile on top. With an **even** number, they all go in the grid.

Hovering over a photo shows its title and caption on a dark band. Clicking a photo zooms it to full screen. In full screen, you can use the arrow buttons, the ← → keys or a swipe to move between photos, and Esc to close.

### Member photos
Add `photo: img('name.jpg')` to a person. If a person has no photo, their initials are shown instead.

### Videos
- To use a YouTube video, add `youtube: 'VIDEO_ID'`. The ID is the part after `v=` in the link.
- To use your own file, put it in `public/videos/` and add `src: vid('file.mp4')`.
- If a video has neither, it shows a "Video coming soon" placeholder.

### Fonts and colours
- The fonts load from Google Fonts in `index.html`: Bodoni Moda, Cormorant Garamond and Italiana.
- The colours are at the top of `src/styles.css`. They were taken from the moodboard palettes.

## Put it online
Run `npm run build` and upload the `dist` folder to any static host, such as Netlify, Vercel or GitHub Pages. The site uses `#/text`-style links, so pages never break when you refresh them, and the host doesn't need any extra setup.
