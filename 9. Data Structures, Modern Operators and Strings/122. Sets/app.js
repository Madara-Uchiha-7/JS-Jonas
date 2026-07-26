//- ES6 feature.
//- 2 more data structures are added, sets and maps.
//. Set is a collection of the unique values.
//.

//. We need to pass the iterable in Set();
//. Most common is array, so lets pass that.
//. Even though we are passing only string array, set can hold
//. mixed data types.
//. Since in below array there is a duplicate value, set will remove one of it.
const ordersSet = new Set(["Pasta", "Pizza", "Pizza", "Dabeli"]);
console.log(ordersSet);

//. Sets are also iterables like array, strings...
console.log(new Set("Chinmay"));
//. Order of elements in sets is not fixed.

//. Get the size:
console.log(ordersSet.size);

//. Check if element is present in the set.
console.log(ordersSet.has("Dabeli"));

//. Add the value in set.
//. If you add same value more than one then additional will not get added.
//.
ordersSet.add("Test subject.");

//. To delete the value in set.
ordersSet.delete("Testing");
//. This will not get deleted because it is not present.

//. We can not access the set values using the index.
//. But we can use loop for of.
//.
for (const setValue of ordersSet) {
  console.log(setValue);
}

//. Clear whole set.
ordersSet.clear();

//. Mainly set is used to remove the duplicate values in the array.
const arr = ["Pasta", "Pizza", "Pizza", "Dabeli"];
const uniqueSet = new Set(arr);
console.log(arr);
//. Now lets convert set to array.
//. Since both are iterables:
const arr2 = [...uniqueSet];
//. Or you can directly do
//. const uniqueArr =  [...new Set(arr)]

//. If we only wanted to know how many unique values are there
//. then we can do:
console.log(uniqueSet.size);

//. Same as above can be done for how many unique characters are there in string.

//. Use sets instead of arrays when high speed is very important.
//. Operations like searching for an item or deleting an item from a set can be
//. up to 10 times faster in sets than in arrays.

//. We can use ... while creating the set, like const varName = [...new Set(dict.values())]
