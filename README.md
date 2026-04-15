# BGG Collection Randomizer

A brutalist-styled web app that randomly selects a board game from your BoardGameGeek collection based on player count and playtime preferences.

## 🎯 Features

- **Random Game Selection**: Chooses a game from your BGG collection
- **Smart Filtering**: Filters by player count and maximum playtime
- **Brutalist Design**: Heavy black borders, orange backgrounds, bold typography
- **No Dependencies**: Pure HTML, CSS, and JavaScript
- **Error Handling**: Graceful handling of API issues and invalid inputs

## 🚀 Quick Start

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Enter your BGG username
4. Set your player count and max playtime
5. Click "CHOOSE MY GAME" to get a random selection

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for BGG API access
- Valid BoardGameGeek account with games marked as "owned"

## 🎮 How It Works

1. Enter your BGG username in the input field
2. Specify the number of players and maximum acceptable playtime
3. Click the massive "CHOOSE MY GAME" button
4. The app fetches your collection from BGG's API
5. Games are filtered based on your criteria
6. A random game is selected and displayed with a winner animation

## ⚠️ Important Notes

- The BGG API may have delays (2-5 seconds) for requests
- Only games marked as "owned" in your collection will be considered
- Player count filtering uses the game's published min/max player ranges
- Playtime is approximate and based on BGG's published times

## 🛠️ Technical Details

- **API**: BoardGameGeek XML API 2
- **Styling**: Pure CSS with brutalist design principles
- **Logic**: Vanilla JavaScript with DOMParser for XML handling
- **Design**: Inspired by brutalist web design with #FF4500 orange accents

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

This is a rapid prototype project. Feel free to submit issues or pull requests for improvements.

---

**Built with ❤️ for board game enthusiasts**
