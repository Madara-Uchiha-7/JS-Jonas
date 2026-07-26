// Lets check how to handle the rejected promise.
// To do so, lets handle the error in which our conenction is lost while
// we give AJAX call fecth(). Because fetch() promise only rejects
// when there is no internet connection.
// To do so, first load the page, click on where am I.
// Then countries tabs will appear.
// Then go to network tab and then click on online
// and then select offline. Also checkmark the disable cache button.
// On console you will see the error before adding the code to
// handle the rejected promise.
// You will get something like below:
// GET https://restcountries.com/v3.1/name/portugal net::ERR_INTERNET_DISCONNECTED
// app.js:48
//  Uncaught (in promise) TypeError: Failed to fetch
//     at getCountryData (app.js:48:3)
//     at HTMLButtonElement.<anonymous> (app.js:64:3)

// As you can see, it shows uncaught promise.

// There are 2 ways to handle the reject.
// 1st way is is the pass the 2nd callback function.
// 1st callback function is called when promise is fulfilled
// 2nd one is called when the promise is rejected.
// Check getCountryData()'s commented line to see how it is handled using
// 1st approch :-> . , (err) => alert(err)
// Another approch that is 2nd one is better in which we handle the error
// globally.

"use strict";

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

const renderCountry = function (data, className = "") {
  debugger;
  let languages = "";
  let currencies = "";
  for (const [key, value] of Object.entries(data.languages)) {
    languages = data.languages[key];
    break;
  }
  for (const [key, value] of Object.entries(data.currencies)) {
    currencies = data.currencies[key].name;
    break;
  }
  const html = `<article class="country ${className}">
          <img src="${data.flags.png}" alt="" class="country__img" />
          <div class="country__data">
            <h3 class="country__name">${data.name.common}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row">
            <span>👫</span>
            ${(+data.population / 1000000).toFixed(1)}
            </p>
            <p class="country__row"><span>🗣️</span>${languages}</p>
            <p class="country__row"><span>💰</span>${currencies}</p>
          </div>
        </article>`;

  countriesContainer.insertAdjacentHTML("beforeend", html);
  // countriesContainer.style.opacity = 1;
  // We will add above line in finally() because it will be called
  // no matter what.
};

const getCountryData = function (country) {
  debugger;
  fetch(`https://restcountries.com/v3.1/name/${country}`)
    .then(
      (response) => response.json()
      // , (err) => alert(err)
    )
    .then((data) => {
      renderCountry(data[0]);
      const neighbour = data[0].borders?.[0];
      if (!neighbour) {
        return;
      }
      // Neighbour
      return fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`);
    })
    .then((response) => response.json())
    .then((data) => renderCountry(data[0], "neighbour"))
    .catch((err) => {
      console.error(err); // This will print error on console in red color.
      renderError(`Something went wrong: ${err.message}`);
    })
    .finally(() => {
      // Since catch also returns the promise, this finally works.
      // This is called no matter i.e. if promise fails or works.
      countriesContainer.style.opacity = 1;
      // E.g. use case
      // We can hide the loading spinner here.
    });
};

btn.addEventListener("click", function () {
  getCountryData("portugal");
});

const renderError = function (message) {
  countriesContainer.insertAdjacentText("beforeend", message);
  // insertAdjacentText :-> Inserts the html with the text.
  // countriesContainer.style.opacity = 1;
  // We will add above line in finally() because it will be called
  // no matter what.
};

// Next lecture:
// What if we pass the wrong country name then
// we want to show our own message.
// We will do this in next lecture.
