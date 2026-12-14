//weakset stores only objects
const processRequests= new WeakSet();

const req1={
    id:101,
    endpoint: "/api/users"
};

const req2={
    id:102,
    endpoint: "/api/products"
};

processRequests.add(req1);
processRequests.add(req2);

console.log(processRequests.has(req1));
console.log(processRequests.has(req2));

function processRequest(request){
    if(processRequests.has(request)){
        console.log("Request already processed");
        return;
    }

    processRequests.add(request);
    console.log("Processing request....");
}
const req3={
    id:103
};
processRequest(req3);
processRequest(req3);