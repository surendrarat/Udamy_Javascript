/*
//  first challenge
let num=1;
 let sum=0;

while(num<=5){
  sum=num+sum;
  num++;
}

console.log(sum); */


let a=5;
let countdown=[];
while(a>=0){
  // console.log(a)
  countdown.push(a);
  a--;
}
console.log(countdown);


// let teaCollection=[];
// let tea;

// do {
//    tea =prompt(`enter your favorite tea(type stop to finish)`);
//    if (tea!=="stop") {
//     teaCollection.push(tea);
//    }
// } while (tea!=="stop");


let i=1
let num=0;
do {
  num+=i;
  i++;
} while (i<=3);

// console.log(num);


let arr1=[2,4,6,8,10,12];
let multipliedNumber=[];


for (let i = 0; i <arr1.length; i++) {
   takeNumber=arr1[i]*2;
   multipliedNumber.push(takeNumber);
}
// console.log(multipliedNumber);


let cities=["paris","New York","Tokyo","London"];
let element;
let citiList=[];

for (let i = 0; i < cities.length; i++) {
  const element = cities[i];
    citiList.push(element);
  
}
console.log(citiList);

