// From ES 2017 there is a better way to consume the Promises.
"use strict";

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

// Lets create the Async function:
// By adding the keyword async before the function, makes that function asycn function.
// i.e. the function that will keep running in the background.
// Once it completes its code which is inside it, it will return the promise.
// Inside of async function we can have one or more await statements.
// We need a promise after the await.

const whereAmI = async function (country) {
  debugger;
  const position = await getPosition();
  const { latitude: lat, longitude: lng } = position.coords;
  const positionFetchResponse = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
  );
  const positionFetchResponseJson = await positionFetchResponse.json();

  const countryName = positionFetchResponseJson.countryName;
  const res = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
  // await will stop the flow of the code inside this function until promise is fulfilled.
  // As you can see in below line. We dont need to write the callback here
  // like .then(callback).
  // We can simply store the result in the variable.
  // Then we can use that variable.
  // It is the syntactic suger over the .then() and .catch().
  // This whole code is const const res to console.log(res)
  // is nothing but:
  // fetch(`https://restcountries.com/v3.1/name/${country}`).then((res) =>
  //   console.log(res)
  // );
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
};
whereAmI();
console.log("This will run first, i.e. before the whereAmI");
// This is what is special about this async and await, is that this looks like our regular sync code
// but in reality this is the async code.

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
