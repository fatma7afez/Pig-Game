'use strict';

// selecting elements of game those will use it 
let score0El = document.getElementById('score--0');
let score1El = document.getElementById('score--1');

let current0El = document.getElementById('current--0');
let current1El = document.getElementById('current--1');

let diceEl = document.querySelector('.dice');
let player0El = document.querySelector('.player--0');
let player1El = document.querySelector('.player--1');

let btnNew = document.querySelector('.btn--new');
let btnRoll = document.querySelector('.btn--roll');
let btnHold = document.querySelector('.btn--hold');

// initialization values 
let currentScore, activePlayer, scores, playing;

const init = function () {
    scores = [0, 0];
    currentScore = 0;
    activePlayer = 0;
    playing = true;

    current0El.textContent = 0;
    current1El.textContent = 0;
    score0El.textContent = 0;
    score1El.textContent = 0;

    diceEl.classList.add('hidden');
    player0El.classList.remove('player--winner');
    player1El.classList.remove('player--winner');
    document.querySelector(`.player--${activePlayer}`).classList.add('player--active');
};

init();

const switchPlayer = function () {
    currentScore = 0;
    document.getElementById(`current--${activePlayer}`).textContent = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
    player0El.classList.toggle('player--active');
    player1El.classList.toggle('player--active');
}


btnRoll.addEventListener('click', function () {
    // 1-generating a radom dice roll
    if (playing) {
        let dice = Number(Math.trunc(Math.random() * 6) + 1);

        // 2-Add dice and display dice 
        diceEl.src = `dice-${dice}.png`;

        diceEl.classList.remove('hidden');

        // 3-check dice and rolling
        if (dice !== 1) {
            currentScore += dice
            console.log(activePlayer)
            document.getElementById(`current--${activePlayer}`).textContent = currentScore;

        } else {
            // switch to next player
            switchPlayer()
        }
    }
})


btnHold.addEventListener('click', function () {
    if (playing) {

        // 1-add current score to total score
        scores[activePlayer] += currentScore;
        document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];

        // 2- check current score >= 100
        if (scores[activePlayer] >= 100) {
            playing = false;
            diceEl.classList.add('hidden');

            document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
            document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');

        } else {
            // switch to next player
            switchPlayer();
        }
    }
});


btnNew.addEventListener('click', init)