function make_Tea(typeOfTea){
return "making  " +typeOfTea +";";
}

let teaOrder=make_Tea("green tea");
// console.log(teaOrder); 

// second challenge on function to learn
function orderTea(teaType){
    function confirmOrder(){
      return `Order confirmed for chai`;
    }
   return   confirmOrder();
}
 let maket=orderTea("hello")

console.log(maket);

//