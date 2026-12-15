//.then() handles successful result
// const p = new Promise((resolve, reject) => {
//   resolve("User fetched successfully");
// });
// p.then((result) => {
//   console.log(result);
// });

//.catch() executes when promise is rejected

// const pr = new Promise((resolve, reject) => {
//   reject("Failed to fetch user");
// });
// pr.then((result) => {
//   console.log(result);
// }).catch((error) => {
//   console.log(error);
// });
//.finally() executes whether the promise is fulfilled or rejected
// const promise = new Promise((resolve, reject) => {
//   reject("Failed to fetch user");
// });
// promise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("Login proces completed");
//   });

//Promise Chaining
const pro = new Promise((resolve, reject) => {
  resolve(10);
});
pro.then((result) => {
  console.log(result);
  return result * 2;
})
.then((result) => {
  console.log(result);
  return result * 3;
})
.then((result) => {
  console.log(result);
})