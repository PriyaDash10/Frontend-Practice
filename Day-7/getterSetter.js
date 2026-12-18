//getter
class Employee{
    constructor(name,salary){
        this.name=name;
        this._salary=salary;
    }
    get salary(){
        return this._salary;
    }
}
const emp =new Employee("Priya",50000);
console.log(emp.salary);
//we dont write emp.salary()...because a getter is accessed as a property not called like a normal method

//setter

class Employee{
    
    constructor(name,salary){
        this.name=name;
        this._salary=salary;
    }
    get salary(){
        return this._salary;
    }
    set salary(newSalary){
        if(newSalary>0){
            this._salary=newSalary;
        }else{
            console.log("Invalid salary")
        }
    }
}
const emp1 =new Employee("Priya",50000);
console.log(emp1.salary);
emp1.salary=300000;
console.log(emp1.salary);
emp1.salary=-300000;




