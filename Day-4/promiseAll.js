const p1 = new Promise((resolve) => {
  setTimeout(() => resolve("First"), 3000);
});
const p2 = new Promise((resolve) => {
  setTimeout(() => resolve("second"), 1000);
});
const p3 = new Promise((resolve) => {
  setTimeout(() => resolve("third"), 2000);
});
Promise.all([p1,p2,p3]).then((results)=>{
    console.log(results);
});
