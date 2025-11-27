var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
var Weekends;
(function (Weekends) {
    Weekends[Weekends["Saturday"] = 0] = "Saturday";
    Weekends[Weekends["Sunday"] = 1] = "Sunday";
})(Weekends || (Weekends = {}));
var dir = Direction.Up;
var dir2 = Direction.Down;
console.log(dir); // 0
console.log(dir2); // 2
console.log(Weekends.Saturday.toString());
