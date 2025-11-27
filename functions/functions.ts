// ---- Function Return Types ----

// Explicit return type: number
function add(a: number, b: number): number {
  return a + b;
}

console.log("Add:", add(5, 3));

// ---- Optional Parameter (?) ----
// 'lastName' is optional
function greet(firstName: string, lastName?: string): string {
  if (lastName) {
    return `Hello ${firstName} ${lastName}`;
  }
  return `Hello ${firstName}`;
}

console.log(greet("Meya"));
console.log(greet("Meya", "Ahmed"));

// ---- Default Parameter ----
// 'country' has a default value
function registerUser(name: string, country: string = "Kenya"): string {
  return `${name} registered from ${country}`;
}

console.log(registerUser("Sara"));
console.log(registerUser("Sara", "Uganda"));
