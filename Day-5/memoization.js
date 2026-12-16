// const cache = {};
// function calculation(a, b) {
//   let result = a + b;
//   console.log("calculation function called", result);

//   return result;
// }

// function memory(a, b) {
//   const key = a + ":" + b;
//   if (!cache[key]) {
//     const result = calculation(a, b);
//     cache[key] = result;
//     return result;
//   } else {
//     console.log("result from cache:", cache[key]);
//     return cache[key];
//   }
// }

//Memoization is an optimization technique in which we store the result of an expensive function call and reuse it when the same input occurs again.
function memCalculation(){
    const cache=new Map();
    return function(a,b){
        const key=`${a}:${b}`;
        if(cache.has(key)){
            console.log("Result from cache:",cache.get(key));
            return cache.get(key);
        }

        const result=calculation(a,b);
        cache.set(key,result);
        return result;
    };
}
function calculation(a, b) {
  const result = a + b;

  console.log("Calculation function called:", result);

  return result;
}
const memory=memCalculation();
console.log(memory(10, 20));
console.log(memory(10, 20));
console.log(memory(5, 15));
