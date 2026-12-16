function throttle(func,delay){
    let shouldWait=false;

    return function(...args){
        if (shouldWait){
            return;
        }
        func(...args);
        shouldWait=true;

        setTimeout(()=>{
            shouldWait=false;
        },delay);
    }
}

// function handleScroll() {
//     console.log("User is scrolling...");
// }
// const optScroll=throttle(handleScroll,1000);
// window.addEventListener("scroll",optScroll);
function test(value){
    console.log(value,Date.now());

}
const result =throttle(test,2000);
result("A");
setTimeout(()=>{
    result("B");
},500);
setTimeout(()=>{
    result("c");
},2500);
setTimeout(()=>{
    result("D");
},3500);
setTimeout(()=>{
    result("E");
},5000);



