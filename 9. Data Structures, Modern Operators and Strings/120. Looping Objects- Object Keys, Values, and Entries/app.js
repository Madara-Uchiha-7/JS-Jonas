const openingHours = {
  thu: { open: 12, close: 22 },
  fri: { open: 11, close: 23 },
  sat: { open: 0, close: 24 }, //. 0 means open for 24 hours.
};
//- We can loop over the property names.
//.
const propertyOfOpeningHours = Object.keys(openingHours);
console.log(propertyOfOpeningHours); //. We will get the array of keys.

console.log(`We are open on ${propertyOfOpeningHours.length} days`);

for (const day of Object.keys(openingHours)) {
  console.log(day);
}

//- We can loop over the values.
//.
const valuesOfOpeningHours = Object.values(openingHours);
console.log(valuesOfOpeningHours); //. We will get the array of keys.

for (const value of Object.values(openingHours)) {
  console.log(value);
}

//- We can loop over both of them.
//.
//. We will get the array where each item in array will be
//. an array again with index 0 holding the property and index 1 holding the value.
//.
const entries = Object.entries(openingHours);

//. Lets use destructuring in for of
//. Since we know value is an object, we will destructure it also.
//. If you have value which is not an object then you will do : [key, value]
//.
for (const [key, { open, close }] of Object.entries(openingHours)) {
  console.log(`On ${key} we open at ${open} and close at ${close}`);
}

//. If there is a object inside the object which you want to iterate then
//. you can add it in Object.entries(obj1.obj2)
