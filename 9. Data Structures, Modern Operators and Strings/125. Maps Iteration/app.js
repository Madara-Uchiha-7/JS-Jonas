//- There is another way to populate the Map without using the set method.
//.
const question = new Map([
  ["Question", "What is the best programming language in the word"], //. First key value pair.
  [1, "C"],
  [2, "Java"],
  [3, "C#"],
  [4, "Javascript"],
  ["Correct", 3],
  [true, "Correct"],
  [false, "Wrong!!!!"],
]);

console.log(question);

//. The above nested array which we used in Map constructor, is the same
//. thing or in the same way,  Object.entries() returns the values.
//. This means there is an easy way to convert from objects to maps.
//.
const openingHours = {
  thu: { open: 12, close: 22 },
  fri: { open: 11, close: 23 },
  sat: { open: 0, close: 24 }, //. 0 means open for 24 hours.
};

const hoursToMap = new Map(Object.entries(openingHours));
console.log(hoursToMap);

//. Since maps are also iterables, we can loop over them.
//. Since object is not an iterable, we used Object.entries() in for of loop.
//.
console.log(question.get("Question"));
for (const [key, value] of question) {
  if (typeof key == "number") {
    console.log(`Answer ${key}: ${value}`);
  }
}
const ans = Number(prompt("Your ans: "));

console.log(question.get(question.get("Correct") === ans));

//. Sometimes we need to convert map to array.
//. We can do that as below:
//.
console.log([...question]);

//. There are 3 methods on the object, which are also same on Map.
//. These methods are entries(), keys(), values()
//. These will return the map iterator. You can use ... on them to get the values in array format.
//.
console.log("Map entries method:", [...question.entries()]);
console.log("Map keys method:", [...question.keys()]);
console.log("Map values method:", [...question.values()]);

//. There are other data structures in the JS, called WeakMap and WeakSet.

//. Map offer better performance in fact that objects, they're also easy to iterate.
//. Now, if you need functions as values then you should absolutely use an object for that.
//. So in objects, these functions are then called methods and you can use the this keyword to access properties
//. of the same object, which is impossible in maps.
//. Also, when working with JSON data, you will probably be using objects for that as well
//. unless you then want to convert the objects to maps, but that's usually not something that we do.
