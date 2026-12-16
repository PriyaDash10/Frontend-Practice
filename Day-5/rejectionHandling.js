//handling rejection with .catch()
const promise = new Promise((resolve, reject) => {
    reject("Something went wrong!");
});

promise.catch((error)=>{
    console.log(error);
});

//handling rejection with try..catch
async function getData() {
    try{
        const result=await Promise.reject("failed to fetch data");
        console.log(result);
    }catch(error){
        console.log("Error:",error);
    }
}
getData();