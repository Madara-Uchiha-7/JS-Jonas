// Part 1:
/* 
Create the function which returns the Promise and takes the image path as parameter.
The Promise will create a new Images element.
Then using .src it will add image path to it. 
Since .src is async behavior, once the image loads it will add that image element to the .images class element.
If error comes due to wrong path then handle that also.
Then resolve the promise the custom create image element.
*/
// Part 2:
/*
Pause the execution using the wait method we created.
Hide the first image and then show second image.
*/
const imagesClassEle = document.querySelector(".images");
const createImage = function (imgPath) {
  debugger;
  return new Promise((resolve, reject) => {
    debugger;
    const customeImageElement = document.createElement("img");
    customeImageElement.src = imgPath; // The property .src is async.
    customeImageElement.addEventListener("load", () => {
      imagesClassEle.append(customeImageElement);
      resolve(customeImageElement);
    });
    customeImageElement.addEventListener("error", () => {
      reject(new Error("Image not found!"));
    });
  });
};

let customeImageElement;
createImage("./Images/Bird.jpg")
  .then((reslove) => {
    customeImageElement = reslove;
    console.log("1st Image loaded.");
    return wait(2); // Make sure to return.
  })
  .then(() => {
    customeImageElement.style.display = "none";
    return createImage("./Images/ButterFly.jpg");
  })
  .then((reslove) => {
    customeImageElement = reslove;
    console.log("2nd Image loaded.");
    return wait(2);
  })
  .then(() => (customeImageElement.style.display = "none"))
  .catch((err) => console.error(err));

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};
