//VAR,LET,CONST
//var: can be redeclared and reassigned
var username = "priya";
var username = "Priyadarshani"
console.log("Username:",username);

//let:can be reassigned but not redeclared

let age = 22;
age=23;
console.log("Age:",age);

//const: cannot be reassigned

const country = "India";
console.log("country:",country);

//global scope

const appName = "My js Application";
function displayAppName(){
    console.log("Application:",appName)
}

//function scope

function calculateSalary() {
    var salary = 50000;
    console.log("Salary:",salary);
}
calculateSalary();

//Block scope
if(true) {
    let dept = "IT";
    const designation = "Software Engineer";
    var company = "Oditek";

    console.log("Department:",dept);
    console.log("Designation:",designation);

}
console.log("Company:",company);
//dept and designation are not accesssible outside the block(let and const are block scoped,var is function scoped)