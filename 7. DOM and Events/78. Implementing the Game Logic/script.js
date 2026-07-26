//! Project Info:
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

//* Math.trunc()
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

  //! Note:
  //- We can add emoji using :-> Windows key + .
  //.

  const messageElement = document.querySelector('.message');
  //. Logic for: If user enters empty value.
  if (!guessedNumber) {
    messageElement.textContent = 'Not a number';
  } else if (score === 0) {
    messageElement.textContent = 'You lost the game.!!!';
  } else if (guessedNumber === randomNumber) {
    messageElement.textContent = '🥳 Correct Number!';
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
