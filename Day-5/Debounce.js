//Debouncing means execute a function only after a certain amount of time has passed since the last time an event occured

function debounce(callback, delay) {
    let timerId;
    return function(...args){
        clearTimeout(timerId);
        timerId=setTimeout(()=>{
            callback(...args);
        },delay);
    };
}
function searchUsers(event){
    console.log("Searching..",event.target.value);
}
const input=document.getElementById("search");
const debouncedSearch=debounce(searchUsers,1000);
input.addEventListener("input",debouncedSearch);