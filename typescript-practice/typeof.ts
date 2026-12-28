type Person={
    name:string,
    age:number,
    isEmployee:boolean,
    
}

let PersonData:Person={
    name:"abcd",
    age:20,
    isEmployee:true
}

type personX=keyof Person;
let PersonDataX:personX;
PersonDataX="name";
PersonDataX="age";
PersonDataX="isEmployee";
