// Greeting Message
var city = prompt("Enter your city");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}


// Traffic Signal
var color = prompt("Enter signal color");

if (color === "red") {
    alert("Must Stop");
}
else if (color === "yellow") {
    alert("Ready to move");
}
else if (color === "green") {
    alert("Move now");
}


// fuel check
var fuel = +prompt("Enter remaining fuel");

if(fuel < 0.25){
    alert("please refill the fuel ")
}


// Positive / Negative Number
var num = +prompt("Enter a number");

if (num > 0) {
    alert("Positive");
}
else if (num < 0) {
    alert("Negative");
}
else {
    alert("Zero");
}




// Number Check
var num = +prompt("Enter a number");

if(num % 2 === 0){
    alert("Even Number");
}
else{
    alert("odd number")
}


// calculator
var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var op = prompt("Enter operator (+,-,*,/)");

if (op === "+") {
    document.write(num1 + num2);
}
else if (op === "-") {
    document.write(num1 - num2);
}
else if (op === "*") {
    document.write(num1 * num2);
}
else if (op === "/") {
    document.write(num1 / num2);
}

