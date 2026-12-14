const roles = new Set();
roles.add("admin");
roles.add("customer");
roles.add("admin");

console.log(roles.size);
console.log(roles.has("admin"));
roles.delete("customer");
console.log(roles);

const emails = [
  "Raj@gmail.com",
  "rahul@gmail.com",
  "Raj@gmail.com",
  "amit@gmail.com",
  "rahul@gmail.com",
];
const UniqueEmails=[...new Set(emails)]
console.log(UniqueEmails);
