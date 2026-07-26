//! Project Info:
//. We will be building this Project in this whole section one by one.
//. While doing so we will learn how to do use DOM manipulation methods.

'use strict';

//! Event:
//- It reacts to something i.e. the element we want
//- and also we can decide when it should react and what to do in that reaction.

//- We want a event to button element.
//- We want something to happen after user clicks on the check button.
//- So we will use click event.
//- For second argument it takes the callback function.
//- This callback function is called the event handler.
//.
const mainButton = document.querySelector('.check');
mainButton.addEventListener('click', function () {
  debugger;
  //! Note:
  //- Whenever we get something from user interface then we will get it as a string.
  //- So, below value will also be in a string.
  //.
  const guessedElement = document.querySelector('.guess');
  const guessedElementValue = guessedElement.value;
  console.log(`${guessedElementValue} : ${typeof guessedElementValue}`);

  //* Number()
  //- We need to compare this number to the integer number that is randomly generated.
  //.
  const gussedNumber = Number(guessedElementValue);
  console.log(`${gussedNumber} : ${typeof gussedNumber}`);

  //. If user enters empty value
  if (!gussedNumber) {
    const errorMessage = document.querySelector('.message');
    errorMessage.textContent = 'Not a number';
  }
});
