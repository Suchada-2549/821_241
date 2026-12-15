// string, number, boolean
let name = "John"; // string
let age = 30; // number
let isStudent = true; // boolean

const PI = 3.14 //constant

name = "Jane"; // reassigning name variable

console.log("Name:", name );
console.log("Age:", age);
console.log("PI:", PI);


/*
== คือเท่ากับ
!= คือไม่เท่ากับ
< คือน้อยกว่า
คือมากกว่า
<= คือไม่มากกว่า
>= คือไม่น้อยกว่า
/

/
+ คือบวก
คือลบ
คือคูณ
/ คือหาร
% คือหารเอาเศษ
*/

let x = 10;
let y = 5;



//if statement

if (x > y) {
    console.log("x is greater than y");
}

//if else statement

if (x < y) {
    console.log("x is less than y");
} else {
    console.log("x is greater than or equal to y");
}

//if else if statement

//if (codition1) {
   // code to be executed if condition1 is true
//} else if (condition2) {
   // code to be executed if condition2 is true
//} else {
   // code to be executed if both condition1 and condition2 are false
//}

let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F")
}
