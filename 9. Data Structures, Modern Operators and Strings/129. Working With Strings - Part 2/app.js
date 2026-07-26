const airline = "Tap Air Portugal";
const plane = "A320";

//- Change the case of the string.
//.
//. Converts all the characters to lowercase.
console.log(airline.toLowerCase());
//. Converts all the characters to uppercase.
console.log(airline.toUpperCase());

//- trim(): only cut side space not inner space.
//- If you want to remove whitespace from start only or end only
//- then use "Some String".trimStart() or "Some String".trimEnd().
//.
const spacedString = "    hello  hi   ";
console.log(spacedString.trim());

//- replace(string to replace, string which will be added).
//- Replace specific substring.
//- Note: replace() only replaces the very first occurrence
//- of the string. Use replaceAll() if you want to replace all the
//- occurrences of the sub string in the string.
//- All the string methods are case sensitive.
//.
const replaceString = "Hello Chinmay Borkar";
console.log(replaceString.replace("Borkar", "Uchiha"));

//- Alternative to replaceAll is regular expression.
//- You need to use / instead of "" and write the string
//- inside /string/   instead of "string".
//- We added g in the end. It stands for global.
//-
//.
const replatedWordsString = "hi hi hi hi hi Chinmay";
console.log(replatedWordsString.replace(/hi/g, "Hii"));

//- If you want to check if string starts with some sub string
//- or if string ends with some sub string.
//.
const startsWithString = "Testing the start.";
const endsWithString = "Ending string.";
console.log(startsWithString.startsWith("Test"));
console.log(endsWithString.endsWith("string."));
//. For above, we can also use .includes().
console.log(startsWithString.includes("Tes"));
