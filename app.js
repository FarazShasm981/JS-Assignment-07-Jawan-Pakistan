// ? ASSIGNMENT # 07

// ! CHAPTER # 35-38

// Question # 01 Start
// function date(){
//     var now = new Date();
//     document.write(now)
// }
// date();
// Question # 01 End

// Question # 02 Start
// function fullname(fName,lName){
//   alert("Hello Sir/Ma'am "+fName + " " + lName);
// }
// fullname(prompt("Enter Your First Name"),prompt("Enter Your Last Name"));
// Question # 02 End

// Question # 03 Start
// function sum(num1,num2){
//   var value = num1 + num2;
//   document.write(`Sum Of ${num1} and ${num2} is : ${value}`)
// }
// sum(+prompt("Enter First Number"),+prompt("Enter Second Number"))
// Question # 03 End

// Question # 04 Start
// function calculator(num1, operator, num2) {
//   document.write(
//     `<b>Calculator</b><br>Your first given number is : ${num1} and the second number is : ${num2}`
//   );
//   if (operator === "+") {
//     document.write(`<br>The sum of value is : ${num1 + num2}`);
//   } else if (operator === "-") {
//     document.write(`<br>The Subtraction of value is : ${num1 - num2}`);
//   } else if (operator === "*") {
//     document.write(`<br>The Multiplication of value is : ${num1 * num2}`);
//   } else if (operator === "/") {
//     document.write(`<br>The Division of value is : ${num1 / num2}`);
//   }else{
//     alert("Enter Valid Input")
//   }
// }
// calculator(
//   +prompt("Enter First Number"),
//   prompt("Enter Operator +,-,/,*"),
//   +prompt("Enter Second Number")
// );
// Question # 04 End

// Question # 05 Start
// function square(num) {
//   return num * num;
// }
// var userValue = +prompt("Enter a number")
// var squareRoot = square(userValue);
// document.write(`Your given value is : ${userValue}<br>Square root of your value is : ${squareRoot}`)
// Question # 05 End

// Question # 06 Start
// function factorial(val) {
//   var num = 1;
//   for (var i = 1; i <= val; i++) {
//     num *= i;
//   }
//   return num;
// }
// var user = +prompt("Enter a number")
// var result = factorial(user);
// document.write(`Your Value is : ${user} and the factorial of your value is :${result}`);
// Question # 06 End

// Question # 07 Start
// function counting(start, end) {
//   var empty = "";
//   for (var i = start; i <= end; i++) {
//     document.write(`${i}<br>`);
//   }
//   return empty;
// }
// var result = counting(
//   +prompt("Enter the number from which you want to start your counting."),
//   +prompt("Enter the number you want to count to.")
// );
// console.log(result);
// Question # 07 End

// Question # 08 Start
// function calculatehypotenuse(base, perpendicular) {
//   function calsquare(num) {
//     return num * num;
//   }
//   var hypoSquare = calsquare(base) + calsquare(perpendicular);
//   var calHypo = Math.sqrt(hypoSquare);
//   return calHypo;
// }
// var base = +prompt("Enter base");
// var perpendicular = +prompt("Enter Perpendicular");
// document.write(
//   `Hypotenuse of a right angle triangle is : ${calculatehypotenuse(
//     base,
//     perpendicular
//   )}`
// );
// Question # 08 End

// Question # 09 Start
// function calculatearea(width,height){
//   return width *height;
// }
// ? Arguement as value
// var calculation = calculatearea(2,4);
// console.log(calculation);
// function calculatearea(width,height){
//   return width *height;
// }
// var width = 4;
// var height = 6;
// ?Arguement as variables
// var calculation = calculatearea(width,height);
// console.log(calculation);
// Question # 09 End

// Question # 10 Start
// var word = prompt("Enter a Palindrome Word").toLowerCase();
// var length = word.length;
// var palinWord = "";
// for (var i = length-1; i >= 0; i--) {
//   palinWord = palinWord + word[i];
// }
// if (palinWord === word) {
//   console.log(`${word} is Palindrome Word`);
// } else {
//   console.log("Its not a Palindrome Word");
// }
// Question # 10 End

// Question # 11 Start
// function uppercase(string) {
//   var word = string.split(" ");
//   console.log(word);

//   for (var i = 0; i < word.length; i++) {
//     // console.log(word[i]);
//     var capsLetter = word[i];
//     word[i] = capsLetter.charAt(0).toUpperCase() + capsLetter.slice(1);
//   }
//   console.log(word);
//   return word.join(" ");

// }
// var text = "the quick brown fox";
// var log = uppercase(text);
// document.write(`Text is : ${text} <br>Title Case :  ${log}`);
// Question # 11 End

// Question # 12 Start
// function longestword(str) {
//   var words = str.split(" ");
//   console.log(words);
//   var longword = words[0];
//   console.log(longword);
//   for (var i = 0; i < words.length; i++) {
//     console.log(words[i]);
//     if (words[i].length > longword.length) {
//       longword = words[i];
//     }
//   }
//   console.log(longword);
//   return longword;
// }
// var text = "Web Development Tutorial";
// var result = longestword(text);
// document.write(`Text : ${text} <br> Longest word in text is : ${result}`)
// Question # 12 End

// Question # 13 Start
// function lettercount(str, letter) {
//   var count = 0;
//   for (var i = 0; i < str.length; i++) {
//     if (str[i] === letter) {
//       count++;
//     }
//   }
//   return count;
// }
// var text = lettercount("JSResourceS.com", "o");
// console.log(text);
// Question # 13 End
