// const egapi = "https://api.github.com/users/akshaymarch7";
// const user = fetch(egapi);
// console.log(user);
// user.then(function(data){
//     console.log(user);
// })
// const promise=new Promise((resolve,reject)=>{
//     // console.log("A");
//     resolve("success");
//     reject("failed");
// });
// promise.then((result)=>{
//     console.log(result);
// });

// const promise=new Promise((resolve,reject)=>{
//     console.log("Start");
     
//      resolve("success");
     
//      console.log("End");
//      reject("Error occured");
// });
// promise
// .then((result)=>{
//     console.log(result);
// })
// .catch((error)=>{
//     console.log(error);
// });
// console.log("outside");

console.log("1");
const promise=new Promise((resolve,reject)=>{
    console.log("2");
    resolve("3");
    console.log("4");
});
promise.then((result)=>{
    console.log(result);
});
console.log("5");