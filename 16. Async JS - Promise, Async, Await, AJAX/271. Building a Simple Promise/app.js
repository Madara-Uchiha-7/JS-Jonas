// The function which we pass to the Promise() is called the executor.
// As soon as the promise constructor runs, it will automatically execute this
// executor function that we pass in.
// As it executes this function here, it will do so by passing in
// 2 other parameterts. Those are resolve and reject functions.
// This below promise is exactly like the fecth() that creates the promise.
// This executor function that we specify here will contain the async
// behaviour.
// Calling the resolve() will mark this Promise as the fulfilled promise.
// So if resolve() gets called then we call this promise a resolve promise.
// We pass the fulfilled value to this resolve() which will be consumed by
// the .then() method.
// In reject() we pass the error message that goes to the catch handler.
// So Promise constructor takes
// once callback function as argument
// which takes 2 callback functions as arguments.
const lottery = new Promise(function (resolve, reject) {
  if (Math.random() >= 0.5) {
    resolve("You wonnn.!!!!!!!");
  } else {
    reject("You lost your some money!!!!!! :(");
  }
});

// In the promise we created "lottery", if the condition "if" gets satisfied then
// it will return the resolve which will be caught automatically by .then().
// Similarly, reject will be catched by the catch which we have written in the else block.
lottery.then((res) => console.log(res)).catch((err) => console.error(err));

// The above example is not asynchronous yet. Means it runs instantly like normal code and returns the result
// depending on the condition "Math.random() >= 0.5". Code is Async when our code is taking a bit time and till then JS is running other code
// and once that is done it will handle our Promise. To make this happen we need our lottery code to take some time to run.
const lottery_again = new Promise(function (resolve, reject) {
  console.log("Lottery draw is happening!!!!!!");
  setTimeout(() => {
    if (Math.random() >= 0.5) {
      resolve("You wonnn.!!!!!!!");
    } else {
      // Lets add a new Error in reject instead of simple string.
      reject(new Error("You lost your some money!!!!!! :("));
    }
  }, 5000);
});
lottery_again
  .then((res) => console.log(res))
  .catch((err) => console.error(err));

// In real life we mostly consume the promises. Whenever we create a promise, it is mostly to wrap the
// the old callback based functions (like the callback in setTimeout) into promises.
// Promisifying :->
// This means the callback based asynchronous behavior, to Promise based.
// Lets see that in action by Promisifying the setTimeout function and create a wait function.
// This is what mostly do, that instead of directly writing the const wait = new Promise(..) like we did above,
// We create the function and return the promise from it like the fetch()
const wait = function (seconds) {
  // function (resolve) is an executer function. We do not need reject this time, so we will take resolve only.
  // We do not need reject becase it is impossible to timer to fail.
  return new Promise(function (resolve) {
    // After some time we will be calling a reslove function in the setTimeout() like we did above.
    // So lets directly write the resolve there as the callback. As you can see below, it is not mandatory to write
    // something in resolve like we did above.
    setTimeout(resolve, seconds * 1000);
  });
};
// Since we are not going to get any return value because we are directly returning the resolve,
// we do not need to add any parameter in the arrow function of .then()
wait(1)
  .then(() => {
    console.log("I waited for 1 second.");
    return wait(2);
  })
  .then(() => {
    console.log("I waited for 2 seconds.");
    return wait(2);
  })
  .then(() => {
    console.log("I waited for 3 seconds.");
    return wait(4);
  })
  .then(() => {
    console.log("I waited for 4 seconds.");
  });
//
//
// As we saw in one of the past lecture:
// There is a easy way to create a fulfilled or rejected promise easily.
Promise.resolve("You wonnn.!!!!!!!").then((x) => console.log(x));
Promise.reject(
  new Error("You lost your some money in .reject()!!!!!! :(")
).catch((x) => console.error(x));
// This .resolve() is the static method on the promise constructor.
//
// -------------------------------------------------------------------------------------------------------------------------
// How to create the promise like fetch() which waits for the result from the server:
// From internet ans:
/*function sendRequestToServer(url, method, data) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.setRequestHeader("Content-Type", "application/json"); // Example header

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(JSON.parse(xhr.responseText)); // Resolve with parsed response
      } else {
        reject(new Error(`Server error: ${xhr.status} ${xhr.statusText}`));
      }
    };

    xhr.onerror = function () {
      reject(new Error("Network error"));
    };

    xhr.send(JSON.stringify(data)); // Send data if applicable
  });
}

// Example usage:
sendRequestToServer("https://api.example.com/submit", "POST", {
  name: "John Doe",
})
  .then((response) => {
    console.log("Server responded:", response);
  })
  .catch((error) => {
    console.error("Request failed:", error);
  });
*/
