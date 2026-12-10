// primitive
// 7 types ; string, number , Boolean, Null, Undefined , symbol, BigInt 

const { useImperativeHandle } = require("react")

const score = 100
const scorevalue = 100.3

const isLoggedIn = false
const outSideTemp = null

// console.log(isLoggedIn);
// console.log(outSideTemp);

const id = Symbol('123')
const anotherId = Symbol('123')

//console.log(id);
//console.log(anotherId);

//console.log( id === anotherId);

const BigNumber = 12412123123123122n
//console.log(typeof BigNumber);

// reference (no permitive)
// array , object, functions

const heros = ["hanuman" , "shaktiman", "nagraj"]
let myObj = {
    name: " surajbhan",
    age: 18
}
//console.log(heros);
//console.log(myObj);

let myFunction = function(){
    console.log("hello world");
}
//console.log(myFunction());

//console.log(typeof anotherId);

// link :
//stack (primitive), heap (non-primitive)


//**** stack *****
let myYoutubename = "surajbhan"
let anotherName = myYoutubename
anotherName = "chaiorcode"


 //console.log(anotherName);
 //console.log(myYoutubename);

 //*** heap ****

 let userOne = {
    email: "user@goole.com",
    upi: "user@ybl"
 }
 let userTwo = userOne
 userTwo.email = "surajbhan@gmail.com"

 console.log(userOne.email);
 console.log(userTwo.email);


