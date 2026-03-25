
// Functions Stored in Variables
// Because a function expression is stored in a variable, it can be used like a value.
// This is useful when passing functions to other functions (callbacks).

// A function expression can be assigned to a variable, passed as an argument to another function, or returned from a function.






function fun(fun2){
    return fun2();
}

const add  = function(){
    return 2 + 3;
}


console.log(fun(add));