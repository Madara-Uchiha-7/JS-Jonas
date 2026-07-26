const airline = "Tap Air Portugal";
const plane = "A320";

//- split() : split the string into multiple parts.
//- based on the divider string. It will return the array.
//.
console.log("a+vary+nice+day".split("+"));
const [firstName, lastName] = "Chinmay Uhicha".split(" ");

//- join(): It will convert the array to string.
//.
const name = ["Mr.", firstName, lastName].join(" ");
console.log(name);

//- 1. padStart(No. of total string charcter string will be, "One character"):
//- 2. padStart(No. of total string charcter string will be, "characters"):
//- In both 1st argument will be the total length of the string.
//- which includes the left string and right string from
//- left string.padStart(right string).
//- This method add the letters at the begining of the string.
//- Similarly there is padEnd().
//.
const message = "Uchiha";
const myFirstName = "Chinmay";
//. Adding +1 below like:
//. myFirstName.length + message.length + 1
//. will make a string like:
//. ChinmayCUchiha
//. I.e. it basically start adding the string again from the start till the total
//. length is matched.
console.log(message.padStart(myFirstName.length + message.length, myFirstName));

//. Note:
//. We can convert the Number to string like:
//.
const numToStr1 = String(10);
console.log(typeof numToStr1);
//. But there is another way:
//. When one of the operands of the plus sign is a string it will convert all the operands to a string.
//.
const numToStr2 = 10 + "";
console.log(typeof numToStr2);

//- repeat():
//. Repeat the same string multiple times.
//.
const repeatString = "Good weather...flight is ready to go!!!!";
console.log(repeatString.repeat(30));
