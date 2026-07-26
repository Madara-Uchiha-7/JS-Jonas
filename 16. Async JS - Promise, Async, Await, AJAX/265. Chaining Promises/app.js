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
  debugger;
  fetch(`https://restcountries.com/v3.1/name/${country}`)
    .then((response) => response.json())
    .then((data) => {
      renderCountry(data[0]);
      const neighbour = data[0].borders?.[0];
      if (!neighbour) {
        return;
      }
      // Neighbour
      return fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`);
      // Do not add .then() directly to above fetch(), because it will again
      // create callback hell. Simply return the promise which
      // fecth() will give us and call .then() on
      // current .then().
    })
    .then((response) => response.json())
    .then((data) => renderCountry(data[0], "neighbour"));
};

getCountryData("portugal");

// If arrow functions is making harder to understad
// then add {} to them and add comments.
