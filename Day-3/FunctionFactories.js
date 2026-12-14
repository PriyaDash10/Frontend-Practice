function fn(times) {
  return function (investMoney) {
    return investMoney * times;
  };
}

const c1=fn(2);
console.log(c1(100000));