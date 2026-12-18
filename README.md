# Midtown Street Race · leaderboard

This branch holds only the online leaderboard for [Midtown Street Race](https://ajayramxai.github.io/midtown-street-race/).
It runs as a Netlify Function with Netlify Blobs storage; the game on GitHub Pages reads and saves scores here.

- `GET /api/midtown?id=…` returns the top 10 for followers, money and fastest race, plus that player's ranks
- `POST /api/midtown` saves a player's latest stats (one entry per device, names checked server-side)
