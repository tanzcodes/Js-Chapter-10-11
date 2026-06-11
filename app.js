// Chapter 9 - 11:
//Question 1:
let city = prompt("Enter your city name:");

if (city && city.toLowerCase() === "karachi") {
    document.write("Welcome to city of lights<br>");
}
    
//Question 2:
let gender = prompt("Enter your gender:");

if (gender && gender.toLowerCase() === "male") {
    document.write("Good Morning Sir<br>");
}
else if (gender && gender.toLowerCase() === "female") {
    document.write("Good Morning Ma’am<br>");
}

//Question 3:
let color = prompt("Enter traffic signal color (red/yellow/green):");

if (color) {
    color = color.toLowerCase();
    if (color === "red") {
        document.write("Must Stop<br>");
    }
    else if (color === "yellow") {
        document.write("Ready to move<br>");
    }
    else if (color === "green") {
        document.write("Move now<br>");
    }
}

//Question 4:
let fuel = prompt("Enter remaining fuel in car (in litres):");
if (parseFloat(fuel) < 0.25) {
    document.write("Please refill the fuel in your car<br>");
}
    
//Question 5:
// a
var a = 4;
if (++a === 5){
    alert("given condition for variable a is true");
}
// b
var b = 82;
if (b++ === 83){
    alert("given condition for variable b is true");
}
// c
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
// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost){
    alert("The cost equals");
}
// e 
if (true){
    alert("True");
}
if (false){
    alert("False");
}
// f
if("car" < "cat"){
    alert("car is smaller than cat");
}

//Question 6:
let sub1 = prompt("Enter Subject 1 marks:");
let sub2 = prompt("Enter Subject 2 marks:");
let sub3 = prompt("Enter Subject 3 marks:");

let totalMarks = 300;


let obtainedMarks = (parseInt(sub1) || 0) + (parseInt(sub2) || 0) + (parseInt(sub3) || 0);

let percentage = (obtainedMarks / totalMarks) * 100;

let grade;
let remarks;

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
    remarks = "You need improvement";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<br>--- Student Result ---<br>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");

//Question 7:
let secretNumber = 7;
let userGuess = prompt("Guess the number (1 to 10):");

if (parseInt(userGuess) == secretNumber) {
    document.write("<br>Bingo! Correct answer<br>");
}
else if (parseInt(userGuess) == secretNumber - 1 || parseInt(userGuess) == secretNumber + 1) {
    document.write("<br>Close enough to the correct answer<br>");
}
else {
    document.write("<br>Try again<br>");
}
    
//Question 8:
let numForThree = prompt("Enter a number to check divisibility by 3:");
if (parseInt(numForThree) % 3 === 0) {
    document.write("The number is divisible by 3<br>");
}
else {
    document.write("The number is not divisible by 3<br>");
}
    
//Question 9:

let evenOddNum = prompt("Enter a number to check Even/Odd:");
if (parseInt(evenOddNum) % 2 === 0) {
    document.write("Even Number<br>");
}
else {
    document.write("Odd Number<br>");
}
    
//Question 10:
let temp = prompt("Enter temperature:");

if (parseFloat(temp) > 40) {
    document.write("It is too hot outside.<br>");
}
else if (parseFloat(temp) > 30) {
    document.write("The Weather today is Normal.<br>");
}
else if (parseFloat(temp) > 20) {
    document.write("Today's Weather is cool.<br>");
}
else if (parseFloat(temp) > 10) {
    document.write("OMG! Today's weather is so Cool.<br>");
}
else {
    document.write("Very cold weather.<br>");
}

//Question 11:
var num1 = +prompt("Enter first number:");
var num2 = +prompt("Enter second number:");
var op = prompt("Enter operator (+, -, *, /, %):");
var result;

if (op === "+") {
    result = num1 + num2;
}
else if (op === "-") {
    result = num1 - num2;
}
else if (op === "*") {
    result = num1 * num2;
}
else if (op === "/") {
    result = num1 / num2;
}
else if (op === "%") {
    result = num1 % num2;
}
document.write("Calculator Result: " + result + "<br>");