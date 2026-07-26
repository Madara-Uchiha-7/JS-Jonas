// This below api we are going to use.
// It does not take request back to back if it is very fast.
// It will throw the error. It will return 403.
// https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}
// We will provide the co-ordinate
// using those country will be decided.
// Using that country, render that country using past lecture codes.
"use strict";

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

const whereAmI = function (lat, lng) {
  debugger;
  fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
  )
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Problem with geocoding! ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      console.log(data);
      const countryName = data.countryName;
      const cityName = data.city;
      console.log(`You are in ${cityName}, ${countryName}.`);
      return fetch(`https://restcountries.com/v3.1/name/${countryName}`);
      // renderCountry(countryName);
    })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Country not found!! ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      let dataToSend;
      if (data.length > 1) {
        dataToSend = data[1];
      } else {
        dataToSend = data[0];
      }
      renderCountry(dataToSend);
    })
    .catch((err) => {
      console.error(err.message);
    });
};

whereAmI(20.5937, 78.9629);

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
