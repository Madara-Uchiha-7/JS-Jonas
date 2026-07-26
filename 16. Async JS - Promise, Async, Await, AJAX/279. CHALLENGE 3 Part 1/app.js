// In the network tab:
// There is a option called fast 3g , slow 3g.
// Using those you can slow down the speed of the request
// and check the waterfall to see what which is getting send
// who started first etc.

// Part 1:
// Convert the main promise logic of challenge 2
// into async and await.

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
let customeImageElement;
const loadNPause = async function () {
  try {
    debugger;
    const birdImage = await createImage("./Images/Bird.jpg");

    // You can skip below sentence, because eairlier it was used
    // as of globle  varibale due to scope of .then() but now we dont
    // need it as everything is under one async funtion
    customeImageElement = birdImage;
    console.log("1st Image loaded.");

    await wait(2); // No resolve value, so no need to save in variable..
    birdImage.style.display = "none";

    const butterFlyImage = await createImage("./Images/ButterFly.jpg");
    // You can skip below sentence, because eairlier it was used
    // as of globle  varibale due to scope of .then() but now we dont
    // need it as everything is under one async funtion.
    customeImageElement = butterFlyImage;
    console.log("2nd Image loaded.");

    await wait(2);
    butterFlyImage.style.display = "none";
  } catch (err) {
    // You can write catch only i.e. without catch(err)
    // But if you want to grab the error which is coming then
    // you will have the write catch(parameterName)
    console.error(err.message);
  }
};
loadNPause();
