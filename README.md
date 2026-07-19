# Analog Anarchy

> A board game randomizer that picks your next play from your BoardGameGeek collection, filtered by player count and playtime.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=flat-square)](https://higherkey.github.io/bgg-random-game/)

## Background

Stop arguing about what to play tonight. Analog Anarchy connects to the [BoardGameGeek XML API](https://boardgamegeek.com/wiki/page/BGG_XML_API2) and randomly selects a game from your collection that matches your group size and available time.

## Install

```bash
git clone https://github.com/higherkey/bgg-random-game.git
cd bgg-random-game
npm install
```

## Usage

```bash
ng serve        # Start development server at localhost:4200
ng build        # Build for production (outputs to dist/)
```

## Tech Stack

- **Framework**: Angular v21 + Angular SSR
- **Styling**: Tailwind CSS v4
- **Data**: BoardGameGeek XML API2 via `fast-xml-parser`
- **Testing**: Vitest
- **Deployment**: GitHub Pages

## License

MIT
