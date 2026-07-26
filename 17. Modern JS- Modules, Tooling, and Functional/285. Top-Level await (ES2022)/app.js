/*
- we can now basically use the await keyword outside of an async function, which we call top-level await. Just remember that this only works in modules.
- If we were gonna try this in a normal script, like we have been using before this section, then top level await would still fail.
- But here in our HTML file, we can still see that we have our type set to module, So this is what is required in order to make top-level await actually work.
- So to show you top level await, let's simply do a simple fetch request. So the fetch function, remember, is what we do to do an HTTP or an AJAX request.
- And now let's use a new API that we haven't used before, which is a very simple one, simply with some fake data.
*/

console.log("In JS file.");

//. Below is a top level statement means, e.g. its not inside for, if ....etc.
const res = await fetch("https://jsonplaceholder.typicode.com/posts");
const data = await res.json();

console.log(data);

//! Eairlier versions we could use this await only in aysn function, but in latest JS updates we can use await as a top level.
//! Just remember that this only works in modules. i.e. type = "module" in html should be added in the script tag.

//. Lets see better e.g.:
const getLastPost = async function () {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  return { title: data.at(-1).title, text: data.at(-1).body };
};

//. To get the return data, in older versions we had to write (if we are on top level)
const lastPost = getLastPost();
lastPost.then((last) => console.log(last));
//. If you do, console.log(lastPost); then, it will not work, because async always return promise, and this will print promise<pending>

//. But with latest update, we can use top level statements:
const lastPostAgain = await getLastPost();
console.log(lastPostAgain);

/*
! If one module imports a module which has a top-level await, then the importing module will wait for the imported module to finish the blocking code.
! I.e. If exporting file has any top level awaits then importing file will automatically wait till exporting file completes its execution. 
*/
