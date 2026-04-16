// BGG COLLECTION RANDOMIZER - MAIN SCRIPT

class BGGRandomizer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.gameCollection = [];
    }

    initializeElements() {
        this.usernameInput = document.getElementById('username');
        this.playerCountInput = document.getElementById('playerCount');
        this.maxPlaytimeInput = document.getElementById('maxPlaytime');
        this.chooseButton = document.getElementById('chooseButton');
        this.loadingSection = document.getElementById('loadingSection');
        this.resultSection = document.getElementById('resultSection');
        this.errorSection = document.getElementById('errorSection');
        this.gameTitle = document.getElementById('gameTitle');
        this.gameDetails = document.getElementById('gameDetails');
        this.gameThumbnail = document.getElementById('gameThumbnail');
        this.errorMessage = document.getElementById('errorMessage');
        this.playAgainButton = document.getElementById('playAgainButton');
        this.tryAgainButton = document.getElementById('tryAgainButton');
    }

    bindEvents() {
        this.chooseButton.addEventListener('click', () => this.chooseGame());
        this.playAgainButton.addEventListener('click', () => this.reset());
        this.tryAgainButton.addEventListener('click', () => this.hideError());
        
        // Enter key support
        [this.usernameInput, this.playerCountInput, this.maxPlaytimeInput].forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.chooseGame();
                }
            });
        });
    }

    async chooseGame() {
        const username = this.usernameInput.value.trim();
        const playerCount = parseInt(this.playerCountInput.value);
        const maxPlaytime = parseInt(this.maxPlaytimeInput.value);

        // Validation
        if (!username) {
            this.showError('PLEASE ENTER A BGG USERNAME');
            return;
        }

        if (!playerCount || playerCount < 1) {
            this.showError('PLEASE ENTER A VALID PLAYER COUNT');
            return;
        }

        if (!maxPlaytime || maxPlaytime < 5) {
            this.showError('PLEASE ENTER A VALID MAX PLAYTIME (MINIMUM 5 MINUTES)');
            return;
        }

        try {
            this.showLoading();
            await this.fetchGameCollection(username);
            const filteredGames = this.filterGames(playerCount, maxPlaytime);
            
            if (filteredGames.length === 0) {
                this.showError('NO GAMES MATCH YOUR CRITERIA. TRY ADJUSTING PLAYER COUNT OR PLAYTIME.');
                return;
            }

            const selectedGame = this.selectRandomGame(filteredGames);
            this.displayResult(selectedGame);
            
        } catch (error) {
            this.handleError(error);
        }
    }

    async fetchGameCollection(username, retryCount = 0) {
        const apiUrl = `https://boardgamegeek.com/xmlapi2/collection?username=${encodeURIComponent(username)}&own=1&stats=1`;
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(apiUrl)}`;
        
        try {
            const response = await fetch(proxyUrl);
            
            if (!response.ok) {
                throw new Error(`PROXY ERROR: ${response.status}`);
            }

            const data = await response.json();
            const xmlText = data.contents;
            
            // Check if API is still processing (returns empty response for new requests)
            if (xmlText.trim() === '' || xmlText.includes('<message>')) {
                if (retryCount >= maxRetries) {
                    throw new Error('BGG API IS TAKING TOO LONG TO RESPOND. PLEASE TRY AGAIN LATER.');
                }
                // Wait and retry
                await this.delay(3000);
                return this.fetchGameCollection(username, retryCount + 1);
            }

            this.parseXMLResponse(xmlText);
            
        } catch (error) {
            if (error.message.includes('Failed to fetch')) {
                throw new Error('NETWORK ERROR. PLEASE CHECK YOUR INTERNET CONNECTION.');
            }
            throw error;
        }
    }

    parseXMLResponse(xmlText) {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        
        // Check for API error messages
        const errorElement = xmlDoc.querySelector('error');
        if (errorElement) {
            throw new Error(errorElement.textContent || 'INVALID USERNAME OR COLLECTION NOT FOUND');
        }

        const items = xmlDoc.querySelectorAll('item');
        this.gameCollection = [];

        items.forEach(item => {
            const nameElement = item.querySelector('name');
            const thumbnailElement = item.querySelector('thumbnail');
            const minPlayersElement = item.querySelector('minplayers');
            const maxPlayersElement = item.querySelector('maxplayers');
            const playtimeElement = item.querySelector('playingtime');
            
            if (nameElement) {
                const statsElement = item.querySelector('stats');
                this.gameCollection.push({
                    id: item.getAttribute('objectid'),
                    name: nameElement.textContent || 'UNKNOWN GAME',
                    thumbnail: thumbnailElement ? thumbnailElement.textContent : null,
                    minPlayers: statsElement ? parseInt(statsElement.getAttribute('minplayers')) : 1,
                    maxPlayers: statsElement ? parseInt(statsElement.getAttribute('maxplayers')) : 1,
                    playtime: statsElement ? parseInt(statsElement.getAttribute('playingtime')) : 30
                });
            }

        });

        if (this.gameCollection.length === 0) {
            throw new Error('NO GAMES FOUND IN COLLECTION OR COLLECTION IS EMPTY');
        }
    }

    filterGames(playerCount, maxPlaytime) {
        return this.gameCollection.filter(game => {
            return game.minPlayers <= playerCount && 
                   game.maxPlayers >= playerCount && 
                   game.playtime <= maxPlaytime;
        });
    }

    selectRandomGame(games) {
        const randomIndex = Math.floor(Math.random() * games.length);
        return games[randomIndex];
    }

    displayResult(game) {
        this.hideLoading();
        this.hideError();
        
        this.gameTitle.textContent = game.name;
        
        const details = [
            `PLAYERS: ${game.minPlayers}-${game.maxPlayers}`,
            `PLAYTIME: ${game.playtime} MINUTES`,
            `BGG ID: ${game.id}`
        ].join(' | ');
        
        this.gameDetails.textContent = details;
        
        if (game.thumbnail) {
            const img = document.createElement('img');
            img.src = game.thumbnail;
            img.alt = game.name;
            img.onload = () => {
                this.gameThumbnail.setAttribute('aria-label', `Thumbnail image of ${game.name}`);
            };
            img.onerror = () => {
                this.gameThumbnail.innerHTML = '<div style="color: #666; font-size: 0.9rem;">IMAGE FAILED TO LOAD</div>';
                this.gameThumbnail.setAttribute('aria-label', 'Game thumbnail failed to load');
            };
            this.gameThumbnail.innerHTML = '';
            this.gameThumbnail.appendChild(img);
        } else {
            this.gameThumbnail.innerHTML = '<div style="color: #666; font-size: 0.9rem;">NO IMAGE AVAILABLE</div>';
            this.gameThumbnail.setAttribute('aria-label', 'No game thumbnail available');
        }
        
        this.resultSection.style.display = 'block';
        this.resultSection.classList.add('hero-winner');

        
        // Scroll to result
        this.resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    showLoading() {
        this.hideAllSections();
        this.loadingSection.style.display = 'block';
        this.chooseButton.disabled = true;
        this.chooseButton.textContent = 'FETCHING...';
    }

    hideLoading() {
        this.loadingSection.style.display = 'none';
        this.chooseButton.disabled = false;
        this.chooseButton.textContent = 'CHOOSE MY GAME';
    }

    showError(message) {
        this.hideAllSections();
        this.hideLoading();
        this.errorMessage.textContent = message;
        this.errorSection.style.display = 'block';
        this.chooseButton.disabled = false;
        this.chooseButton.textContent = 'CHOOSE MY GAME';
    }

    hideError() {
        this.errorSection.style.display = 'none';
    }

    hideAllSections() {
        this.loadingSection.style.display = 'none';
        this.resultSection.style.display = 'none';
        this.errorSection.style.display = 'none';
    }

    reset() {
        this.hideAllSections();
        this.chooseButton.disabled = false;
        this.chooseButton.textContent = 'CHOOSE MY GAME';
        this.usernameInput.focus();
    }

    handleError(error) {
        console.error('BGG Randomizer Error:', error);
        
        let userMessage = 'AN UNEXPECTED ERROR OCCURRED. PLEASE TRY AGAIN.';
        
        if (error.message.includes('INVALID USERNAME')) {
            userMessage = 'INVALID BGG USERNAME OR COLLECTION NOT FOUND. PLEASE CHECK YOUR USERNAME.';
        } else if (error.message.includes('NO GAMES')) {
            userMessage = 'NO GAMES FOUND IN COLLECTION. MAKE SURE YOU HAVE GAMES MARKED AS "OWNED" ON BGG.';
        } else if (error.message.includes('NETWORK')) {
            userMessage = 'NETWORK ERROR. PLEASE CHECK YOUR INTERNET CONNECTION AND TRY AGAIN.';
        } else if (error.message.includes('TIMEOUT')) {
            userMessage = 'BGG API IS TAKING TOO LONG TO RESPOND. PLEASE TRY AGAIN IN A FEW MINUTES.';
        }
        
        this.showError(userMessage);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BGGRandomizer();
});

// Add some additional visual feedback
document.addEventListener('DOMContentLoaded', () => {
    // Add hover sound effect simulation with visual feedback
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.05)';
        });
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
    });

    // Focus management
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.focus();
    }
});
