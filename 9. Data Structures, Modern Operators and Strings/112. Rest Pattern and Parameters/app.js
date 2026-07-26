"use strict";

//! Rest Pattern
//- This is the opposite of spread operator. It combines the elements and makes the array.
//- Spread is used at the right side of the = operator. Rest is used at the left side of the =
//- This is the ES6 feature.

const restaurant = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
  orderPasta: function (ing1, ing2, ing3) {
    console.log(`Here is you Pasta with ${ing1}, ${ing2}, ${ing3}`);
  },
  openingHours: {
    thu: { open: 12, close: 22 },
    fri: { open: 11, close: 23 },
    sat: { open: 0, close: 24 }, //. 0 means open for 24 hours.
  },
  orderPizza: function (mainIngredient, ...otherIngredent) {
    console.log(mainIngredient);
    console.log(otherIngredent);
  },
};

//. Example
//. remaining will become [3, 4, 5] i.e. a new array.
//. while a and b will be have 1 and 2 and a, b will not be a array.
const [a, b, ...remaining] = [1, 2, 3, 4, 5];
console.log(a, b, remaining);

//. Using both Spread and Rest
//! Note:
//- REST operator will come in the end, it can not come in between or
//- it is not allowed to add anything after it.
//- So, you can not add anything after otherFood.
//- This also means there can be only one REST while destructuring the assignment.
//.
const [pizza, , risotto, ...otherFood] = [
  ...restaurant.mainMenu,
  ...restaurant.starterMenu,
];

console.log(pizza, risotto, otherFood);

//* Lets do same in objects.
//- Difference is, remaining elements will be collected in the object instead of array.
//.
//. Take only saturday and keep weekdays on other variable.
//. We only need to add the key name of the left side. It will automatically
//. create the variable name of it and take the kay value of that variable name from the
//. dictionary mentioned on the right side.
//. weekdays will become a dicitonary inside which 2 keys with their respective dictionary will come.
//.
const { sat, ...weekdays } = restaurant.openingHours;
console.log(sat, weekdays);
//. {open: 0, close: 24}  {thu: {…}, fri: {…}}

//* Passing multiple arguments in Functions.
//- Advantage is, we can pass any number of arguments to the function.
//- Since REST pattern is defined in the function parameter,
//- it is also called as the rest parameter.
//- The rest parameter will take the input and will pack it in the array. So, in below example
//- numbers will have the array if [2, 3] and [3, 4, 5]
//.
const add = function (...numbers) {
  console.log(numbers);
};
add(2, 3);
add(3, 4, 5);

//. So, using spread operator we expand and
//. using rest we compress.

//. Now what if we want to pass the array to above add function
//. instead of passing the arguments in comma seperated.
//. Simple, we use the spread operator.
//.
const arr1 = [1, 2, 3, 4, 5, 6];
add(...arr1);

//. This way, now, our function accept both, array and comma sperated values.

//. Using rest in our restaurant example.
//. We will add method in the object, the method name will be orderPizza.
//. Mushrooms will be saved in 1st parameter and others will become array.
//- If we do not pass the "Onion", "Olives", "Spinach"
//- the 2nd REST parameter will become the empty array.
//.
restaurant.orderPizza("Mushrooms", "Onion", "Olives", "Spinach");
