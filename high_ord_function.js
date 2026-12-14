function makeTea(typeOfTea) {
  return "makeTea " + typeOfTea;
}

function processTeaOrder(teaFunction) {
  return teaFunction("earl grey");
}

const hello = processTeaOrder(makeTea);
// console.log(hello);

function func1(teaTYpe) {
  return "making " + teaTYpe;
}

function createTeaMaker(tea) {
  return function (teaTYpe) {
    return "making " + teaTYpe;
  };
}

let teaMaker = createTeaMaker("green tea");

console.log(teaMaker("green tea"));
 