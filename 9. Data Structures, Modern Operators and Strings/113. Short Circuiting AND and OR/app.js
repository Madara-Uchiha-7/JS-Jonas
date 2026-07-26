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
console.log("-----------OR || ---------------------");
//. Results of the OR operator doesn't always have to be a Boolean.
console.log(3 || "Chinmay"); //. O/P:- 3

//. || and && operators i.e. logical operators:
//. They can use any data type.
//. They can return any data type
//. They do something called short circuiting or as we also call it short circuit evaluation.

//. Above we used two values that are not Booleans, okay?
//. And it then returned a value that was not a Boolean.
//. And now about short circuiting, in the case of the OR operator,
//. short circuiting means that if the first value is a truthy value,
//. it will immediately return that first value.
//. So, we got 3 on top.
//. The 3 which is a truthy value in the OR operator, that's what we mean with short circuiting.
//.

console.log("" || "Chinmay"); //. Chinmay
console.log(true || 0); //. true
console.log(undefined || null); //. null
//. undefined is a falsy value, and so we then go to the second operand, so there is no short-circuiting,
//. and so that's then the one that's gonna be returned is null. So here we will get null,
//. and that happens even though null is also a falsy value.
//.

//. Let's actually now generalize this to more operators.
//. So we can get basically the general rule
//. of how this operator works, no matter with how many values.
//.
console.log(undefined || 0 || "" || "Hello" || 23 || null);
//. O/p: Hello because it is the first truthy value.
//. Because remember, in the OR operation,
//. the result is true if at least one operand is true.

//. Alternative to the ternary operator.
//. We know that key numGuests is not present in restaurant.
//. ternary way:
const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
//. || way:
const guests2 = restaurant.numGuests || 10;
console.log(guests1, guests2);
//. We will get 10 10. Because restaurant.numGuests is undefined which will be false so 10 will be used.
//. Note: Above both scenarios will not work if the key present and the number of guest is 0 as the key
//. value because it will become a false value and 10 will be printed again. So, this will fail the scenario
//. which checks if the key is present or not. Because if 10 comes, you will assume that key is not present which in reality
//. is present. There is a solution to this in next lecture.

console.log("-----------And && ---------------------");
//. In && operator, all the values should be true.
//. So what this means is that the AND operator short circuits, when the first value is falsy.
console.log(0 && "Chinmay"); //. 0
console.log(10 && "Chinmay"); //. Chinmay
console.log("" && "Chinmay"); //. ""
console.log(true && 0); //. 0
console.log(undefined && null); //. undefined, null is also false but this equation short circuited at undefined.

//. If all are true then last value is returned.

//. One more example.
//. Check if method exist and if yes then only call it.
//. We can do it using if or using &&
//. If condition approch:
if (restaurant.orderPizza) {
  restaurant.orderPizza("Mushrooms", "Spinach");
}
//. && way:
restaurant.orderPizza && restaurant.orderPizza("Mushrooms", "Spinach");
//. If restaurant.orderPizza exists then it will not return undefined
//. and so it will return the definition of the function which is not null means true so
//. it will go ahead and call restaurant.orderPizza("Mushrooms", "Spinach");
