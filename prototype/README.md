# BGG Collection Randomizer

A high-fidelity, web-based tool to help you overcome "decision paralysis" by randomly selecting a board game from your collection. Featuring a **Styled Realism** aesthetic with a tactile, immersive interface.

## 🎯 Features

- **Random Game Selection**: Intelligent selection from your BGG collection.
- **Styled Realism Design**: A tactile, immersive interface with high-energy animations.
- **Phased Experience**: Transitioning from 2D carousels to a 3D physical workshop.
- **Smart Integration**: Connects with BoardGameGeek and Board Game Arena (BGA).
- **Physical Metaphors**: Interactive "physical" filters like boxes, meeples, and chests.

## 🚀 Roadmap

### **Phase 1: 2D Simple Randomizer**
- High-fidelity carousel for browsing owned games.
- One-click "Surprise Me" randomization.
- Simple, aesthetic-driven text filters.

### **Phase 2: Physical Filter System**
- Drag-and-drop filters for player count, weight, and platform.
- Multi-platform support (BGG, BGA).
- Advanced filtering mechanics.

### **Phase 3: 3D Engagement Layer**
- 3D diorama workshop environment.
- Immersive physical interactions with collection items.
- Physics-based randomization with 3D dice.

## 🛠️ Technical Stack

- **Frontend**: Angular
- **Styling**: TailwindCSS
- **Animation**: Angular Animations
- **3D Engine**: Three.js
- **State Management**: Signals / RxJS
- **API**: BGG XML API 2

## 📋 Requirements

- **Browser**: Modern web browser with WebGL support (for Phase 3).
- **Connection**: Internet access required for API integration.
- **Account**: A BoardGameGeek account with games marked as "owned."

## ⚠️ Notes

- **API Latency**: BGG API may take 2-5 seconds for initial collection fetches.
- **Caching**: Collections are cached locally to improve performance on subsequent visits.
- **Accessibility**: Built with keyboard-first navigation and ARIA support.

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

This is a rapid prototype project. Feel free to submit issues or pull requests for improvements.

---

**Bringing the tactile joy of board gaming to your decision process.**
