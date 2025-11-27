let isDone: boolean = false;
let count: number = 42;
let firstName: string = 'Meya';
let nada: null = null;
let u: undefined = undefined;


// arrays
let nums: number[] = [1, 2, 3];
let numsGeneric: Array<number> = [4, 5, 6];


// tuple
let tuple: [string, number] = ['age', 30];


// enum
enum Color { Red, Green, Blue }
let c: Color = Color.Green;


// any (escape hatch)
let whatever: any = true;
whatever = 'now a string';


// unknown (safer than any)
let value: unknown = 'hello';
if (typeof value === 'string') console.log(value.toUpperCase());


// void
function log(msg: string): void { console.log(msg); }



// never (a function that never returns)
function fail(msg: string): never { throw new Error(msg); }