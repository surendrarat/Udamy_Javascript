// i learn that how prototypes are work and see the basic of how it
// how prototypes are used by other datatypes or collect all the property of one datatype to other datatypes

// use older version of creating and managing the prototypes

let computer={
  cpu:12,
  memory:8,
  OS:" window"
};

let dell ={
  screen:"HD",
    __proto__:computer
};

let tomHardware={};
// console.log(`dell` , dell.__proto__);

// best and another way to doing the explicit prototype

let genericCar={
  tyres:4,
  engin_condition:"good"
}

let tesla={
  driver:"AI",
};

Object.setPrototypeOf(tesla,genericCar)

console.log(`tesla`, Object.getPrototypeOf(tesla))