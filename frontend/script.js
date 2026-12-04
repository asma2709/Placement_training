console.log("Hello, World!");


//Callback function
// function greet(name,callback) {
//     console.log("Hello"+ name);
//     callback();
// }

// function sayBye(){
//     console.log("Good Bye");
// }

// greet("Shree", sayBye);


//Promise
// const myPromise = new Promise((resolve,reject) =>{
//     let success = true;
//     if(success){
//         resolve("Task complted");
//     }
//     else{
//         reject("Task failed");
//     }
// });

//Handling a Promise using .then()

// const myPromise = new Promise((resolve,reject) =>{
//     resolve("Data fetched successfully");
// });

// myPromise.then((data) =>{
//     console.log(data);
//     });

//Handling error using .catch()

// const myPromise = new Promise((resolve,reject) =>{
//     reject("Data fetch failed");
// });

// myPromise.then((data) =>{
//     console.log(data);
// }).catch((error) =>{
//     console.error(error);
// });

// async function add(){
//     return 5 + 10;
// }

// add().then((result) =>{
//     console.log(result);
// });

function getData(){
    return new Promise((resolve,reject) =>{
        reject("Not able to fetch data")
});

}

async function fetchData(){
    try{
        const data = await getData();
        console.log(data);
    }
    catch(error){
        console.error("Error:", error);
    }
}

fetchData();