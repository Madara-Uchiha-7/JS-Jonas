//- Newer feature of objects and also of arrays.
//- Optional chaining: ES2020
//- ?.
//- With optional chaining, if a certain property does not exist, then undefined is returned immediately.
//- Property before ?. will be checked if it exists or not.
//- A property exists if it's not null and not undefined.
//.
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
};
//. Let's say that we wanted to get the opening hours of our restaurant for Monday.
//. So, line will come like this
//. console.log(restaurant.openingHours.mon.open);
//. Now, since mon is not present, it will return undefined and we are calling open on monday
//. but in reality it is now undefined.open which will not work and give the error.
//. But we can check if monday is null or not using ptional chaining i.e. ?.
//.
console.log(restaurant.openingHours?.mon?.open);

//. One more example: ?? and ?. together.
//.
const days = ["mon", "tue", "wed", "thu", "fir", "sat"];

for (const day of days) {
  const open = restaurant.openingHours[day]?.open ?? "Closed";
  console.log(`On ${day}, we open at ${open}.`);
}

//. Optional chaining also works on methods.
//. If exist then call:
//.
console.log(restaurant.order?.(0, 1) ?? "Method does not exist.");
//. We should always use together the nullish coalescing operator with optional chaining.

//. Optional chaining also works on arrays.
//.
const users = [{ name: "Chinmay" }, { email: "Hello@hello.com" }];
//. Lets get the name of the first element of the array.
//.
console.log(users[0]?.name ?? "User Array empty.");
