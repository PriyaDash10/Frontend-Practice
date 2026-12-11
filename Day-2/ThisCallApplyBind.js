//this inside an object
let name = {
  firstname: "Abc",
  lastname: "Doe",
  printFullName: function () {
    console.log(this.firstname + " " + this.lastname);
  },
};
name.printFullName();

//call()
const user1 = { name: "Priya" };
const user2 = { name: "Ram" };
function greet(city, country) {
  console.log("Hello " + this.name + " from " + city + "," + country);
}
greet.call(user1, "BBSR", "India");
greet.call(user2, "Delhi", "India");

//apply()

const user = {
  name: "Priya",
};

function introduce(city, profession) {
  console.log(
    "My name is " +
      this.name +
      ". I live in " +
      city +
      ". I am a " +
      profession,
  );
}

introduce.apply(user, ["Bhubaneswar", "Developer"]);

//bind()

const user3 = {
  name: "Priya",
  greet: function () {
    console.log("Hello " + this.name);
  },
};
setTimeout(user3.greet.bind(user3), 2000);
