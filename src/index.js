// player 1
const scorePlayerOneEl = document.querySelector('.player--one .player__score');
const btnAddPlayerOneEl = document.querySelector('.player--one .player__controls--add');
const btnSubtractPlayerOneEl = document.querySelector('.player--one .player__controls--subtract');

// player 2
const scorePlayerTwoEl = document.querySelector('.player--two .player__score');
const btnAddPlayerTwoEl = document.querySelector('.player--two .player__controls--add');
const btnSubtractPlayerTwoEl = document.querySelector('.player--two .player__controls--subtract');

// functions

function addScore(scoreEl) {
    const score = parseInt(scoreEl.textContent);
    scoreEl.textContent = score + 1;  
    console.log(scoreEl.textContent);
}

function subtractScore(scoreEl) {
    const score = parseInt(scoreEl.textContent);
    scoreEl.textContent = score - 1;
    console.log(scoreEl.textContent);
}

// events 

// events 

btnAddPlayerOneEl.addEventListener('click', () => addScore(scorePlayerOneEl));
btnSubtractPlayerOneEl.addEventListener('click', () => subtractScore(scorePlayerOneEl));

btnAddPlayerTwoEl.addEventListener('click', () => addScore(scorePlayerTwoEl));
btnSubtractPlayerTwoEl.addEventListener('click', () => subtractScore(scorePlayerTwoEl));