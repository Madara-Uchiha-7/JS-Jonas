// In 260 lecture, we talked about chaining the request in the end.
// We will check how to do that in this lecture.
// We will process the calls based on the border.
// For e.g. if Portugal shares the border with
// sapin then we will process the spain next instead of other requests.

"use strict"; // No idea what it is, yet complete older section lectures.

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

// By default class name parameter will be empty string.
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

const getCountryAndNeighbour = function (country) {
  // AJAX Call
  const request = new XMLHttpRequest();
  request.open("GET", `https://restcountries.com/v3.1/name/${country}`);
  request.send();

  request.addEventListener("load", function () {
    console.log(this.responseText);
    const data = JSON.parse(this.responseText);
    console.log(data);
    const [sameData1] = JSON.parse(this.responseText);

    // Render Country
    renderCountry(sameData1);

    // Get neighbour country
    // There is a possibility that some countries does not have the border
    // So, lets be safe and write:
    const neighbour = sameData1.borders?.[0];
    // Instead of const [neighbour] = data.borders; or const neighbour = data.borders[0];
    if (!neighbour) {
      return;
    }
    // AJAX Call
    const request2 = new XMLHttpRequest();
    // Diff url for neighbour because it contains the code of country not the name.
    request2.open("GET", `https://restcountries.com/v3.1/alpha/${neighbour}`);
    request2.send();
    request2.addEventListener("load", function () {
      console.log(this.responseText);
      const [data] = JSON.parse(this.responseText);
      console.log(data);
      // Render Country
      renderCountry(data, "neighbour");
      // Teacher created neighbour style in css for neighbour country.
    });
  });
};

getCountryAndNeighbour("portugal");

// In this code we are doing nested calls. Listener inside the listener.
// What if we want to do more request, neighbour and his neighbour and his...
// so on. It will look very bad and complecated due to these nested calls.
// So, callback inside callback inside callback...We have special name for this
// is called as the callback hell. Callback means callback function which we are
// passing as the argument. Here we are passing callback function in the listener.
// In that callback function we are again passing callback function to another
// listener and so on.
// For e.g. we have set time
setTimeout(() => {
  console.log("1 sec passed");
  setTimeout(() => {
    console.log("2 sec passed");
    setTimeout(() => {
      console.log("3 sec passed");
      setTimeout(() => {
        console.log("4 sec passed");
      }, 4000);
    }, 3000);
  }, 2000);
}, 1000);

// From ES6, there is a better wayaround for this.
// It is called promises. We will see them in next lecture.
