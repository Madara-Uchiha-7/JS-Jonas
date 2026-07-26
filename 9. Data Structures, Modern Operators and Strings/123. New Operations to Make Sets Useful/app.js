const italianFoods = new Set([
  "pasta",
  "gnocchi",
  "tomatoes",
  "olive oil",
  "garlic",
  "basil",
]);

const mexicanFoods = new Set([
  "tortillas",
  "beans",
  "rice",
  "tomatoes",
  "avocado",
  "garlic",
]);

//- Intersection method. Returns a set. ES2025
//. Find which is present in both.
//.
const commonFoods = italianFoods.intersection(mexicanFoods);
console.log(commonFoods);
console.log([...commonFoods]); //. Set to array

//- Union method. Returns a set. ES2025
//. Gives us all the elements that are present in either of the sets.
//. that is, all the elements of both sets, but without any duplicates.
//.
const italianMaxicanFusion = italianFoods.union(mexicanFoods);
console.log(italianMaxicanFusion);
console.log([...italianMaxicanFusion]); //. Set to array
//. We can achieve same thing using below:
//.
console.log(new Set([...italianFoods, ...mexicanFoods]));

//- Difference method.
//. Difference method gives us a new set which will contain all the elements
//. that are present in the first set, but not in the second one.
//. I.e. this gives us all the elements that are unique in the first set.
//. So the order in which we specify the sets here.
//. I.e. set1.difference(set2) will give different result that set2.difference(set1)

const uniqueItalian = italianFoods.difference(mexicanFoods);
const uniqueMaxican = mexicanFoods.difference(italianFoods);
console.log(uniqueItalian);
console.log(uniqueMaxican);

//- Symmetric difference.
//. This one will give us all the elements that are present in either set, but not in both.
//. This is the opposite of the intersection method.
//. So, basically it will give us the parts which are in the left circle and right circle but are not in the intersection.
//. i.e. unique italian food + unique mexican food.
//. Order does not matter for the method.
//.
const uniqueItalianMexican = italianFoods.symmetricDifference(mexicanFoods);
console.log(uniqueItalianMexican);

//. There are 3 more methods.
//. Using one of these method you can check if one set is part of another set i.e. if
//. set A is subset of set B.
//. Another are is super set of, and is disjoint from.
//.

//- Disjoint
//. We can use to check whether one set is completely different from another set.
//.
console.log(italianFoods.isDisjointFrom(mexicanFoods));
