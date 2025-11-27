// ---- Interface for a reusable type ----

interface User {
  firstName: string;
  lastName: string;
  age: number;
}

const user1: User = {
  firstName: "Sara",
  lastName: "Ahmed",
  age: 20,
};

console.log("User:", user1);
