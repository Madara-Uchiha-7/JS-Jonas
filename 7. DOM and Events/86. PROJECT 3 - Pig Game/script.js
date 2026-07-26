//! How it works:
//- If user rolls a dice and if 1 comes then
//- user will be switched and user will lost the score if he did not hold it.
//- If each user keep holding the score then after each hold another user will get chance,
//- and who ever reaches to 10 first will win.

//. 0 -> Player 1
//. 1 -> Player 2

'use strict';

//. Selecting required Elements
const score0Ele = document.querySelector('#score--0');

//* getElementById()
//- We can also use getElementById() to get the element using its ID.
//- We do not need to write the # before it like we do in querySelector as you can see above.
//.
const score1Ele = document.getElementById('score--1');

const diceEle = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const currentScore0Ele = document.getElementById('current--0');
const currentScore1Ele = document.getElementById('current--1');
const player0Ele = document.querySelector('.player--0');
const player1Ele = document.querySelector('.player--1');
const resetBtn = document.querySelector('.btn--new');

//. Starting Conditions:
//- JS will automatically convert belows 0 score to string for .textContent.
//.
score0Ele.textContent = 0;
score1Ele.textContent = 0;
let currentScore = 0;
let activePlayer = 0; //. Since starting player will be 0 (i.e. 1), by default value is 0.
//. This dice will be visible when we will click on roll dice.
diceEle.classList.add('hidden');

//. Below will hold the scores of both the players.
const scores = [0, 0];

//. Playing : If game is still playable. If someone has already
//. won then we will not allow user to click the buttons. We will know when to by
//. using this variable.
let playing = true;

//. Get Current player element
const setActivePlayerScore = function (activePlayer, score) {
  const currentPlayerEle = document.getElementById(`current--${activePlayer}`);
  currentPlayerEle.textContent = score;
};

//. Switch Player
const switchPlayer = function () {
  //. If we want switch the player then change the active player.
  activePlayer = activePlayer === 0 ? 1 : 0;

  //. Change the animation of the changed player.
  //* toggele()
  //- This will add the class if it is not there
  //- and if it is there,it will remove it.
  //.
  player0Ele.classList.toggle('player--active');
  player1Ele.classList.toggle('player--active');
};

//. Rolling dice functionality.
btnRoll.addEventListener('click', function () {
  if (playing) {
    //. 1. Generate random number dice roll.
    const diceNumber = Math.trunc(Math.random() * 6) + 1;
    //. 2. Display dice.
    diceEle.classList.remove('hidden');
    diceEle.src = `dice-${diceNumber}.png`;
    //. 3. Check for rolled 1: if true, switch to next player.
    if (diceNumber !== 1) {
      //. Add a dice to current score.
      currentScore = currentScore + diceNumber;
      setActivePlayerScore(activePlayer, currentScore);
    } else {
      debugger;
      currentScore = 0;
      setActivePlayerScore(activePlayer, 0);
      //. Swith Player
      switchPlayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    //. Add current score.
    //. If user has already one score which user has holded,
    //. then if user press hold btutton again to hold its score,
    //. then it should add current score which he is at in current holded score and then
    //. assign it to new hold score.
    scores[activePlayer] += currentScore;
    const currentActivePlayerEle = document.getElementById(
      `score--${activePlayer}`
    );
    currentActivePlayerEle.textContent = scores[activePlayer];

    //. Chcek if user has 100 >= score
    if (scores[activePlayer] >= 21) {
      const activePlayerEle = document.querySelector(
        `.player--${activePlayer}`
      );
      activePlayerEle.classList.add('player--winner');
      //. Lets also remove active player class
      activePlayerEle.classList.remove(`player--active`);

      //. Lets close the game
      playing = false;

      //. Remove the dice
      diceEle.classList.add('hidden');
    } else {
      currentScore = 0;
      setActivePlayerScore(activePlayer, 0);
      //. Swith Player
      switchPlayer();
    }
  }
});

resetBtn.addEventListener('click', function () {
  //. Set scores to 0
  score0Ele.textContent = 0;
  score1Ele.textContent = 0;
  currentScore0Ele.textContent = 0;
  currentScore1Ele.textContent = 0;
  //. Rest the background
  const activePlayerEle = document.querySelector(`.player--${activePlayer}`);
  player0Ele.classList.remove('player--winner');
  player1Ele.classList.remove('player--winner');
  player0Ele.classList.add(`player--active`);

  //. Playing to true
  playing = true;
  currentScore = 0;
  scores[0] = 0;
  scores[1] = 0;
  activePlayer = 0;

  //. Remove the dice
  diceEle.classList.add('hidden');
});
