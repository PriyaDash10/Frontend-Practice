function outer(name) {

  function inner() {
    console.log(name);
  }
  return inner;
}
let result = outer("RAMMMM");
result();
result();
result();
console.log(result);
const myName = document.getElementById('my-name');
function makeTextSizer(size) {
  function changeSize() {
    myName.style.fontSize = `${size}px`;
  }
  return changeSize;
}
const size10=makeTextSizer(80);
size10();
function makeCounter(){
    let count=1;
    function increment(){
        console.log(count++);
    }
    return increment;
}
const counter1=makeCounter();
counter1();
counter1();
counter1();

