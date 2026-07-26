const airline = "Tap Air Portugal";
const plane = "A320";

//- Get the starting character of the string.
//.
console.log(airline[0]);
//. We can directly do this on the stirngs also.
console.log("Test String index 0."[0]);

//- Get the length of the string.
//.
console.log(airline.length);

//- Get the index of the character. Index starts from 0.
//- This will give us the first occurence of the character.
//.
console.log(airline.indexOf("A"));

//- Get the last occurence of the character.
//.
console.log(airline.lastIndexOf("A"));

//- Search the entire word in the string.
//- It is case sensitive, and if not present then indexOf() will return -1.
//.
console.log(airline.indexOf("Portugal"));

//- These indexes are helpful to extract the part of a string using the slice method.
//* slice(begin[,end])
//. Begin index is inclusive.
//. End index is exclusive.
//. If you define the index in negative number for begin then it will get the end part of the string.
//. If you define the index in negative number for end then it will cuts off the last characters.
//.
console.log(airline.slice(4)); //. Get first 4
console.log(airline.slice(4, 7)); //. Get 4 to 6
console.log(airline.slice(-2)); //. O/p : al
console.log(airline.slice(1, -2)); //. O/p : ap Air Portug   : It did not take last 2 characters.

//. We know that strings are just primitives.
//. So why do they have methods?
//. Shouldn't methods only be available on objects?
//. Well that is actually true.
//. Whenever we call a method on a string, JavaScript will automatically behind the scenes
//. convert that string primitive to a string object with the same content.
//. And then it's on that object where the methods are called.
//. All right and this process is called boxing because it basically takes our string
//. and puts it into a box which is a object.
//. When the operation is done, the object is converted back to a regular string primitive.
//. And in fact all string methods return primitives, even if called on a string object.
//.
console.log(typeof new String("Chinmay").slice(1, 2)); //. O/p : string which shows method returned premitive.
console.log(typeof new String("Chinmay")); //. O/p: Object.
//. JS will make it into a string object like below:
console.log(new String("Chinmay"));
//. In console, extend above object and see and check some emthods to get the idea of all the methods
//. mentioned in the __proto__
