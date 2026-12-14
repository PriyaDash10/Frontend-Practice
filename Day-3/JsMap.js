const users = new Map();
//set(),get(),delete(),clear(),has()
users.set(101, "Priya");
users.set(102, "Ram");
users.set(103, "Pabitra");
users.set(105, "Guest");
console.log(users);
console.log(users.get(101));
console.log(users.has(102));
console.log(users.has(104));
users.delete(105);
console.log(users.size);
users.clear();
console.log(users.size);

const user = new Map();
user.set(101, "Priya");
user.set(102, "Ram");
user.set(103, "Pabitra");
for (const [id, name] of user) {
  console.log(id, name);
}
console.log(user.keys());
console.log(user.values());
console.log(user.entries());
