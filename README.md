# Memflix 🎬

A Netflix-style memory website, built as a gift for my best friends. 💕

## Features

- Netflix-style intro, profile screen and browse page
- Photo and video memories with heartfelt captions
- Slideshow mode with background music and smooth transitions
- "My List" to save favourite memories
- Floating 3D hearts background
- Fully responsive (phone, tablet and desktop)

## Tech stack

React + Vite, plain CSS

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Add your own media

Personal photos, videos and music are not stored in this repository. Create these folders and files yourself:

```
public/
├── photos/
│   ├── cover.jpeg      (cover and profile picture)
│   ├── p1.jpeg ... p7.jpeg
│   └── v1.mp4 ... v7.mp4
└── music/
    └── song.mp3        (use royalty-free music)
```

## Customize

Edit `src/data.js` to change the name, titles and captions.

## Deploy

Deployed on Vercel. Because personal media is not in the repository, deploy from the local project folder:

```bash
npm i -g vercel
vercel --prod