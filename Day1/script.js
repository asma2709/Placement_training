function showMyMessage() {
    var a=10;
    var b=20;
    console.log("Hello, this is my message!");
    console.log("sum of a and b is: " + (a + b));
}
let a=10;
var b=20;
var b=50;
//we can reassign and change the value of a and b but we cannot change the value of c because it is a constant variable
// javascript is a dyanamic programming language which means we can change the value of a variable at runtime.
// it will atumatically change the data type of the variable based on the value assigned to it.
console.log("value of b is: " + b);
//let a=100;
// we caannot redeclare a variable with the same name in the same scope when using let or const, but we can reassign it.
const c=30;
//c=90;-> causes an error because we cannot reassign a constant variable.
console.log("value of c is: " + c);
//data types in javascript 
//1.premitive data types: number, string, boolean, null, undefined, symbol,bigint
//2.non-premitive data types: object, array, function


//1.number 
let A=40.0;
let B=90;
console.log("sum of A and B is: " + (A + B));

//2.string
let str1="Hello";
let str2='World';
let str3=`welcome to javascript`;
console.log("str1: " + str1);
console.log(typeof str2);

//3.boolean
let isTrue=true;
let isFalse=false;
console.log("isTrue: " + isTrue);
console.log("isFalse: " + isFalse);
console.log(typeof isTrue);

//4.null
let myVar=null;
console.log("myVar: " + myVar);
console.log(typeof myVar); // returns object because null is considered as an object in javascript
let isvalid=null;
let age=17;
if(age>=18){
    isvalid=true;
}
console.log(+isvalid);
//5.undefined
let myVar2;
console.log("myVar2: " + myVar2);
console.log(typeof myVar2); // returns undefined because myVar2 is not assigned any value

//6.symbol
let mySymbol=Symbol('mySymbol');
console.log("mySymbol: " + mySymbol.toString());

//7.bigint
let myBigInt=9007199254740991n;
console.log("myBigInt: " + myBigInt);

//non-premitive data types

//1.object
let person={
    name:"John",
    age:30,
    isstudent:false,
    collleges:"Sri Eshwar College of Engineering",
    address:{
        city:"Coimbatore",
        state:"Tamil Nadu",
    },
    contactNumbers:[1234567890,9876543210],

};
console.log(person.name);
console.log(person);
//edit the value of the object
person.name="kathija";
console.log(person.name);
//delete the value of the object
delete person.age;
console.log(person);
// const object can be modified but cannot be reassigned to a new object
//example of object with const
const student={
    name:"Alice",
    age:20,
};
console.log(student);
//student={name:"Bob",age:25}; //causes an error because we cannot reassign a const object
//but we can modify the properties of the const object
student.name="Bob";
console.log(student);

//2.Array
const numbers=[1,2,3,4,5];
let cage=new Array();
for (let i=0;i<numbers.length;i++){
    console.log(numbers[i]);
}

//built-in methods of array

//9.join() - joins all elements of the array into a string
//10.concat() - merges two or more arrays into a new array
//13.map() - creates a new array with the results of calling a provided function on every element in the array
//14.filter() - creates a new array with all elements that pass the test implemented by the provided function
//15.reduce() - applies a function against an accumulator and each element in the array to reduce it to a single value
//16.find() - returns the value of the first element in the array that satisfies the provided testing function
//17.findIndex() - returns the index of the first element in the array that satisfies the provided testing function
//18.every() - tests whether all elements in the array pass the test implemented by the provided function
//19.some() - tests whether at least one element in the array passes the test implemented by the provided function
//20.forEach() - executes a provided function once for each array element
//21.flat() - creates a new array with all sub-array elements concatenated into it recursively up to the specified depth
//22.flatMap() - first maps each element using a mapping function, then flattens the result into a new array
//23.fill() - fills all the elements of an array from a start index to an end index with a static value
//24.copyWithin() - shallow copies part of an array to another location in the same array and returns it without modifying its length
//25.entries() - returns a new Array Iterator object that contains the key/value pairs for each index in the array

//1.push() - adds an element to the end of the array
numbers.push(6);
console.log(numbers);

//2.pop() - removes the last element from the array
numbers.pop();
console.log(numbers);

//3.shift() - removes the first element from the array
numbers.shift();
console.log(numbers);

//4.unshift() - adds an element to the beginning of the array
numbers.unshift(0);
console.log(numbers);

//5.splice() - adds or removes elements from the array
numbers.splice(2,1); //removes 1 element at index 2
console.log(numbers);

//6.slice() - returns a shallow copy of a portion of the array
numbers.slice(2,4); //returns elements from index 2 to 4
console.log(numbers);

//8.includes() - returns true if the specified element is found in the array
console.log(numbers.includes(3)); //returns true if 3 is found in the array

//12.sort() - sorts the elements of the array in place and returns the sorted array
numbers.sort(); //sorts the array in ascending order
console.log(numbers);

//11.reverse() - reverses the order of the elements in the array
numbers.reverse(); //reverses the array
console.log(numbers);

//7.indexOf() - returns the first index of the specified element in the array
console.log(numbers.indexOf(2)); //returns the index of 2 in the array

//without return statement and without parameters
function myFunction() {
    console.log("Hello, this is my function!");
}

myFunction();

//with return statement and with parameters
function addition(a,b){
    return a+b;
}

let result=addition(10,20);
console.log("sum" + result);

//function with parameters and without return statement
function calling_name(name){
    console.log("Hello, " + name + "!");
}

let n="John";
calling_name(n);
calling_name("Dhanushree");
calling_name("Asma");
calling_name("gowshalya");

//arrow function - function expression that allows us to write shorter syntax for functions(unamed functions)
const multiply=(a,b)=>{
    return a*b;
}
console.log("product: " + multiply(10,20));

const person_name=(name)=>{
    return "Hello, " + name + "!";
}
console.log(person_name("John"));

//callback function - a function that is passed as an argument to another function and is executed after the completion of that function
function greet(name, callback) {
    console.log("Hello, " + name + "!");
    callback();
}
//we can use any variable name for the callback function but it is a good practice to use the name callback for better readability
function sayGoodbye() {
    console.log("Goodbye!");
}

greet("John", sayGoodbye);

//synchronous function - a function that is executed after the completion of another function
function synchronousFunction() {
    console.log("Task 1 completed");
    console.log("Task 2 completed");
    console.log("Task 3 completed");
}

synchronousFunction();

//asynchronous function - a function that is executed without waiting for the completion of another function
function asynchronousFunction() {
    setTimeout(function() {
        console.log("Task 1 completed");
    }, 2000);
    console.log("Task 2 completed");
    console.log("Task 3 completed");
}

asynchronousFunction();