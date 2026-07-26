// Part 2:
// Create aync function called loadAll that receives the array of
// image paths "imgArr".
const imagesClassEle = document.querySelector(".images");
const createImage = function (imgPath) {
  debugger;
  return new Promise((resolve, reject) => {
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

const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

const loadAll = async function (imgArr) {
  try {
    debugger;
    // inside map we are using arrow function.
    // This means it will return whatever we get in the:
    // await createImage(img)
    // Now since we know, that inside map we are using async function
    // and async function always returns the Promise.
    // So, instead of we getting the array of img element for
    // each of the image we passed, we will be getting
    // array of promises.
    const imgs = imgArr.map(async (img) => await createImage(img));
    console.log(imgs);
    // Output :
    // Array(2)
    // 0: Promise {<fulfilled>: img}
    // 1: Promise {<fulfilled>: img}
    // length: 2
    // [[Prototype]]: Array(0)
    const imageElements = await Promise.all(imgs);
    imageElements.forEach((img) => img.classList.add("parallel"));
    for (let i = 0; i < imageElements.length; i++) {
      await wait(5);
      imageElements[i].style.display = "none";
    }
  } catch (err) {
    console.error(err.message);
  }
};

loadAll(["./Images/Bird.jpg", "./Images/ButterFly.jpg"]);
