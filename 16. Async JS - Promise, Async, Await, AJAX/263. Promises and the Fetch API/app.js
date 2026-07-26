// Lets use modern way to call the AJAX
// This is done by fetch api

// To make a simple get request we can write below code.
const request = fetch("https://restcountries.com/v3.1/name/portugal");
// For more complex AJAX calls, the fetch() can take object of options as well.

// You will get Promise{<Pending>} in the variable request.
// I.e. that fetch() returns the promise.
// If you extend it in console, then you will see the
// PrmoiseStatus "fulfilled"
console.log(request);

// Promise : The object that is used as the placeholder for the future
// result of an asynchronous operation.
// Future result is nothing but the response which will or which comes
// from the AJAX call after some time.

// Lets see the example
// Promise :
// Lets say we may win money in the future lottery.
// We dont know when. But we can act on it once we get the money or
// we can act in a different way if we do not get the money. To act,
// we use a variable which stores the Promise. That Promise variable
// will be used accordingly once the result comes.
// So, till we win the lottery or not win the lottery,
// we can keep working on our other tasks.

// Advantages of promises:
// We no longer need to rely on load listener  i.e. event and
// callback functions to handle async results.
// As we saw how complex it can get in the last lecture.
// This way we can escape our callback hell.

// Prmoises have ths states:
// Pending :
// Before any result comes from the server, the Promise will be in pending state.
// This means the Async task is doing its work in the background.
// Settled :
// When the async task is finished, the Promise will go into settled state.
// Types of Settled Prmoise:
// Fulfilled:
// This means we got the value from server that we wanted.
// Rejected:
// This means we did not get the value from the server and error has came.

// So,
// Fetch functions builds the promise and returns us.
// Then once the Promise becomes Fulfilled or Rejected then we can
// Consume that promise. That is we can decide what to do, once the result comes.

// We will be doing both, building the promise and consuming the promise.
