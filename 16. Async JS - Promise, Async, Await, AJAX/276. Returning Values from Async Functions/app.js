// Async always returns the promise.
// So, at the end of the async function, if you want to return any value
// and if you lets say add belowat the end of the whereAmI:
// return "Hello, How are you?"
// and you tried to do:
// const test = whereAmI(); console.log(test);
// Then it will not print "Hello, How are you?"
// on the console. Instead you will se Promise{<pending>}
// Now, since it returns only promise, this means that "Hello, How are you?" string will be returned
// in a fulfilled Promise. So use .then() where you are calling the function.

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

    // Below return will not work if error comes inside the try block.
    // Note: If error comes, still whereAmI().then() will work. It will run the code inside the .then().
    // It will print undefined for console.log(result) because we are not returning anything due to error.
    // But if we add other code then that code will be executed.
    // So, it means it assumes that promise is fulfilled and runs the code.
    // If you do :
    // whereAmI().then(..).catch(..)
    // Still that catch will not work.
    // So, to avoid getting undefined in such case:
    // We re-throw the error we have got in the catch(){}
    // and also add .catch() for whereAmI() so, it will catch that error.
    return "You are at the end of Async!!!";
  } catch (err) {
    console.error(err.message);
    renderError(`Something went wrong: ${err.message}`);
    // reject promise returned from the async function.
    throw err; // Custom string in throw was not working, I have checked.
  }
};
whereAmI()
  .then((result) => console.log(result))
  .catch((err) => console.error(err.message))
  .finally(() => console.log("End of Program."));
console.log("This will run first, i.e. before the whereAmI");

// Lets convert whereAmI() in async await
(async function () {
  // If we get rethrown error then, it will go in the catch block automatically.
  const whereAmIResult = await whereAmI();
  try {
  } catch (err) {
    console.error(err.message);
  }
  // Here instead of finally, lets write the console statement directly.
  // Which also shows that, using try and catch will allow us to keep running the next code even if the error
  // comes inside the try block.
  console.log("End of Program.");
})();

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
