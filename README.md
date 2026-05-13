# StreamFlix Video Catalog

StreamFlix is a complete React + Vite web application for a streaming video catalog inspired by Netflix. It shows movies, series, episodes, genres, durations, poster images, and dynamic average ratings calculated from local JSON rating arrays.

## Features

- Modern dark streaming-platform UI
- Local JSON data for movies, series, and episodes
- Dynamic average rating calculation from multiple ratings
- Filters for all videos, movies only, series only, and genre
- Clickable series cards that show episodes with season, duration, image, and rating
- Reports for all videos, movies, movies by genre, series by genre, and selected series episodes
- Responsive layout for desktop, tablet, and mobile
- GitHub Pages deployment setup

## Project Structure

```text
src/
  components/
  data/
  pages/
  styles/
  utils/
```

## Install Dependencies

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173/`.

## Build for Production

```bash
npm run build
```

## Deploy to GitHub Pages

1. Confirm that `package.json` has the correct GitHub Pages URL:

```json
"homepage": "https://Hec0726.github.io/streamflix-video-catalog/"
```

2. Make sure your project is connected to a GitHub repository.
3. Run:

```bash
npm run deploy
```

This builds the app and publishes the `dist` folder to the `gh-pages` branch.

This repository also includes `.github/workflows/deploy.yml`, so GitHub Pages can deploy automatically from GitHub Actions every time `main` is pushed.

The Vite config uses `base: "./"`, which keeps JavaScript, CSS, and image assets working correctly after deployment to a GitHub Pages subfolder.

## Available Scripts

```bash
npm install
npm run dev
npm run build
npm run deploy
```

## Connection to the C++ OOP Version

This web version uses React and JSON, but it follows the same ideas as a C++ Object-Oriented Programming video catalog:

- A C++ base class like `Video` can represent shared data: `id`, `name`, `duration`, `genre`, `image`, and `ratings`.
- C++ derived classes like `Movie` and `Series` can inherit from `Video`, just like this app treats movies and series as related video objects.
- Polymorphism appears when movies and series are shown together in one catalog and handled through shared behavior, such as calculating ratings or displaying common fields.
- Episodes can be modeled as objects connected to a `Series`, similar to how this app links episode records to each series.
- Operator overloading in C++ could be used to print a video with `cout << video` or compare videos by rating. In this React version, display and comparison logic is handled with JavaScript functions instead.

## Notes for Presentation

The most important logic is in `src/utils/videoUtils.js`. The `getAverageRating` function receives a ratings array and calculates the average dynamically, so the app updates correctly whenever the JSON data changes.
