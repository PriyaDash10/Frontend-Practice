//weakmap keeps objects in key
const userSessions = new WeakMap();

let user1 = {
  id: 101,
  name: "Ram",
};

let user2 = {
  id: 102,
  name: "Sita",
};

userSessions.set(user1, {
  loginTime: "10:30 AM",
  isActive: true,
});

userSessions.set(user2, {
  loginTime: "11:00 AM",
  isActive: true,
});
console.log(userSessions.get(user1));
console.log(userSessions.get(user2));
console.log(userSessions.has(user1));
userSessions.delete(user1);
console.log(userSessions.has(user1));
