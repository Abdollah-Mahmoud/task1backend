// 1)
//  const str = "123";
// const res = Number(str) + 7;
// console.log(res);

// 2)
// let check = 0;
// let valid = "valid";
// let invalid = "invalid";

// if (Boolean(check) == false) {
//   console.log(invalid);
// } else {
//   console.log(valid);
// }

// 3)
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }
//   console.log(i);
// }

// 4)
// let numbers = [1, 2, 3, 4, 5];
// let evenNumbers = numbers.filter((num) => num % 2 === 0);
// console.log(evenNumbers);

// 5)
// let array1 = [1, 2, 3];
// let array2 = [4, 5, 6];
// lrt mergedArray = [...array1, ...array2];
// console.log(mergedArray);

// 6)
// function getDay(numOfDay) {
//   switch (numOfDay) {
//     case 1:
//       return "Sunday";
//     case 2:
//       return "Monday";
//     case 3:
//       return "Tuesday";
//     case 4:
//       return "Wednesday";
//     case 5:
//       return "Thursday";
//     case 6:
//       return "Friday";
//     case 7:
//       return "Saturday";
//     default:
//       return "Invalid day number";
//   }
// }
// console.log(getDay(3));

// 7)
// let strings = ["a", "ab", "abc"];
// let lengthOfStr = strings.map((str) => str.length);
// console.log(lengthOfStr);

// 8)
// function checkDivisibility(num) {
//   if (num % 3 === 0 && num % 5 === 0) {
//     return "Divisible by both";
//   } else {
//     return "Not divisible by both";
//   }
// }
// console.log(checkDivisibility(9));

// 9)
// let square = num => num * num;
// console.log(square(3));

// 10)
// let person = { name: 'Abdollah', age: 19 };
// function inputForPerson({ name, age }) {
//     return `${name} is ${age} years old`;
//   }
//   console.log(inputForPerson(person));

// 11)
// function sum(...numbers) {
//   let total = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     total += numbers[i];
//   }
//   return total;
// }
// console.log(sum(1, 2, 3, 4, 5));

// 12)
// function getSuccessMessage() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }
// getSuccessMessage().then((msg) => {
//   console.log(msg);
// });

// 13)
// function findLargestNum(arr) {
//     let max = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//       if (arr[i] > max) {
//         max = arr[i];
//       }
//     }
//     return max;
//   }
//   console.log(findLargestNum([1, 3, 7, 2, 4]));

// 14)
// function getObjKeys(obj) {
//   return Object.keys(obj);
// }
// let person = { name: "Abdollah", age: 19 };
// console.log(getObjKeys(person));

// 15)
// function splitString(str) {
//   return str.split(" ");
// }
// let sentence = "ana esmy abdollah";
// console.log(splitString(sentence));

// Essay Questions:-

// 1) you cant use break; in foreach but you can in forof , foreach runs asyncronous but forof don't.

// 2) (i)hoisting: it moves declaration to the top of their scope, it is a default javascript behavior, something like this 
// var a = 5; turns to this var a; and then under it comes a = 5;
// (ii)TDZ:  is the time between the start of the block and the point where the variable is declared.

// 3) == checks for value only while === checks for value and type.

// 4) the code runs in try first until it finds an error and then goes to the catch.

// 5) (i)Conversion; is when you manually convert a value from one type to another using functions, something like this
// let str = "19";
// let num = Number(str); 
// console.log(num);  
// (ii)Coercion: is when JavaScript automatically converts types for you when evaluating expressions, somrthing like this
// let result = "1" + 2;
// console.log(result); 
// here the o/p is 12
// let result = "1" - 2;
// console.log(result); 
// while here the o/p is -1 because the first code it made it as a concatination and the second time as a operation.
 



