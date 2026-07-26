//* Nullish Coalescing operator : ??
//.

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
restaurant.numGuests = 0;
const guests1 = restaurant.numGuests || 10;
console.log(guests1);
//. Issue to solve : Since numGuests key is present, it should print 0 but since 0 is false value
//. it will print 10.

const correctGuest = restaurant.numGuests ?? 10;
console.log(correctGuest);
//. It works almost the same way as the OR operator.
//. The nullish coalescing operator works with the idea or with the concept
//. of nullish values instead of falsy values.
//- Nullish values are null and undefined.
//- It does not include a zero or the empty string.
//- So basically, for the nullish coalescing operator, it is as if the zero and the empty string
//- were not falsy values and were instead truthy values as well.
//.
