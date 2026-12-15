function getUser(callback) {
  setTimeout(() => {
    console.log("User fetched");
    callback();
  }, 1000);
}
function getOrders(callback) {
  setTimeout(() => {
    console.log("orders fetched");
    callback();
  }, 1000);
}
function getPayment(callback) {
  setTimeout(() => {
    console.log("payment fetched");
    callback();
  }, 1000);
}
function generateInvoice() {
  setTimeout(() => {
    console.log("invoice generated");
  }, 1000);
}
//callback hell
getUser(() => {
  getOrders(() => {
    getPayment(() => {
      generateInvoice();
    });
  });
});
