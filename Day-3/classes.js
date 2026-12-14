class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log(`Hello,my name is ${this.name}`);
  }
  getAge() {
    console.log(`My age is ${this.age}`);
  }
}
const user1 = new User("Tina", 23);
const user2 = new User("Ram", 24);
console.log(user1);
console.log(user2);
user1.greet();
user1.getAge();
// console.log(user1.__proto__ === User.prototype);
// console.log(user1.__proto__===user2.__proto__);
// console.log(user1.greet===user2.greet);