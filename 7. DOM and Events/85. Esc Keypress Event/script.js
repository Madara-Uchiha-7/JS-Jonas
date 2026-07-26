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
const overlay = document.querySelector('.overlay'); //. This class is to blur to background using CSS
const btnCloseModal = document.querySelector('.close-modal');

//. Logic to open small wondow/box
const openModal = function () {
  //! Note:
  //- We can remove the class given to the elememt
  //- using .remove(className1, className2,...)
  //.
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');

  //! Note:
  //- One quick Note for : modal.classList.remove('hidden');
  //- If you check the CSS for class .hidden
  //- you will see: display: none;
  //- So, in JS, instead of writing the :  modal.classList.remove('hidden');
  //- We could have also written the modal.style.display = "block";
  //- But our apprroch : modal.classList.remove('hidden');
  //- is better because otherwise you will need to rememer the attribute's value
  //- which is "block" in our case. Also if there are more attributes and values
  //- then you will need to add them here again.
  //- So it is always better to try to add the classes and their style to css file.
  //- and then you can simply activate or turn off these classes styles form JS.
};

const btnOpenModal = document.querySelectorAll('.show-modal');
for (let i = 0; i < btnOpenModal.length; i++) {
  btnOpenModal[i].addEventListener('click', openModal);
}

//. Function to add the .hidden class
const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

//! Note:
//- As you can see in below 2 event listeners
//- we are not doing closeModal()
//- we have written closeModal
//- If we write closeModal(), then it will call that function instantly
//- and we don't want that.
//.

//. Lets add the Event Listener to close the small window/box
btnCloseModal.addEventListener('click', closeModal);

//. Logic: If we click outside of the window then box/small window should close.
overlay.addEventListener('click', closeModal);

//. Lets add te logic for Esc key.
//- Key press events are called global event because they do not happen
//- on any specific element.
//- We add that on whole document.
//- keydown  - When we press any keyboard key.
//- keyup    - When we list our finger off the keyboard, this even will be triggered.
//- keypress - Fired when key is pressed continuously.
//.
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
    //. If model does not contain the hidden class, only then call close the modal.
    closeModal();
  }
});
