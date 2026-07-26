"use strict";

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");
// Execution of the code will start on bottom where listener is written.

// getCurrentPosition is asynchronous, that is, it will run on background.
// This function takes 2 callbacks.
// 1st is for success.
// 2nd is for error.

const getPosition = function () {
  return new Promise(function (resolve, reject) {
    // navigator.geolocation.getCurrentPosition(
    //   (position) => {
    //     resolve(position);
    //   },
    //   (err) => reject(new Error(err))
    // );
    // In above we specify the callback manually like (position) => { resolve(position); }
    // But all we are doing is taking the position and passing it in the resolve which will be returned outside for
    // the .then().
    // But here in below line it happens automatically.
    // So, resolve is the callback function which will get called with Position. Same with reject.
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const whereAmI = function () {
  debugger;
  getPosition()
    .then((pos) => {
      debugger;
      const { latitude: lat, longitude: lng } = pos.coords;
      return fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
      );
    })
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

// Since we do not need to pass any arguments, We can directly pass the name of function
// which will get invoked once we click on the button.
btn.addEventListener("click", whereAmI);
// Since I am passing whereAmI like this, I think I am getting error not defined when I tried to write this line on top
// that is, above the function definition.
