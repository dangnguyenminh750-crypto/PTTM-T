// 1. String
document.write("<h2>1. String</h2>");
var stringOne = new String("Test");
var stringTwo = "Test";
var stringThree = "Test";

document.write("typeof stringOne: " + typeof stringOne + "<br>");
document.write("typeof stringTwo: " + typeof stringTwo + "<br>");

// 2. So sánh == và ===
document.write("<h2>2. So sánh == và ===</h2>");
if (stringOne == stringTwo) {
    document.write("stringOne == stringTwo: Equal value<br>");
}

if (stringTwo === stringThree) {
    document.write("stringTwo === stringThree: Equal value and type<br>");
}

// 3. Date
document.write("<h2>3. Date</h2>");
var dateOne = new Date();
document.write("Current date: " + dateOne + "<br>");

// 4. Math
document.write("<h2>4. Math</h2>");
document.write("Math.PI = " + Math.PI + "<br>");
document.write("Math.sqrt(4) = " + Math.sqrt(4) + "<br>");
document.write("Math.random() = " + Math.random() + "<br>");
