// Simon Says Game
class SimonGame {
    constructor() {
        this.sequence = [];
        this.playerSequence = [];
        this.level = 0;
        this.isPlayerTurn = false;
        this.isGameActive = false;
        this.highScore = parseInt(localStorage.getItem('simonHighScore')) || 0;
        
        // Game elements
        this.startButton = document.getElementById('start-button');
        this.levelCounter = document.getElementById('level-counter');
        this.highScoreDisplay = document.getElementById('high-score');
        this.message = document.getElementById('message');
        this.gameButtons = document.querySelectorAll('.game-button');
        
        // Available colors
        this.colors = ['red', 'green', 'blue', 'yellow'];
        
        this.initGame();
    }
    
    initGame() {
        // Add event listeners
        this.startButton.addEventListener('click', () => this.startGame());
        
        this.gameButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const color = e.target.dataset.color;
                this.handlePlayerInput(color);
            });
        });
        
        console.log('Simon Says Game initialized');
        console.log('Current high score:', this.highScore);
        this.updateDisplay();
    }
    
    startGame() {
        console.log('Starting new game');
        this.sequence = [];
        this.playerSequence = [];
        this.level = 0;
        this.isGameActive = true;
        this.isPlayerTurn = false;
        
        this.startButton.disabled = true;
        this.startButton.textContent = 'Playing...';
        this.message.textContent = 'Watch the sequence!';
        this.message.className = '';
        
        this.nextRound();
    }
    
    nextRound() {
        console.log(`Starting level ${this.level + 1}`);
        this.level++;
        this.playerSequence = [];
        this.isPlayerTurn = false;
        
        // Add random color to sequence
        const randomColor = this.colors[Math.floor(Math.random() * 4)];
        this.sequence.push(randomColor);
        
        console.log('Current sequence:', this.sequence);
        this.updateDisplay();
        
        // Show sequence after shorter delay
        setTimeout(() => {
            this.playSequence();
        }, 500);
    }
    
    playSequence() {
        console.log('Playing sequence for player');
        this.message.textContent = 'Watch carefully...';
        
        this.sequence.forEach((color, index) => {
            setTimeout(() => {
                this.highlightButton(color);
                
                // After last color, enable player input
                if (index === this.sequence.length - 1) {
                    setTimeout(() => {
                        this.isPlayerTurn = true;
                        this.message.textContent = 'Your turn! Repeat the sequence.';
                        console.log('Player turn started');
                    }, 600);
                }
            }, index * 600);
        });
    }
    
    highlightButton(color) {
        console.log(`Highlighting button: ${color}`);
        const button = document.querySelector(`[data-color="${color}"]`);
        
        if (button) {
            button.classList.add('active');
            
            setTimeout(() => {
                button.classList.remove('active');
            }, 400);
        }
    }
    
    handlePlayerInput(color) {
        if (!this.isPlayerTurn || !this.isGameActive) {
            console.log('Player input ignored - not player turn or game inactive');
            return;
        }
        
        console.log(`Player clicked: ${color}`);
        this.playerSequence.push(color);
        
        // Visual feedback for player click
        this.highlightButton(color);
        
        // Check if player input is correct
        const currentIndex = this.playerSequence.length - 1;
        
        if (this.playerSequence[currentIndex] !== this.sequence[currentIndex]) {
            console.log('Wrong sequence! Game over.');
            this.gameOver();
            return;
        }
        
        // Check if player completed the sequence
        if (this.playerSequence.length === this.sequence.length) {
            console.log('Sequence completed correctly!');
            this.isPlayerTurn = false;
            this.message.textContent = 'Correct! Next round...';
            
            setTimeout(() => {
                this.nextRound();
            }, 800);
        }
    }
    
    gameOver() {
        console.log(`Game Over! Final level: ${this.level}`);
        this.isGameActive = false;
        this.isPlayerTurn = false;
        
        // Check for new high score
        if (this.level > this.highScore) {
            this.highScore = this.level;
            localStorage.setItem('simonHighScore', this.highScore.toString());
            this.message.textContent = `🎉 NEW HIGH SCORE! Level ${this.level} 🎉`;
            this.message.className = 'game-over new-high-score';
            console.log('New high score achieved:', this.highScore);
        } else {
            this.message.textContent = `Game Over! You reached level ${this.level}`;
            this.message.className = 'game-over';
        }
        
        this.startButton.disabled = false;
        this.startButton.textContent = 'Start Game';
        
        // Flash the screen red briefly
        document.body.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
        setTimeout(() => {
            document.body.style.background = 'linear-gradient(135deg, #2c3e50, #34495e)';
        }, 300);
        
        this.updateDisplay();
    }
    
    updateDisplay() {
        this.levelCounter.textContent = `Level: ${this.level}`;
        this.highScoreDisplay.textContent = `High Score: ${this.highScore}`;
        console.log('Display updated - Level:', this.level, 'High Score:', this.highScore);
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Simon Says game');
    const game = new SimonGame();
});