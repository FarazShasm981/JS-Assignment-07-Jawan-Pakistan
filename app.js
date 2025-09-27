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

// ! CHAPTER # 38 - 42 ! //

// Question # 01 Start
// function power(a,b){
//    var power = 1;
//    for(var i = 0 ; i < b ; i++){
    //     power = power *a;
//    }
//    return power;
// }
// var result = power(+prompt("Enter value of a\nOnly in Numbers"),+prompt("Enter exponent of a\nOnly in Numbers"));
// console.log(result);
// Question # 01 End

// Question # 02 Start
// alert("Enter Year to check leap year or not... ");
// function leapyear(userInput) {
    //   if (userInput % 400 === 0) {
        //     alert("This Year is a leap Year");
        //   } else if (userInput % 100 === 0) {
//     alert("This Year is not a leap Year");
//   } else if (userInput % 4 === 0) {
//     alert("This Year is a leap year");
//   } else {
    //     alert("This is not a leap year");
//   }
// }
// var leapYear = leapyear(+prompt("Enter the Year\nOnly in Numbers"));
// console.log(leapYear);
// Question # 02 End

// Question # 03 Start
// function sideoftriangle(a, b, c) {
    //   var sides = (a + b + c) / 2;
//   console.log(sides);
//   function areatriangle(sides) {
//     var totalArea = Math.sqrt(sides * (sides - a) * (sides - b) * (sides - c));
//     console.log(totalArea);
//   }
//   areatriangle(sides);
// }
// sideoftriangle(4, 4, 6);
// Question # 03 End

// Question # 04 Start
// function main(sub1, sub2, sub3) {
    //   var totalObtain = Math.round(sub1 + sub2 + sub3);
//   var totalMarks = 300;

//   function average(e) {
    //     var ave = Math.round(e / 3);
    //     console.log(ave);
    //     document.write("Average of Your Marks is : " + ave + "<br>")
//   }
//   average(totalObtain);
//   function percentage(val1,val2) {
//      var percent = Math.round((val1 / val2) * 100);
//      console.log(percent);
//      document.write("Your Percentage is : " + percent + "%");

//   }
//   percentage(totalObtain,totalMarks)
// }
// main(
    //   +prompt("Enter Obtained Marks of English.."),
//   +prompt("Enter Obtained Marks of Math.."),
//   +prompt("Enter Obtained Marks of Science..")
// );
// Question # 04 End

// Question # 05 Start
// function indexof(str, index) {
//   for (var i = 0; i < str.length; i++) {
    //     // console.log(str[i]);
    //     if (str[i] === index) {
        //       alert("Your Character at index : " + i);
        //       break;
//     }
//   }
//   return -1;
// }
// indexof(prompt("Enter Any String"), prompt("Enter character in String"));
// Question # 05 End

// Question # 06 Start
// function findvowel(sentence) {
//   var arr = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
//   var empty = "";
//   for (var i = 0; i < sentence.length; i++) {
    //     var flag = false;
    //     for (var j = 0; j < arr.length; j++) {
        //       if (sentence[i] === arr[j]) {
            //         flag = true;
//         break;
//       }
//     }
//     if (!flag) {
    //       empty += sentence[i];
    //     }
//   }
//   return empty;
// }
// var userSen = (prompt("Write a Senetence Max 25 Characters"));
// console.log(findvowel(userSen));
// Question # 06 End

// Question # 07 Start
// function countvowels(str) {
//   var word = [];
//   for (var i = 0; i < str.length - 1; i++) {
    //     switch (str[i]) {
        //       case "a":
        //       case "e":
//       case "i":
//       case "o":
//       case "u":
//         switch (str[i + 1]) {
    //           case "a":
    //           case "e":
//           case "i":
//           case "o":
//           case "u":
//             word.push(str[i] + str[i+1])
//             break;
//         }
//         break;
//     }
//   }
//   return word;
// }
// console.log(countvowels("Pleases read this application and give me gratuity"));
// Question # 07 End

// Question # 08 Start
// function meters(km) {
//   var m = km * 1000;
//   return m;
// }
// function feet(km) {
    //   // 1 meter = 3.28084 feet
//   var takefeet = 1000 * 3.28084;
//   var metertofeet  = takefeet * km;
//   return metertofeet;
// }
// function inche(km){
//     // 1 meter = 39.3701 inch
//     var takeinch = 1000 * 39.3701;
//     var metertoinch = takeinch * km;
//     return metertoinch
// }
// function cm(km){
//     // 1 meter = 100 cm
//     var metertocm = 1000 * 100;
//     var kmtocm = metertocm * km;
//     return kmtocm
// }
// var distance = +prompt("Enter Distance in Kilometers");
// console.log("Distance in meters is : " + meters(distance));
// console.log("Distance in feet is : " + feet(distance));
// console.log("Distance in Inch is : " + inche(distance));
// console.log("Distance in CM is : " + cm(distance));
// Question # 08 End

// Question # 09 Start
// function calovertimeamount(workinghours){
//     var perHour = 12;
//     var overtimehour = 0;
//     var overtimeAmount = 0;
//     if(workinghours > 40){
//         overtimehour = workinghours -40
//         overtimeAmount = overtimehour * perHour
//     }
//     return overtimeAmount;
// }
// var worker =  +prompt("Enter total hours worked by employee");
// console.log("Your Overtime Amount is :"+ calovertimeamount(worker) + " Rupees");
// Question # 09 End

// Question # 10 Start
// function currencynote(amount) {
    //   var hundred = Math.floor(amount / 100);
    //   var remain = amount % 100;
//   var fifty = Math.floor(remain / 50);
//   remain = remain % 50;
//   var ten = Math.floor(remain / 10);

//   document.write(
//     `Amount : ${amount} <br> You have 100 Notes : ${hundred} <br> 50 Notes : ${fifty} <br> 10 Notes : ${ten}`
//   );
// }
// var note = currencynote(+prompt("Enter amount in hundreds"));
// console.log(note);
// Question # 10 End


// ! CHAPTER # 43 - 48 ! //

// Question # 01 Start
// function alertbox(){
//  alert("Hello World..! \nI am an Alert Box")
// }
// Question # 01 End

// Question # 02 Start
// function greeting(){
//     alert("Thanks for purchasing phone from us.")
// }
// Question # 02 End

// Question # 03 Start
// function deleterow(e){
//  var row = e.parentNode.style.display = 'none'
//  console.log(row);
// }
// Question # 03 End

// Question # 04 in HTML file

// Question # 05 Start
// var num = 0;
// function max(){
//     num++;
//     document.getElementById('display').innerText = num;
// } 
// function min(){
//     num--;
//     document.getElementById('display').innerText = num;
// } 
// Question # 05 End