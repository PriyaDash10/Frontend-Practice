setTimeout(function () {
  console.log("Hello from inside");
}, 3000);

function x(y) {
  console.log("x");
  y();
}

x(function y() {
  console.log("y");
});
function greety(name,callback){
    console.log("Hello" + name);
    callback();
}
function SayBye(){
    console.log("GoodBye!");
}
greety("naman",SayBye);

//synchronous callback
function calculate(a,b,callback){
    let result=a+b;
    callback(result);
}
calculate(10,20,function(result){
    console.log(result);
});
console.log("Finished");

//Asynchronous callback

console.log("Start");
setTimeout(()=>{
    console.log("Data received");
},2000);
console.log("End");