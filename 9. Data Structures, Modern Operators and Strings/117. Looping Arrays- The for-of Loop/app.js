//- The for-of loop.
//- ES6 feature.

//.
const restaurant = {
  restaurantName: "Classico Italiano",
  location: "Via Angelo Tavanti 23, Firenze, Itely",
  categories: ["Italian", "pizzeria", "Vegetarian", "Organic"],
  starterMenu: ["Focaccacia", "Bruschetta", "Garlic Bread", "Caprese Salad"],
  mainMenu: ["Pizza", "Pasta", "Risotto"],
};

const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];

for (const menuItem of menu) {
  console.log(menuItem);
}

//- We can use continue and break keyword with this for-of loop.
//- In next lectures new way of looping concept is there, in that we can not use
//- continue and break keyword.

//- Getting the current index of the item while iteratring using the for-of loop.
//- This will give the array like: [index, currentItem]
//- in each iteration.
//.

for (const menuItem of menu.entries()) {
  console.log(menuItem);
}

//.
console.log(menu.entries());
//. O.p: Array Iterator
//. To see the values do:
console.log([...menu.entries()]);
//. This will give the all values which above for-of was giving one by one.

//- We can actually de-structure the menuItem
//.
for (const [i, menuItem] of menu.entries()) {
  console.log(`${i + 1} : ${menuItem}`);
}
//. If we do not use destructuring of array here then we will have to write:
//. console.log(`${menuItem[0] + 1} : ${menuItem[1]}`);
