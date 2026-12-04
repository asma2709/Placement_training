console.log("Hello, this is my Task!");


//callback function - a function that is passed as an argument to another function and is executed after the completion of that function

function greet(name, callback){
    console.log("Hello " +name);
    callback();
}

function saybye(){
    console.log("Goodbye");

}

greet("prasad",saybye);

///-----------------------------------------

const myPromise3 = new Promise((resolve, reject) => {
    reject("Promise rejected with an error 1.");
});

myPromise3.then((result) =>{
    console.log(result);
}).catch((error) =>{
    console.log(error);
});

//promise - an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

const myPromise = new Promise((resolve, reject) => {
    let success = true; // Change this to false to simulate an error
    if(success){
        resolve("Promise resolved successfully!");
    }
    else{
        reject("Promise rejected with an error.");
    }
});


const myPromise2 = new Promise((resolve, reject) => {
    resolve("Promise resolved successfully!");
});
myPromise2.then((result) =>{
    console.log(result);
});



async function myAsyncFunction() {
    return "Hello, this is my async function!";
}
myAsyncFunction().then((result) => {
    console.log(result);
    });


async function add(){
    return 10+20;
}

add().then((result) => {
    console.log("sum: " + result);
    });


//async and await - keywords that allow us to write asynchronous code in a synchronous manner
function getData() {
    return new Promise((resolve, reject) => {
        reject("Error: Data not found");
    });
}
async function fetchData() {
    try {
        const result = await getData();
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}
fetchData();



