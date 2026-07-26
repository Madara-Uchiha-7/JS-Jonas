//- In maps data is stored in key value pairs.
//- In maps, keys can have any type.
//- In objects, keys are always a strings.
//- In map key can be of objects, or arrays, or other maps.

const rest = new Map();

//- Set method sets the value to the map and then returns that map, so you can add below line in cosole.log also.
//- Since set method returns the updated map, we can chain the set methods.
//.
rest.set("name", "chiv chiv restaurant");
rest.set(1, "Italy");
rest.set(2, "Germany");

rest
  .set("Catagories", ["Italian", "pizzeria", "Vegetarian", "Organic"])
  .set("Open", 11)
  .set("Close", 23)
  .set(true, "We are open.")
  .set(false, "We are closed.");

//- get method to get the value from the key.
//.
console.log(rest.get("name"));
console.log(rest.get(true));

//- has() to check if certain key is present or not.
//.
console.log(rest.has(1));
console.log(rest.has("Test key name"));

//- delete() to delete elements from the map.
//- This is done by passing the key.
//.
console.log(rest.set("Eu", "Eueu"));
rest.delete("Eu");
console.log(rest);

//- We can actually also delete properties from objects using something called the Delete Operator.
//- But, that's a really slow process. And usually, it's not encouraged to do that.
//.

//. Actually, objects do also have a method
//. which is called hasOwnProperty.

//- .size property to get the size of the map.
//.
console.log(rest.size);

//- clear() to remove all the elements from the map.
//.
rest.clear();
console.log(rest);

//- Using arrays as the map keys.
//.
rest.set([1, 2], "Test");

//. You can not do rest.get([1, 2]);
//. Because the array you passed in the set() and the array you are pssing in the set() are 2 different arrays.
//. They are not the same object in the heap
//. To make it work create the variable of the array and use that variable at both places.
const arr1 = [1, 2, 3];
rest.set(arr1, "Arr 1");
console.log(rest.get(arr1));

//. We can also use dom elements as keys.
rest.set(document.querySelector("h1"), "heading");

//. Go to console, expand the rest, and hover over h1 key, you will see on screen that it is pointing to the h1 element.
//.
console.log(rest);
