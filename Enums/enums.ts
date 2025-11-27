enum Direction {
  Up, // 0
  Down, // 1
  Left, // 2
  Right, // 3
}
enum Weekends {
  Saturday,
  Sunday,
}

let dir: Direction = Direction.Up;
let dir2: Direction = Direction.Down;

console.log(dir); // 0
console.log(dir2); // 2
console.log(Weekends.Saturday.toString())