// Object -> is the collection of different types of data

const address={
name: "suru",
age: 43,
"last name" :"rath",
isloggin:true
};

// object are mutable we change it's values because it act like variable
// but we can't change it's memory address name 
address.name="Raj";
address.village="rajpura";

console.log( typeof address);
console.log(address.age);
console.log(address);
console.log(address["last name"]);


let today=new Date();
console.log(today);


// Array - store the values by the help of index which is start form 0
let item=["mobile" , true, 43433433, "semli" ,null];

console.log(item);
item[5]="dev";
console.log(item);

console.log(item[3]);

// type conversion -> javascript is the implicit type conversion language which is automatically

console.log(35+"43");//it convert number into string add marg both of them
console.log("4"+5);


console.log(Number("4") +3); //explicit type conversion 

console.log(undefined+43); // not a number
console.log( typeof Number(NaN)+43)
 // NaN - not a number
 
 console.log(true+3);
 