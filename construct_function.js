// hwo we create the constructor function 
// so we create the blueprint by using these constructor  function 
function Person(name ,age){

  // left hand side is variable and right hand side is parameter ;
  this.name=name;
   this.age=age;
}


function Car(make,model){
  this.make=make;
  this.model=model;
}

// this-- and new mak the internal liking which provide the ability to go ahead and access these internal variable
// this is referring to the newly created object of.
// now we create the object
let myCar=new Car("Toyota", "Camry");
console.log(myCar);


let myNewCar=new Car("Tata", "Safari");
console.log(myNewCar);


