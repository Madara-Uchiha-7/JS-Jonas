//. Besides native ES Modules, and the module pattern,
//. there are also other module systems, that have been used by JS in past.
//. But again, they were not native JavaScript.
//. so they relied on some external implementations.
//. 2 E.g. are AMD Modules and CommonJS Modules.
//. CommonJS modules are worth taking a look at.
//. They are important because they have been used in Node.js for almost all of its existance.
//. For latest, Node.js has implemented the ES6 moduels.
//. Node.js is a way of running JS on the web server, outside of a browser.
//. Big consequence is that almost all the modules, in the npm repository,
//. that we talked about in the beginning of this section, remember? So all these modules
//. that we can use in our own code, still use the CommonJS module system.
//. Reason for that is npm was originally only intended for node. Which as they said, uses commonJS.
//. Only later npm became the standard repository, for the whole JavaScript world.
//. And so now we are basically stuck, with CommonJS

//. Just like ES6, one fileis one module in CommonJS
//. Here, we export something from a module using "export.nameOfExport"

export.addToCart = function(product, quantity) {
  //. Code
}

//. This will not work in th browser but it will work in Node.js

//. Now to import something, it will be pretty similart to ES modules,
const {addToCart} = require("./shoppingCart.js");
//. Similarly this import way will work in Node.js not in browser.