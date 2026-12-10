const myname = "surajbhan"
const repoCount = "100"

//console.log(myname + repoCount + "value");
//console.log('hello my name ${name} is surajbhan');

//console.log(`Hello my name is ${myname} and my repo count is ${repoCount}`);
const gameName = new String(`SuraJ-hc-com`)

// to find charter to index use (variable[]);
//console.log(gameName[0]);

//to convert the string into upper/lower use (variable.toUpperCase());
//console.log(gameName.toLowerCase());

//to find index to character use (varible.charAt(index));
//console.log(gameName.charAt(2));

//to find the character to index use (varible.indexOf('A'));
//console.log(gameName.indexOf('C'));

const newString = gameName.substring(0,4)
//console.log(newString);

const anotherString = gameName.slice(3,4)
//console.log(anotherString);

const newStringOne = "  surajbhan  "
// console.log(newStringOne);
// console.log(newStringOne.trim());

const url = "https://www%20youtube.com/"
//console.log(url.replace('%20','-'));

//console.log(url.includes('4'));

//console.log(gameName.split('a'));

let str = "suraj-bhan-sahu"
console.log(str.startsWith("sur"));