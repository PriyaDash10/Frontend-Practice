const userAPI = Promise.resolve({ name: "Priya" });
const orderAPI = Promise.resolve([101, 102]);
const notificationsAPI = Promise.reject("Server error");
Promise.allSettled([userAPI, orderAPI, notificationsAPI]).then((results)=>{
    results.forEach((result,index)=>{
        if(result.status==="fulfilled"){
            console.log("API",index+1,result.value);
        }else{
            console.log("API",index+1,result.reason);
        }
    });
});
