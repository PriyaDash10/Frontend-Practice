//promisification means converting callback based function to promise based function
function getUser(callback){
    setTimeout(()=>{
        let error=false;
        if(error){
            callback("User not found",null);
        }else{
            callback(null,{id:1,name:"Priya"});
        }
    },2000);
}
// getUser((error,result)=>{
//     if(error){
//         console.log(error);
//     }else{
//         console.log(result)
//     }
// });
//promisification 

function getUserPromise(){
    return new Promise((resolve,reject)=>{
        getUser((error,result)=>{
            if(error){
                reject(error);
            }else{
                resolve(result)
            }
        });
    });
}
getUserPromise()
.then((user)=>{
    console.log("Success:",user);
})
.catch((error)=>{
    console.log("Error:",error);
});