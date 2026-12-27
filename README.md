# Arvind Answers

A supporter-made site about [Arvind Animal Activist](https://www.youtube.com/@arvindanimalactivist8192). Pick a doubt about going vegan and watch his answer.

It is not run by Arvind or Arshvani. The videos are theirs and play from YouTube.

## Run it

```bash
npm install
npm run dev
```

## Add his new videos to the search

```bash
npm run moments
```

Then commit and push `src/data/moments.json`.

## Where things are

- `src/lib/doubts.ts`: the doubts and the video that answers each one
- `src/lib/videos.ts`: lectures, debates, the vegan guide and the food rap
- `src/data/moments.json`: what is said in his videos, and when. The search reads it.
- `src/lib/stats.ts`: live views and subscribers, refreshed every 3 hours

Never start a video from code. YouTube counts a view only when the viewer presses play in its own player.
