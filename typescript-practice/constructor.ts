// class Employee{
//     name:string;
//     salary:number;

//     constructor(name:string,salary:number){
//         this.name=name;
//         this.salary=salary;
//     }
// }

// const emp1=new Employee("priya",90000);
// console.log(emp1.name);
// console.log(emp1.salary);

//shorter way
class Employee{
    constructor(
        public name:string,
        public salary:number
    ){}

}
const emp1=new Employee("pri",80000);
console.log(emp1.name);