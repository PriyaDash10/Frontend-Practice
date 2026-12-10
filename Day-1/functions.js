//callback function
function greet(name) {
  console.log("Hello" + name);
}
function userDetails(callback) {
  let name = "Priya";

  callback(name);
}

userDetails(greet);

//callback using anonymous function

function calculate(a, b, callback) {
  let result = a + b;

  callback(result);
}

calculate(10, 20, function (result) {
  console.log("Addition:", result);
});

//Callback Using Arrow Function

function calculator(a, b, callback) {
  let result = a * b;
  callback(result);
}
calculator(10, 5, (result) => {
  console.log("Multiplication:", result);
});

//Callback in setTimeout()

console.log("Start");
setTimeout(() => {
  console.log("Inside callback");
}, 2000);
console.log("End");

//High-order functions

function calculate1(a, b, operation) {
    return operation(a,b);
}
function add(a,b){
    return a+b;
}
function multiply(a,b){
    return a*b;
}
console.log(calculate1(5,6,add));
console.log(calculate1(12,2,multiply));
