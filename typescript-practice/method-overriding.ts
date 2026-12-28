class Employee{
    getRole():string{
        return "General employee";
    }
}
class Developer extends Employee{
    override getRole(): string {
        return "Software developer";
    }
}

const dev=new Developer();
console.log(dev.getRole());