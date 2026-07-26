//- Three new so-called logical assignment operators that were introduced in ES 2021.
//.
const rest1 = {
  name: "Capri",
  numGuests: 20,
};

const rest2 = {
  name: "La Piazza",
  owner: "Fransis",
  numTables: 0,
};

//. The first thing that we want to do now
//. is to set a default number of guests for all the restaurant objects
//. that do not have that property.
//. Lets first do this using the OR operator.
//.
rest1.numGuests = rest1.numGuests || 10;
rest2.numGuests = rest2.numGuests || 10;

console.log(rest1);
console.log(rest2);

//- Lets introduce the very first logical assignment operator,
//- which is the or assignment operator. Works same as ||
//. So with that operator, we will be able to write the same thing basically
//. in a more concise way.
//.
rest1.numGuests ||= 10; //. Same as : rest1.numGuests = rest1.numGuests || 10;
rest2.numGuests ||= 10; //. Same as : rest2.numGuests = rest2.numGuests || 10;
//. This will fail if the key is present and the value of the key is 0.
//. It will assign 10 even though the key present.
//. Use logical nullish assignment operator.

//- Logical nullish assignment operator. Works same as ??
//.
rest1.numTables ??= 10;
rest2.numTables ??= 10;

console.log(rest1);
console.log(rest2);

//- Logical and assignment operator.
//.
//. Let's say that we want to anonymize the names of the restaurant owners.
//. So when there currently is an owner, we want to basically replace this string
//. with the string anonymous.

//. rest2.owner = rest2.owner && "anonymous";
rest2.owner &&= "anonymous"; //. Same as above.
console.log(rest1);
console.log(rest2);
