//! Project Info:
//. We will be building this Project in this whole section one by one.
//. While doing so we will learn how to do use DOM manipulation methods.

'use strict';

//* querySelector()
//- To get the element from the document using class or id,
//- we can use querySelector(".className") OR
//- we can use querySelector("#id")
//- Note: While using querySelector(".className") : Make sure that there is only one class name.
//.
const messageClass = document.querySelector('.message');
console.log(messageClass);

//* .textContent
//- To Print the message or content which is inside the element we can use
//- below property.
//.
const messageClassText = messageClass.textContent;
console.log(messageClassText);

//- We can change the text content of the element also using =
//.
messageClassText = 'Correct Number!';

//. Let's do the same for the number Element which user needs to predict.
const victoryNumner = document.querySelector('.number');
victoryNumner.textContent = '7';

//. Lets change the Score:
const scoreElement = document.querySelector('.score');
scoreElement.textContent = '10';

//! Note:
//* Input Number element:
//* <input type = "number" class = ".guess" />
//- Since it is the input element, we can use .value property
//.
const gussedNumber = document.querySelector('.guess');
console.log(gussedNumber.value);
gussedNumber.value = 25;
