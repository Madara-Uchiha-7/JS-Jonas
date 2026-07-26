/*
. We have created a new file called shoppingCart.js
. It's also a convention to use camelCase names.
. shoppingCart.js will become the exporting module.
. The app.js will become the imporing module.
. While giving the location of the exporting module, ./ means the current directory.
*/

//. Below is the way to get the varibales which are are exporting from other file, as you can see we can add alis using "as"
import { addToCart, totalPrice as price, tq } from "./shoppingCart.js"; //. It is okay to skip the .js extension, for me it did not work.

//. If we want to export everything which exporting file is offering using export keyword, we can do:
import * as Shopping from "./shoppingCart.js";
//. With this you can access all export varibales using e.g. :-> Shopping.functionName();

//! Even if we add below console log above the import statement, the export module cosole log
//! will be printed first because import moudle runs after the export module.
//! All modules are executed in strict mode by default.
console.log("We are in the importing module now.!!");

//. Using the export module varibale.
//! Even though the exporting module function is printing the variable in it which are are not exporting, its still visible here
//! because the function which we are exporting is allowed for us to access.
//.
addToCart("bread", 5);

//.
console.log(price, tq);

/*
* Default exports:
- We use them when we want to export one thing per module.
- E.g.
- In exporting file lets say you want a function to be used by another importing file, then do:
.
. export default function (product, quantity) {
.    cart.push({ product, quantity });
.    cart.forEach((x) => console.log(x));
.    console.log(`${quantity} ${product} added to cart. `);
. }

- As you can see, instead of storing the function in variable, we directly placed it after the default.
- And here you see, that no name is involved at all.
- And so then when we import it we can basically give it any name that we want.
- E.g.
.
. import add from "./shoppingCart.js"
. add("bread", 5);
- Here, as you can see, "add" became a above function, you can give any name here.

* If we wanted, we could have default and named imports and exports all at the same time using ",":
.
. import add, { addToCart, totalPrice as price, tq } from "./shoppingCart.js"

! However in practice, we usually never mix Named and Default Exports in the same module.

! There is a cart variable in our exporting file. Assume that we also made it as a export. 
! Now assume that we are using the export function to add the values in that cart in our importing file. 
! And if you print that cart in our importing file, You will see all the data which we have added using the exporting function. 
! This cart data which you are seeing, Is live connection between exporting file and importing file. 
! That means the cart variable which we are using in the importing file is not a copy variable. 
! It is directly related to the exporting file.
! So what that means is that they point to the same place in the memory. 
! Keep this in mind, when you write your own programs because this can of course leads to bugs,
! if you don't know what you're doing, and if you don't know that this is how it actually works.
! 
*/
