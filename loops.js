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


let teaCollection=[];
let tea;

do {
   tea =prompt(`enter your favorite tea(type stop to finish)`);
   if (tea!=="stop") {
    teaCollection.push(tea);
   }
} while (tea!=="stop");


let num=0
let total;
do {
  num=num+1;
  num++;
} while (num<=3);
total=num;
console.log(total);
