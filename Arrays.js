// first challenge

const teaflavers=["green tea" , "black tea" , "oolong tea"];

let firstTea=teaflavers[0];

console.log(firstTea);

//second challenge

let cities= new Array("London" , "Tokyo" , "paris", "New york");

let favoriteCity =cities[2];
console.log(favoriteCity);


// third challenge

let teaTypes=["herbal tea" , "white tea" , "masala chai"];

teaTypes[1]="jasmine tea";

console.log(teaTypes);

//forth challenge
const citiesvisited=["Mumbai" , "sydney"]
citiesvisited.push("Berlin");

console.log(citiesvisited);

// fifth challenge
let teaOrder=["chai" , "iced tea" ,"matcha" ,"earl grey"]

let lastOrder=teaOrder.pop();

console.log(lastOrder);

// sixty challenge
const popularTeas=["green tea" , "oolong tea" ,"chai"];
let softCopy=popularTeas;

// if i make some change in popularTeas it is also effect the softCopy because both are reference same memory location 
popularTeas.push("gander tea");

console.log(softCopy);

//seventh challenge
const topCities=["Berlin" , "Singapore" , "New York"];

const hardCopyCities=[...topCities];

topCities.pop();
console.log(hardCopyCities);


// 8 challenge
let europeanCities=["paris" , "Rome"];
let asincities=["Tokyo" ,"Bangkok"];

// normal and not useful method let worldCities=[europeanCities,asincities];

let worldCities=europeanCities.concat(asincities);

console.log(worldCities);


const cityBucketList=[
  "Kyoto" , "london","capetown" , "vancouver"
];

let isLondonInList=cityBucketList.indexOf("london");
console.log(isLondonInList);






