function calculateSalary(taxPercentage) {
  return function (bonus) {
    return function (salary) {
      const totalSalary = salary + bonus;
      return totalSalary - (totalSalary * taxPercentage/ 100);
    };
  };
}
const calculateEmployeeTax = calculateSalary(10);
console.log(calculateEmployeeTax(5000)(50000));
console.log(calculateEmployeeTax(10000)(80000));
