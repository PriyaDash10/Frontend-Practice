"use strict";


//get request
async function getEmployees(){
    try{
        const response= await fetch("https://jsonplaceholder.typicode.com/users");
        const data=await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:",error.message);
    }
}
getEmployees();

//post request

async function createEmployee() {
    try{
        const response=await fetch("https://jsonplaceholder.typicode.com/users",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name:"priya",
                    email:"abcd@gmail.com"
                })
            }

        );
        const data=await response.json();
        console.log(data);
    }catch(error){
        console.log("Error:",error.message);
    }
    
}
createEmployee();

