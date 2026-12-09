---
title: Spotify Music
oneLiner: What made the top songs of 2023? A Python analysis and Looker dashboard of 950+ chart-topping tracks.
tags: [python, looker, data analysis, dashboard design]
order: 4
cover: ../../assets/projects/spotify/cover.jpg
coverAlt: Spotify 2023 Wrapped dashboard with top songs, top artists, and track audio features
links:
  - label: GitHub repo
    href: https://github.com/sallyduong/spotifyMusic
  - label: Dataset (Kaggle)
    href: https://www.kaggle.com/datasets/nelgiriyewithana/top-spotify-songs-2023
---

I cleaned and analyzed a [Kaggle dataset of the most-streamed Spotify songs of 2023](https://www.kaggle.com/datasets/nelgiriyewithana/top-spotify-songs-2023) in Python, then built a "2023 Wrapped" dashboard in Looker to explore the top tracks, artists, and how the feel of popular music is shifting.

![Spotify 2023 Wrapped dashboard: total streams, top 10 songs and artists, track releases per year, and audio features over time](../../assets/projects/spotify/dashboard.jpg)

## What the data showed

- *Blinding Lights* by The Weeknd was the top song of the year.
- Of the 953 tracks, 34 were by Taylor Swift.
- Danceability of popular songs is steadily declining.
- In 2020, valence (happiness) dropped sharply while acousticness spiked.

![Python notebook charts: audio features of the top 10 songs, tracks by release year, and top artists](../../assets/projects/spotify/notebook.jpg)
