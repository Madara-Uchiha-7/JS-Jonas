//. restaurant object is an object literal,
//. so you can see that because we basically wrote
//. this object literally in our code using {}
//. Now ES6 introduced three ways, which make it easier
//. to write object literals like this.
//.
const restaurant = {
  restaurantName: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  order: function (starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
};

//- 1. Lets say that we have an object that is outside of restaurant object.
//.
const openingHours = {
  thu: { open: 12, close: 22 },
  fri: { open: 11, close: 23 },
  sat: { open: 0, close: 24 }, //. 0 means open for 24 hours.
};
//. Before ES6 if we will have to add this openingHours in another object literal then
//. we would do like below: i.e. keyName : pre existing outside object name,
//.
const restaurant_1 = {
  restaurantName: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  openingHours: openingHours,
};
console.log(restaurant_1);
//. As you can see above, the key/ property name is same as the object name.
//. So with enhanced object literals you can skip it like below:
//.
const restaurant_2 = {
  restaurantName: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  openingHours,
};
console.log(restaurant_2);
//. This above way will create the property name which will be same as that
//. outside object name.

//- The second enhancement to object literals is about writing methods.
//. So in ES6 we no longer have to create a property,
//. and then set it to a function expression, like we have always been doing.
//. So essentially, we used to create a property just like we do all
//. the other properties and then we set that to a function expression.
//. Like we did in order property.
//. We can do this in a newer way. We get rid of the : and function keyword, like below.
//. Check order property.
//.
const restaurant_3 = {
  restaurantName: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
};
console.log(restaurant_3);
//. It will the propertyName same as the function name.

//- Third enhancement is that we can now actually compute property names instead
//- of having to write them out manually and literally. And compute just means like calculate.
//.
//. Lets say we have the array with all the weekdays.
//.
const weekdays = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

const openingHours_1 = {
  [weekdays[4]]: { open: 12, close: 22 },
  [weekdays[5]]: { open: 11, close: 23 },
  [weekdays[6]]: { open: 0, close: 24 }, //. 0 means open for 24 hours.,
  //. We can also do like:
  [`Day ${4 + 2}`]: { open: 0, close: 24 }, //. Will create the key/ Property : Day 6
};
console.log(openingHours_1);
