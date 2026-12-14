function createBankAccount(minbalance) {
  let bankbalance = minbalance;

  function deposit(amount) {
    bankbalance = bankbalance + amount;
    console.log(`Hello user,your current balance is ${bankbalance}`);
  }

  function withdraw(amount) {
    bankbalance = bankbalance - amount;
    console.log(`Hello user,your current balance is ${bankbalance}`);
  }

  function getBalance() {
    console.log(`Hello user,your current balance is ${bankbalance}`);
  }

  function backgroundVerification() {
    //api..
    return true;
  }
  function kyc() {
    //api...
    return false;
  }
  function checkAccountStatus() {
    let bv = backgroundVerification();
    let kycInfo = kyc();
    if (bv && kycInfo) {
      console.log("Account is active");
    } else {
      console.log("We are sorry");
    }
  }

  return { deposit, withdraw, getBalance, checkAccountStatus };
}

const myAcc = createBankAccount(500);
myAcc.deposit(10000);
myAcc.withdraw(500);
myAcc.getBalance();
console.log(myAcc.bankbalance);//cannot access directly
console.dir(myAcc);
myAcc.checkAccountStatus();
