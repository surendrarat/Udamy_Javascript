// 1 challenge

let teas=["black tea" , "green tea" , "chai" , "oolong tea","kashmiri tea"];

let selectedTea=[];

for (let i = 0; i < teas.length; i++) {
  if (teas[i]==="chai") {
    break;
  }
  selectedTea.push(teas[i]);
}
// console.log(selectedTea);

// 2 challenge

// for (const element of object) {
//   this loop mostly apply on array and object and track every element like for loop;
// }

let nums=[1,2,3,4,5,6];
const numbers=[];

for (const num of nums) {
  if (num===5) {
    break;
  }
  numbers.push(num);
}
console.log(numbers);

// for in loop
let citiesPopulation ={
  London:8900000,
  "New york": 8300033,
  Berlin:5433000,
  paris:2200003
};
let cityNewPopulations={};

for (const city in citiesPopulation) {
 
  if(city=="Berlin"){
  break;
  }
  cityNewPopulations[city]=citiesPopulation[city]
}

console.log(cityNewPopulations);


let teaCollection=["earl grey","green tea" ,"chai","oolong tea"];
let availableTeas=[];

teaCollection.forEach(function(tea) {
if(tea==="chai"){
  return;
}
availableTeas.push(tea);
});
console.log(availableTeas);


// challenge 9 
let myArray=[2,5,7,9];
let doubledNumbers=[];

for (let i = 0; i < myArray.length; i++) {
  if (myArray[i]==7) {
    continue;
  }
 
  doubledNumbers.push(myArray[i]*2);
}
console.log(doubledNumbers);

/*
Use a "for-of" loop to iterate through the array
["chai","green tea" ,"black tea" ,"jasmine tea" ,"herbal tea" ]
and stop when the length of the corrent tea name is 
greater then 10.
store the teas iterated over in an array named 'shortTeas'.
*/

let myChai=["chai" ,"green tea" ,"black tea" , "jasmine tea", "herbal  tea"];
let shortTeas=[];

for (const chaiType of myChai) {
  if (chaiType.length>=10) {
    continue;
  }
  shortTeas.push(chaiType);
}
console.log(shortTeas);

