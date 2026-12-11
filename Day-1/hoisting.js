//Hoisting with let
console.log(a);

let a = 10;

//Hoisting with var

console.log(b);

var b = 10;

//Temporal Dead Zone (TDZ)

console.log(p);
var p = 10;

console.log(q);
let q = 20;

console.log(r);
const r = 30;
