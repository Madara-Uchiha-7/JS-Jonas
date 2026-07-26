//. Module pattern is the older pattern which JS devs used.
//. Just like in regular modules that we just learned about, the main goal of the module pattern
//. is to encapsulate functionality, to have private data, and to expose a public API.
//. And the best way of achieving all that is by simply using a function,
//. because functions give us private data by default and allow us to return values,
//. which can become our public API.
//. Usually we write an IIFE functions, i.e. immediately invoked function expression.
//. And the reason for that is because this way we don't have to call it separately
//. and we can also ensure that it's only called once, right?
//. So we wrap our function in () and create an IIFE by adding the () in the end.
//. So it's very important that this function is only created once because the goal of this function
//. is not to reuse code by running it multiple times, the only purpose of this function
//. is to create a new scope and return data just once.
//. All the data inside the below function is private because it is inside the function scope.
//. Now, we return only what we want to make public here.

const shoppingCart2 = (function () {
  const cart = [];
  const shoppingCost = 10;
  const totalPrice = 237;
  const totalQuantity = 23;

  const addToCart = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(`${quantity} ${product} added to cart.`);
  };

  const orderStock = function (product, quantity) {
    console.log(`${quantity} ${product} ordered from supplier.`);
  };

  return {
    addToCart,
    cart,
    totalPrice,
    totalQuantity,
  };
})();

shoppingCart2.addToCart("apple", 4);
shoppingCart2.addToCart("oranges", 4);
console.log(shoppingCart2);
//. Now if you run the index.html file in the live server,
//. go to console, and type shoppingCart2. (Note: Our type of js is module in html)
//. You will not get nothing.
//. But consoe.log(shoppingCart2); will still work.
//. But of course, on the other hand,
//. the properties that we basically wanted to make private, they are not accessible.
//. So, console.log(shoppingCart2.shoppingCost) will not work.

//. IIFE function has already returned long ago
//. i.e. this function was only executed once in the beginning,, still we were
//. able to manipulate it using  :-> shoppingCart2.addToCart("oranges", 4);
//.
//. And the answer to how all of this works like this is one more time, closures.
//. So closures, remember, allow a function to have access to all the variables that were present
//. at its birthplace, basically.
//. So the addToCart function was created in return statement dictionary, right? (No idea, confused a bit)
//. And so therefore this function never loses connection to its birthplace, which was
//. shoppingCart2 function here.
//. So, when we called addToCart() from outside of the shoppingCart2
//. it was able to access the cart varibale, not because it is present in the return statement,
//. but because cart varibale is present at the birthplace of the addToCart variable.

//. Now, the problem is that if we wanted one module per file, like we have with ES6 modules,
//. then we would have to create different scripts and link all of them in the HTML file.
//. And that then creates a couple of problems, like we have to be careful with the order
//. in which we declare them in HTML, and we would have all of the variables living in the global scope,
//. and finally, we also couldn't bundle them together, using a module bundler.
//. And so as you learned at the beginning of this section, using a module bundler is very important
//. in modern JavaScript. So the module pattern that we just learned about
//. does indeed work quite good, but it has some limitations. Thats why
//. why native modules were added to the language in ES6.
