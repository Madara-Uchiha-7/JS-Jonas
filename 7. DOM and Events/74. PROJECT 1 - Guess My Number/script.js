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
