// Lets see how error handling works with async and await.
// We will use try and catch.

"use strict";

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const renderError = function (message) {
  countriesContainer.insertAdjacentText("beforeend", message);
};

const whereAmI = async function (country) {
  debugger;
  try {
    const position = await getPosition();
    const { latitude: lat, longitude: lng } = position.coords;
    const positionFetchResponse = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
    );
    // If error comes from getPosition Promise, then it will get catch in the catch block, but we know
    // that same is not true for promise comming from fetch. This promise gets only rejected if user does not
    // have internet conenction. So, while using fetch(), we need to add, additional check which checks its
    // status using "ok" property.
    if (!positionFetchResponse.ok) {
      throw new Error("Problem getting location data.");
    }

    const positionFetchResponseJson = await positionFetchResponse.json();

    const countryName = positionFetchResponseJson.countryName;
    const res = await fetch(
      `https://restcountries.com/v3.1/name/${countryName}`
    );
    if (!res.ok) {
      throw new Error("No Country found.");
    }
    console.log(res);

    const data = await res.json();
    let dataToSend;
    if (data.length > 1) {
      dataToSend = data[1];
    } else {
      dataToSend = data[0];
    }
    console.log(dataToSend);
    renderCountry(dataToSend);
  } catch (err) {
    console.error(err.message);
    renderError(`Something went wrong: ${err.message}`);
  }
};
whereAmI();
console.log("This will run first, i.e. before the whereAmI");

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
