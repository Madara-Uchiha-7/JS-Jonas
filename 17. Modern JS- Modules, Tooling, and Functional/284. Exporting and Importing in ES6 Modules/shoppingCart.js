console.log("We are in the Exporting Module.");

//- Below 2 varibales are scoped to this file only. Even if this file is getting imported in other
//- file, that file will not be able to use below 2 variables.
//.
const shippingCost = 10;
const cart = [];

//! Exports always needs to happen on top level. If you add e.g. a if condition and put "export const addToCart" code inside it, then this will not work.
//! If you do so then indeed you get an unexpected token export.
//- If we want other files to use this file variables, then we need to use the exports.
//- Exports are of 2 types.
//- Named Exports and Default Exports.
//- And named imports is actually the simplest way of exporting something from a module,
//- because all we have to do is to put export in front of anything, that we might want to export.
//.
export const addToCart = function (product, quantity) {
  cart.push({ product, quantity });
  cart.forEach((x) => console.log(x));
  console.log(`${quantity} ${product} added to cart. `);
};

//! What we have done above can be done below also for other top level code which allows us to do multiple exports.
//! This is called Named Exports.
//- We can do a short cut like :
//- So this is a little bit like exporting an object from this module:
const totalPrice = 237;
const totalQuantity = 10;
export { totalPrice, totalQuantity as tq }; //- If you add a Alias here, e.g. "tq" then in import file you need to use the alias name while exporting on top.
