Put your images and videos here. Files in this folder are served from the site
root and deployed with the build (Vercel hosts them).

  client/public/o8.mp4   ->   available at  /o8.mp4

Then map files to page slots in client/src/config.ts:

  media: {
    hero:  "/o8.mp4",       // hero (image or video)
    about: "/portrait.jpg", // about portrait
    g1:    "/wedding.mp4",  // gallery item 1
    // ...g2 ... g8
  },

A .mp4 / .webm / .mov path autoplays muted and looped; anything else renders
as an image. Slots you leave out show the placeholder.

Tip: keep videos reasonably small (short, compressed) — they're committed to
the repo and count toward Vercel's bandwidth.
