// To add a custom error we will use the throw keyword.
// This throw will terminate the current function.
// This throw will also make te promise reject.
// This will make the flow of code go to catch.
// Because code may get repeatative while writing the throw each time,
// we will create the custom helper function and we will add
// fetch and response.json() and throw in it.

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
};

const getJSON = function (url, errorMessage = "Something went wrong!") {
  // Make sure to return because
  // we need to use .then() on it.
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`${errorMessage} ${response.status}`);
    }
    // Make sure to return
    return response.json();
  });
};

const getCountryData = function (country) {
  debugger;
  getJSON(`https://restcountries.com/v3.1/name/${country}`, "Country Not Found")
    .then((data) => {
      renderCountry(data[0]);
      const neighbour = data[0].borders?.[0];
      if (!neighbour) {
        throw new Error("No Neighbouring exist.");
      }
      // Neighbour
      return getJSON(
        `https://restcountries.com/v3.1/alpha/${neighbour}`,
        "Neighbouring Country Not Found"
      );
      // return fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`);
    })
    // .then((response) => response.json())
    .then((data) => renderCountry(data[0], "neighbour"))
    .catch((err) => {
      console.error(err);
      renderError(`Something went wrong: ${err.message}`);
    })
    .finally(() => {
      countriesContainer.style.opacity = 1;
    });
};

btn.addEventListener("click", function () {
  getCountryData("usa");
});

const renderError = function (message) {
  countriesContainer.insertAdjacentText("beforeend", message);
};
