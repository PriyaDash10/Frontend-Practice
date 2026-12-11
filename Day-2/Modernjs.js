//Template Literals

const name = "Priya";
const age = 22;
console.log(`My name is ${name} and my age is ${age}`);

const a = 10;
const b = 20;
//expression inside template literals
console.log(`Addition: ${a + b}`);
console.log(`Multiplication: ${a * b}`);

//Destructuring

//Array destructuring

const num = [10, 20, 30];
const [first, second, third] = num;
console.log(first);
console.log(second);
console.log(third);

//Object destructuring

const user = {
  Name: "Priya",
  Age: 24,
  City: "Bhubaneswar",
};
const { Name, Age, City } = user;
console.log(Name);
console.log(Age);
console.log(City);

//spread operator-expand values,usedin arrays and objects

const User = {
  Name: "Priya",
  Age: 24,
  City: "Bhubaneswar",
};
const updatedUser={
    ...User,
    City: "Bhubaneswar"
};
console.log(updatedUser);

//Rest:collect values,used in functions and destructuring

function add(...numberss){
    let total=0;
    for(let n of numberss){
        total+=n;
    }
    console.log(total);
}
add(1,2);
add(5,2,3);
add(1,2,3,4);