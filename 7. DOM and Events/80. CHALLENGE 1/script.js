//! Project Info:
//. We will develop "Again" button functionality.

//. We will be building this Project in this whole section one by one.
//. While doing so we will learn how to do use DOM manipulation methods.

'use strict';

//! Note:
//- Lets define the secret number outside here, if you do that inside the
//- event handler, then it will create new number each time user clicks on the button.

//* Math.Random()
//- This will give the number between 0 and one
//.
let randomNumber = Math.random();

//- So, if we need a number between 1 and 20 then we will start multiplying it by 20.
//.
randomNumber = randomNumber * 20;

//* Math.trunc():
//- Lets remove the decimals
//.
randomNumber = Math.trunc(randomNumber);

//- 19.9999 will give 19. So, if you want to include the 20 also then
//.
randomNumber = randomNumber + 1;

//. Lets get score to decrease it if user enters the wrong guess.
const scoreElement = document.querySelector('.score');
let score = Number(scoreElement.textContent);

const mainButton = document.querySelector('.check');
mainButton.addEventListener('click', function () {
  debugger;
  const guessedElement = document.querySelector('.guess');
  const guessedElementValue = guessedElement.value;
  console.log(`${guessedElementValue} : ${typeof guessedElementValue}`);

  //* Number()
  //- We need to compare this number to the integer number that is randomly generated.
  //.
  const guessedNumber = Number(guessedElementValue);
  console.log(`${guessedNumber} : ${typeof guessedNumber}`);

  //. Logic for: If user enters empty value.
  const messageElement = document.querySelector('.message');
  if (!guessedNumber) {
    messageElement.textContent = 'Not a number';
  } else if (score === 0) {
    messageElement.textContent = 'You lost the game.!!!';
  } else if (guessedNumber === randomNumber) {
    //. Lets add the color to background if user wins.
    //* querySelector()
    //- As you can see you can select the normal element from the query selector also.
    //- So, basically query selector can select id, class and normal element.
    //.
    const bodyElement = document.querySelector('body');

    //! Note:
    //- In JS all the CSS attibute value names whose name has 2 words will become
    //- camal case. So, background-color will become backgroundColor
    //- These styles are set as inline styles.
    //* .style.backgroundColor
    //.
    bodyElement.style.backgroundColor = '#60b347';
    messageElement.textContent = '🥳 Correct Number!';

    //* .style.width
    //- Lets increase the width of the main guessed number.
    //.
    const mainNumberElement = document.querySelector('.number');
    mainNumberElement.style.width = '30rem';

    //. Lets also show the random number which was guessed right on ? area.
    mainNumberElement.textContent = randomNumber;
  } else if (guessedNumber > randomNumber) {
    messageElement.textContent = '📈 Too high';
    score -= 1;
    scoreElement.textContent = score;
  } else if (guessedNumber < randomNumber) {
    messageElement.textContent = '📉 Too Low';
    score -= 1;
    scoreElement.textContent = score;
  }
});
debugger;
const againButon = document.querySelector('.again');
againButon.addEventListener('click', function () {
  debugger;
  score = 20;
  randomNumber = Math.trunc(Math.random() * 20) + 1;

  const messageElement = document.querySelector('.message');
  messageElement.textContent = 'Start Guessing...';
  scoreElement.textContent = score;
  const mainNumberElement = document.querySelector('.number');
  mainNumberElement.textContent = '?';
  mainNumberElement.style.width = '15rem';
  const guessedElement = document.querySelector('.guess');
  guessedElement.value = '';
  const bodyElement = document.querySelector('body');
  bodyElement.style.backgroundColor = '#222';
});
