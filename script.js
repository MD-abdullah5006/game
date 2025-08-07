const gameBoard = document.querySelector('.game-board');
const movesSpan = document.querySelector('.moves');
const restartBtn = document.querySelector('.restart-btn');

let moves = 0;
let flippedCards = [];
let matchedPairs = 0;

const cards = [
    'A', 'A', 'B', 'B', 'C', 'C', 'D', 'D',
    'E', 'E', 'F', 'F', 'G', 'G', 'H', 'H'
];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createBoard() {
    shuffle(cards);
    for (let i = 0; i < cards.length; i++) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = cards[i];
        card.innerHTML = `<span class="hidden">${cards[i]}</span>`;
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    }
}

function flipCard() {
    if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
        this.classList.add('flipped');
        this.querySelector('span').classList.remove('hidden');
        flippedCards.push(this);

        if (flippedCards.length === 2) {
            moves++;
            movesSpan.textContent = `Moves: ${moves}`;
            checkForMatch();
        }
    }
}

function checkForMatch() {
    const [card1, card2] = flippedCards;
    if (card1.dataset.value === card2.dataset.value) {
        matchedPairs++;
        flippedCards = [];
        if (matchedPairs === cards.length / 2) {
            setTimeout(() => alert('You won!'), 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card1.querySelector('span').classList.add('hidden');
            card2.classList.remove('flipped');
            card2.querySelector('span').classList.add('hidden');
            flippedCards = [];
        }, 1000);
    }
}

function restartGame() {
    moves = 0;
    flippedCards = [];
    matchedPairs = 0;
    movesSpan.textContent = 'Moves: 0';
    gameBoard.innerHTML = '';
    createBoard();
}

restartBtn.addEventListener('click', restartGame);

createBoard();