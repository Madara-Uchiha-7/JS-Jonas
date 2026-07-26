// Whatever code we have been writing so far was synchronous code.
// It means code execution happens line by line and as long as
// one line execution does not end, till then next line execution will not start.
// Example:
const p = document.querySelector(".p");
p.textContent = "My Name is Chinmay";
alert("Text set!");

// Till above line does not complete its execution,
// until we does not click on "ok" on the browser, the next line will not start its execution.
p.style.color = "red";

// What if we dont want that to happen and keep running the next code.
// Then we will have to use Asynchronous Javascript.

// This setTimeout function will run asynchrouns way, i.e. this is aysnchronous method.
// So, p.textContent = "My Name is Madara Uchiha"; will run before setTimeout() finishes its
// execution.
setTimeout(function () {
  p.style.color = "Brown";
}, 5000);

p.textContent = "My Name is Madara Uchiha";

// Asynchronous code is executed only after the background task finishes its running.

// One more example:
// Asynchronous image loading:
const img = document.querySelector(".dog");

// setTimeout(function () {
//   img.src = "Dog.jpg";
// }, 5000);

img.src = "Dog.jpg";
// This above line is asynchronous.
img.addEventListener("load", function () {
  img.classList.add("fadeIn");
});
// Once the image loads the above "load" listener will get trigger automatically.
// If you really want to seet that if "load"  listener triggers after img.src works or after image loads then
// you can uncomment the  31-33 line code and comment line 35 and check.

p.style.width = "300px";
// This above line will run before line 35 and before "load" listener becuase line 35 is asynchronous.

// If image is bigger than it will take time to load and will cause other code to hold,
// to avoid that .src is async.
// These above examples shows that JS Async code is non blocking.

// AJAX:
// Asynchronous Javascript and xml
// Allows you to communicate with remote web servers in async way. With AJAX calls we can request data
// from web servers dynamically.

// From browser where our JS code is, we set a HTTP request using AJAX,
// then we will get response. This all happens async way.
// Mostly servers which gives us the response, will have a web api. This web api will have our data.

// API:  Application Programming Interface.
// Piece of software that can be used by another piece of softwar, in order to allow
// applications to talk to each other.
// E.g. of APIs in web developement :-> DOM api, Geolocation api, own class api.
// own class api. :-> Our class methods which we make publically available.
// When we use AJAX then mostly we use Online Apis (he calls it online api).
// It means:-> App running on server, that receives requests for data and sends data back as response.

// Even though the x form AJAX stands for XML, mostly now JSON is used.
