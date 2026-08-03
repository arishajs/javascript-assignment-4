// question no1

var city = prompt("Enter your city name:");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}
else{
    alert("by by");
}

// question no2 

var gender = prompt("Enter your gender (male/female):");

if (gender == "male") {
    alert("Good Morning Sir.");
} else if (gender == "female") {
    alert("Good Morning Ma'am.");
} else {
    alert("Invalid Gender");
}

// qustion no3

var color = prompt("Enter traffic signal color:");

if (color == "red") {
    alert("Must Stop");
}
else if (color == "yellow") {
    alert("Ready to Move");
}
else if (color == "green") {
    alert("Move Now");
}
else {
    alert("Invalid Color");
}

// qustion no4

var fuel = prompt("Enter remaining fuel in your car (in litres):");

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}
else {
    alert("Fuel level is sufficient");
}

// qustion no5

// part A
var a = 4;
if (++a === 5){
    alert("given condition for variable a is true");
}
// part B
var b = 82;
if (b++ === 83){
    alert("given condition for variable b is true");
}
// part C
var c = 12;

if (c++ === 13){
    alert("condition 1 is true");
}

if (c === 13){
    alert("condition 2 is true");
}

if (++c < 14){
    alert("condition 3 is true");
}

if(c === 14){
    alert("condition 4 is true");
}
// part D
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost){
    alert("The cost equals");
}
// part E
if (true){
    alert("True");
}

if (false){
    alert("False");
}
// part F
if("car" < "cat"){
    alert("car is smaller than cat");
}
// question no6

var totalMarks = prompt("Enter total marks:");
var marks1 = prompt("Enter marks of subject 1:");
var marks2 = prompt("Enter marks of subject 2:");
var marks3 = prompt("Enter marks of subject 3:");

var obtainedMarks = Number(marks1) + Number(marks2) + Number(marks3);
var percentage = (obtainedMarks / Number(totalMarks)) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("<br>Total marks : " + totalMarks);
document.write("<br>Marks obtained : " + obtainedMarks);
document.write("<br>Percentage : " + percentage.toFixed(0) + "%");
document.write("<br>Grade : " + grade);
document.write("<br>Remarks : " + remarks);

// question no7
var secretNumber = 7;
var guess = prompt("Guess the secret number (1 to 10):");

guess = Number(guess);

if (guess === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}
else {
    alert("Wrong answer");
}
// question no8
var number = prompt("Enter a number:");

number = Number(number);

if (number % 3 === 0) {
    alert("The number is divisible by 3");
}
else {
    alert("The number is not divisible by 3");
}
// question no9
var number = prompt("Enter a number:");

number = Number(number);

if (number % 2 === 0) {
    alert("The number is even");
}
else {
    alert("The number is odd");
}
// qustion no10
var temperature = prompt("Enter temperature:");

temperature = Number(temperature);

if (temperature > 40) {
    alert("It is too hot outside.");
}
else if (temperature > 30) {
    alert("The Weather today is Normal.");
}
else if (temperature > 20) {
    alert("Today's Weather is cool.");
}
else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}
else {
    alert("Weather is very cold.");
}
// question no11
var firstNumber = prompt("Enter first number:");
var secondNumber = prompt("Enter second number:");
var operation = prompt("Enter operation (+, -, *, /, %):");

firstNumber = Number(firstNumber);
secondNumber = Number(secondNumber);

var result;

if (operation == "+") {
    result = firstNumber + secondNumber;
}
else if (operation == "-") {
    result = firstNumber - secondNumber;
}
else if (operation == "*") {
    result = firstNumber * secondNumber;
}
else if (operation == "/") {
    result = firstNumber / secondNumber;
}
else if (operation == "%") {
    result = firstNumber % secondNumber;
}
else {
    result = "Invalid Operation";
}

alert("Result: " + result);
