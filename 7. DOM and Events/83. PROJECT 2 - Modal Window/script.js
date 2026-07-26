//! Project info:
//. We will be creating 3 boxes.
//. On clicking on each box, new small window will open which gives information
//. about that box. These 3 boxes has the same content, you can check the HTML.
//. This new winow can be closed by clickingon X or clicking outside the window or
//. clicking the Esc key.
//. If you see the HTML file, you will see that that small window or box
//. is already written. But using display : "none" in css file,
//. that window/box is hidden.

'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');

//! Note:
//- If there are more than 1 classes with the same name then use
//- querySelectorAll() instead of querySelector()
//- It will return us the NodeList. It is works same as array.
//.
const btnOpenModal = document.querySelectorAll('.show-modal');

for (let i = 0; i < btnOpenModal.length; i++) {
  //. Check the next code file.
}
