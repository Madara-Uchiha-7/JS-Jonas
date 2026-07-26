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
  countriesContainer.style.opacity = 1;
};

const getCountryData = function (country) {
  // On all Promises we can call the then() method.
  // We pass the callback function that need to be executed, once promise is
  // fulfilled. .then() is called once promise completes its execution.
  debugger;
  fetch(`https://restcountries.com/v3.1/name/${country}`)
    .then(function (response) {
      // Response is the parameter which will have the result of promise.
      console.log(response);
      // You will see
      // response is the dictionary.
      // It has a key headers and status which we learned in 261. lecture.
      // We need a data from this response. To do so, there is a body in response.
      // We need call the JSON method to read the data from this Body.
      return response.json(); // This json() is available on all the objects.
      // This .json() is also the async function which means it will also returns the promise.
      // Lets handle that promise outside of this callback function using then().
    })
    .then(function (data) {
      console.log(data);
      renderCountry(data[0]);
    });
};

getCountryData("portugal");

// We can write the shorter version of getCountryData
// You will see this below is far shorter due to arrow functions.
// This is also easier to read.
const getCountryDataClone = function (country) {
  debugger;
  fetch(`https://restcountries.com/v3.1/name/${country}`)
    .then((response) => response.json())
    .then((data) => renderCountry(data[0]));
};
// In arrow function if you are not using {} then we can not use ; to the statement
// like renderCountry(data[0])
// If you right arrow function without {} then it will automatically return the
// value. i.e. promise in our case. For e.g response.json()
// promise will be returned automatically. If we add {}
// then we will have to write the return keyword.s

// then() always returns the promise even if we don not return anything
// from it or not.
// If we return any value then that value will become the fulfillment value
// of return promise.
// E.g.
const testFunction = function (country) {
  fetch(`https://restcountries.com/v3.1/name/${country}`)
    .then((response) => response.json())
    .then((data) => {
      renderCountry(data[0]);
      return 23;
    })
    .then((data) => console.log(data)); // You will see 23 on the console.
};
testFunction("usa");
