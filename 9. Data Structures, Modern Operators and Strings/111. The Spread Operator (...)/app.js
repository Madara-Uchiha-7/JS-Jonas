"use strict";

//! Spread Operator
//- We can unpack all the elements of the array elements at one.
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
};

//. Lets say we have the array arr1.
const arr1 = [7, 8, 9];
const arr2 = [1, 2, ...arr1]; //. This will copy all the elements of the arr1 in the end of the arr2
console.log(arr2);

const arr3 = [1, 2, arr1]; //. This will not copy the array. This will create the nested array. i.e. arr1 inside the arr3.
console.log(arr3);

//. This spread operator also unpack the elements inside the nested array.
//. This is helpful while passing the values in  functions.
const arr4 = [...arr2]; //. arr4 will be 1, 2, 7, 8, 9
console.log(arr4); //. will be [1, 2, 7, 8, 9]
console.log(...arr4); //. will be 1, 2, 7, 8, 9

//. More E.g.
const newMenu = [...restaurant.mainMenu, "Gnocci"];
console.log(newMenu);

//! Spread operator takes out all the elements from the array but does not create the new variable
//! unlike destructuring of an array.

//* Shallow copy
//- Changing the values in the newly created copy from spread operator will not change the values of
//- copied from variable values. This is known as shallow copy.
//.
const mainMenuCopy = [...restaurant.mainMenu];

//* Joining of 2 arrays
//.
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log(menu);

//! Spread operator works on all the iterators.
//- These are nothing but arrays, string, maps or sets but Not objects (But he is did use it for object below. No idea..about this.).

//. Examples:
const str = "Chinmay";
const letters = [...str, "Borkar"];
console.log(letters);

//* Taking input from Prompt and using spread operator while passing the argument.
//.
const ingredients = [
  prompt("Let's make Pasts. Ingredient 1 :"),
  prompt("Let's make Pasts. Ingredient 2 :"),
  prompt("Let's make Pasts. Ingredient 3 :"),
];

restaurant.orderPasta(...ingredients);

//* Spread operator on objects.
const newRestaurant = { foundedIn: 1996, ...restaurant, founder: "Chinmay" };
console.log(newRestaurant);
