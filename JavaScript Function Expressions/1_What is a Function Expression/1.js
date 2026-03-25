


// After a function expression has been stored in a variable, the variable can be used as a function:




const fun=function(){
    console.log("Hello");
}

let fun2=fun;
fun2();
fun();
console.log(fun);
console.log(fun2);