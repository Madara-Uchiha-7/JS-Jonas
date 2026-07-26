const getJSON = function (url, errorMessage = "Something went wrong!") {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`${errorMessage} ${response.status}`);
    }
    return response.json();
  });
};

const get3Countries = async function (country1, country2, country3) {
  try {
    const [countryData1] = await getJSON(
      `https://restcountries.com/v3.1/name/${country1}`
    );

    const [countryData2] = await getJSON(
      `https://restcountries.com/v3.1/name/${country2}`
    );

    const [countryData3] = await getJSON(
      `https://restcountries.com/v3.1/name/${country3}`
    );
    console.log([
      countryData1.capital[0],
      countryData2.capital[0],
      countryData3.capital[0],
    ]);
    // all() is combinator function.
    // This all is combinator function because it allows us to combine all the promises together.
    // There are other combinator functions also, we will look at them in the next video.
    // This is the helper function on the Promise constructor.
    // Similar to Promise.resolve()
    // This .all() takes the array of promises and it will return a new promise.
    // It will run all the promises in the array.
    // Note: If one promise rejects then all will get rejected.
    // When you have a situation in which the promises are not dependent on each other
    // then these promises, if not risky, should be run in this .all()
    const data = await Promise.all([
      getJSON(`https://restcountries.com/v3.1/name/${country1}`),
      getJSON(`https://restcountries.com/v3.1/name/${country2}`),
      getJSON(`https://restcountries.com/v3.1/name/${country3}`),
    ]);
    console.log(data);
  } catch (err) {
    console.error(err);
  }
};
get3Countries("portugal", "canada", "germany");

// Go to network tab
// In waterfall colum you will see a green line which starts at the same time for the promises which are
// in the .all(). It shows they ran/running in parallel.
// If column is not present then right click on any colum and select waterfall.
