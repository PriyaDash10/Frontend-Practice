//successful execution
async function getUser() {
  try {
    console.log("Fetching user...");
    let user = await Promise.resolve({
      id: 1,
      name: "Priya",
    });
    console.log(user);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Execution completed");
  }
}

getUser();

//error occurs

async function getUser() {
  try {
    console.log("Fetching user...");
    let user = await Promise.reject(
        new Error("user not found")
    );
    console.log(user);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Execution completed");
  }
}
getUser();

//using throw

async function getUser(userId) {
    try{
        if(userId<=0){
            throw new Error("Invalid user ID");
            }
            console.log("Fetching user:",userId)
    }catch(error){
        console.log(error.message);
    }
    
}
getUser(8);
getUser(-1);


