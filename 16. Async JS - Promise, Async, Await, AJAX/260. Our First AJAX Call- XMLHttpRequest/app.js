"use strict"; // No idea what it is, yet complete older section lectures.

const btn = document.querySelector(".btn-country");
const countriesContainer = document.querySelector(".countries");

// In JS there are many ways to do AJAX calls.
// Lets see the old school approch.
// We will also see async calls for this old school approch.
// Then we will see the new approch called promises.

const getCountryData = function (country) {
  const request = new XMLHttpRequest();
  // 1st argument:
  // Now we need te URL to which we will make the AJAX call.
  // Since, we need to get the data, the type of HTTP Request will be "GET"
  // 2nd argument:
  // url:
  // We are going to use below page to use the public api.
  // https://github.com/public-apis/public-apis
  // Do ctl + F and search rest count..
  // You will see CORS column as Yes.
  // Any api that you are going to use must have the CORS as yes or UnKnown.
  // CORS - Corss-Origin resource sharing.
  // Without CORS we can not access the third party api.
  // Click on it and you will get:
  // https://restcountries.com/
  // Here searh for API endpoints.
  // API Endpoint is just another name for the url that we need.
  // Goto name section and use that URL.
  request.open("GET", `https://restcountries.com/v3.1/name/${country}`);
  request.send();
  // This send will send the request to the above url.
  // This send() is async. That is it will not block the other code.
  // So, since it is running in the background, we can not do like
  // data = request.send();
  // So, we need to register the call back on the load
  request.addEventListener("load", function () {
    // this :-> request, so we can use request instead of this.
    // responseText :-> Property, This property is set once that data arrives.
    // So, if you try to print it outside this load listener, then it will not work.
    console.log(this.responseText);
    // This above data will be a JSON data.
    const data = JSON.parse(this.responseText);
    console.log(data);
    // This above data will be the array containing one object(dictionary/json)
    const [sameData1] = JSON.parse(this.responseText);
    // const [sameData1] is same as const sameData1 = JSON.parse(this.responseText)[0];
    debugger;
    let languages = "";
    let currencies = "";
    for (const [key, value] of Object.entries(sameData1.languages)) {
      languages = sameData1.languages[key];
      break;
    }
    for (const [key, value] of Object.entries(sameData1.currencies)) {
      currencies = sameData1.currencies[key].name;
      break;
    }
    const html = `<article class="country">
          <img src="${sameData1.flags.png}" alt="" class="country__img" />
          <div class="country__data">
            <h3 class="country__name">${sameData1.name.common}</h3>
            <h4 class="country__region">${sameData1.region}</h4>
            <p class="country__row">
            <span>👫</span>
            ${(+sameData1.population / 1000000).toFixed(1)}
            </p>
            <p class="country__row"><span>🗣️</span>${languages}</p>
            <p class="country__row"><span>💰</span>${currencies}</p>
          </div>
        </article>`;
    // The population on the site is given in very big number.
    // We need to convert that to like, e.g. 10.4 Million
    // For that we have added the formula above in sameDate1.population
    // + sign is used to convert it to the number as per him.
    // We are dividing by 1 Million because the popultaion mentioned on the site is
    // in millions.
    // toFixed(1) :-> Shows the number only with one decimal number.

    countriesContainer.insertAdjacentHTML("beforeend", html);
    countriesContainer.style.opacity = 1;
    // For above line:
    // The opacity is 0 in css.
    // Once data is filled we will make it 1 to make data visible.
  });
};

getCountryData("portugal");
getCountryData("usa");
getCountryData("Germany");

// The above 3 lines shows 3 parallel calls to AJAX.
// So, above calls might appear in different order if you refresh faster.
// If we need these request to happen in specific order then we need to chain these
// requests.
