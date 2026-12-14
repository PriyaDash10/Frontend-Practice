class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  displayDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
  }
}
class Employee extends Person {
  constructor(name, age, salary) {
    super(name, age);
    this.salary = salary;
  }
  displaySalary() {
    console.log(`Salary: ${this.salary}`);
  }
}

const emp1 = new Employee("Ram", 25, 50000);
emp1.displayDetails();
emp1.displaySalary();

//Method overriding
class Animal {
  sound() {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Dog barks");
  }
}

const animal = new Animal();
const dog = new Dog();

animal.sound();
dog.sound();

//multilevel inheritance
class Employeee {
  work() {
    console.log("Employee is working");
  }
}

class Developer extends Employeee {
  work() {
    super.work();
    console.log("Developer is writing code");
  }
}

const dev = new Developer();

dev.work();
