// Function expressions are not hoisted

// let result = add(2, 3);
// console.log(result);  // Uncaught ReferenceError: Cannot access 'add' before initialization

const add = function(a, b){
    return a + b;
}

console.log(add(2, 3));