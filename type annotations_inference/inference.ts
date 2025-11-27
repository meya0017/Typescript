let mycount = 10; // TypeScript infers 'mycount' is a number
let title = "Hello"; // TypeScript infers 'title' is a string
let isActive = true; // TypeScript infers 'isActive' is a boolean

// If you try to assign a wrong type, TS will give an error
// count = "ten"; // ❌ Error: Type 'string' is not assignable to type 'number'


function multiply(a: number, b: number) {
  return a * b; // TS infers the return type is number
}

const result = multiply(3, 4);
