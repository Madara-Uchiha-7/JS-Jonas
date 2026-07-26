"use strict";

//! Destructuring of Arrays
//- It is ES6 feature.
//- We can unpack the values from array or an object into seperate variables.
//- I.e. we break complex data structure into smaller data structure.

const restaurant = {
  name: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
};

//* Destructuring of Array
//- Below x, y and z are variables, not an array.
//- x will have 1
//- y will have 2
//- z will have 3
//.
const arr = [1, 2, 3];
const [x, y, z] = arr;
console.log(x, y, z);

//* Destructuring of Array
//- It not necessary that numbers of variables should match the array size.
//- first will have "Italian"
//- seconde will have "pizzeria"
//- Remaining array values will be ignored.
//.
const [first, second] = restaurant.categories;
console.log(first, second);

//* Destructuring operator
//- If you want to copy the arrays 1st and 3rd value only in the variable
//- then use below code style. All you need to do is pass empty value and add a ,
//- This will skip the value in the array.
//.
let [firstCat, , thirdCat] = restaurant.categories;
console.log(firstCat, thirdCat);

//* Switching the values
//- We can switch the values in the varibales using array destructuring.
//.
[firstCat, thirdCat] = [thirdCat, firstCat];
console.log(firstCat, thirdCat);

//* Destructuring operator
//.
const [starter, main] = restaurant.order(2, 0);
console.log(starter, main);

//* Nested Destructuring
//.
const nested = [2, 4, [5, 6]];
const [i, , [j, k]] = nested;
console.log(i, j, k);

//* Destructuring defaut values
//- We can set the default values. This is helpful if we do not know the size of the array.
//- If you create more variables than the array size then remaining will get the value undefined if no default value is given.
//.
let [p, q, r] = [8, 9];
console.log(p, q, r); //. O/p :-> 8 9 undefined

[p, q, r = 1] = [8, 9];
console.log(p, q, r); //. O/p :-> 8 9 1
