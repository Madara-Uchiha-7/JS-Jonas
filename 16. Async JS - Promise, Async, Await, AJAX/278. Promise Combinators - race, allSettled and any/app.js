// Promise.rece
// This takes the array of promises and returns the promise.
// The returned promise is settled as soon as one of the input promise is settled.
// Settled means value is available, it does not matter if promise is rejected or fulfilled.
// So, Promise which is rejected can also win the race.
const getJSON = function (url, errorMessage = "Something went wrong!") {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`${errorMessage} ${response.status}`);
    }
    return response.json();
  });
};
debugger;
(async function () {
  const raceResponse = await Promise.race([
    getJSON(`https://restcountries.com/v3.1/name/italy`),
    getJSON(`https://restcountries.com/v3.1/name/usa`),
    getJSON(`https://restcountries.com/v3.1/name/portugal`),
  ]);
  console.log(raceResponse[0]);
})();

// Lets write the code which rejects the promise if it does not
// work under or does not fetch results in given seconds.
const timeout = function (sec) {
  // Since we are going to reject the Promise,
  // we need the parameter reject. So, lets use
  // throw away variable i.e. _ in the place of resolve.
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error("Request Took Too Long!!"));
    }, sec * 1000);
  });
};
// So, if timeout() happens first i.e. before getJson()
// then timeout() will get rejected and it will be returned from the
// race and getJson() will not be executed since it took time to run.
Promise.race([
  getJSON(`https://restcountries.com/v3.1/name/portugal`),
  timeout(0.0001), // In real life you will be using like 5 sec or more.
])
  .then((res) => console.log(res[0]))
  .catch((err) => console.error(err.message));

// Promise.allSettled
// This is from ES2020.
// It will take the array of Promises and it will return all the settled
// promises. No matter if promise is rejected or not.
// Promise.all stops its execution if any one promise is rejected.
// This does not.
Promise.allSettled([
  // This is the dummy promise that will get resolved/rejected instantly.
  // So, we dont have to wait for anything to get finished.
  Promise.resolve("success"),
  Promise.resolve("success"),
  Promise.reject("no success"),
  Promise.resolve("success"),
]).then((res) => console.log(res));

// Lets use same for .all()
Promise.all([
  Promise.resolve("success"),
  Promise.resolve("success"),
  Promise.reject("no success"), // Only this will be returned.
  Promise.resolve("success"),
]).then((res) => console.log(res));

// Promise.any()
// This is released in ES2021
// This returns the 1st fulfilled promise.
Promise.any([
  Promise.resolve("success 1"),
  Promise.resolve("success 2"),
  Promise.reject("no success"),
  Promise.resolve("success 3"),
]).then((res) => console.log(res));
