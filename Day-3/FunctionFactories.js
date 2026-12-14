function fn(times) {
  return function (investMoney) {
    return investMoney * times;
  };
}

const c1=fn(2);
const c2=fn(4);
console.log(c2(100000));
console.log(c2(400000));