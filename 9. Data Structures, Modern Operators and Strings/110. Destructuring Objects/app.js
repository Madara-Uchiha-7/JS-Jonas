"use strict";

//! Destructuring of Objects
//- It is ES6 feature.
//- We can unpack the values from Object into seperate variables.
//- I.e. we break complex data structure into smaller data structure.

const restaurant = {
  restaurantName: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  openingHours: {
    thu: { open: 12, close: 22 },
    fri: { open: 11, close: 23 },
    sat: { open: 0, close: 24 }, //. 0 means open for 24 hours.
  },
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
  orderDelivery: function ({
    starterIndex = 1,
    mainIndex = 0,
    time = "20:00",
    address,
  }) {
    console.log(
      `Order received. ${this.starterMenu[starterIndex]}, ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}.`
    );
  },
};

//* Destructuring of Objects
//- Since in the object order of elements does not matter,
//- we do not need to manually skip the elements like we did in array. We can simply write the keys names.
//.
const { restaurantName, openingHours, categories } = restaurant;
console.log(restaurantName, openingHours, categories);

//* Destructuring of Objects with defialt value.
//- But what if we wanted the variable names to be different than the property/key names.
//- Right side will be the variable name we want
//- Left side will be the property/key name of the object/dictionary that we want to fetch.
//- We can also set the default values like we did in arrays.
//- So, if key is not present then this will not give us undefined and it will give the default value.
//.
const {
  restaurantName: nameOfTheHotel,
  openingHours: openingTime,
  categories: tags,
  whichPlanetsExists = ["Earth", "Mars"], //. Default value will be used because property/key is not preset.
  whichPlanetsItDoesNotExist: onWhichPlanetsItDoesNotExist = ["Saturn"], //. Default value will be used because property/key is not preset.
} = restaurant;
console.log(
  nameOfTheHotel,
  openingTime,
  tags,
  whichPlanetsExists,
  onWhichPlanetsItDoesNotExist
);

//* Mutating variables. i.e. coping the values from object/dictionary to variabels
//.
let a = 100;
let b = 200;
const obj = { a: 23, b: 7, c: 14 };
({ a, b } = obj);
console.log(a, b);

//* Nested Destructuring
//.
const { fri } = openingHours; //. This will copy the fir key which itself is object/dictionary from the openingHours.
console.log(fri);

const {
  fri: { open: openAlias, close: closeAlias },
} = openingHours;
console.log(openAlias, closeAlias);

//* Destructuring Inside the dictionary's property's function parameter itself. Please check restaurant object's orderDelivery.
//- We are passing the one object as the argument in orderDelivery.
//- It is getting destructured in the paramter of orderDelivery.
//- If you check the destructuring in the parameter then you will see we are also using default values.
//.
restaurant.orderDelivery({
  time: "1:11",
  address: "Indeona",
  mainIndex: 2,
  starterIndex: 2,
});
