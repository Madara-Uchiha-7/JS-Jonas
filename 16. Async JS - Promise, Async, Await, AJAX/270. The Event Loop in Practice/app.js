console.log("Test start.");
setTimeout(() => console.log("0 Sec timer"), 0);
setTimeout(() => console.log("5 Sec timer"), 5000);
// Promise.resolve() allows use to create the promise which runs instantly
// and goes into then.
// res parameter will have "Resolved Promise 1."
Promise.resolve("Resolved Promise 1.").then((res) => console.log(res));
Promise.resolve("Resolved Promise 2.").then((res) => {
  for (let i = 0; i < 1000000000; i++) {}
  console.log(res);
});
setTimeout(() => console.log("10 Sec timer"), 10000);
console.log("Test end.");

/*
Test start.
Test end.
Resolved Promise 1.
Resolved Promise 2.
0 Sec timer 
5 Sec timer  --> 
10 Sec timer --> 5 second and 10 sec timeout callbacks are runnning parallaly.
*/
