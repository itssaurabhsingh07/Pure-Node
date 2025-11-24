const mymodule = require("./module"); // or the correct filename

console.log(mymodule.add(50, 10));
console.log(mymodule.subtract(50, 10));
console.log(mymodule.multiply(50, 10));
console.log(mymodule.divide(50, 10));

try {
    console.log("Try to dividing by Zero")
    let result =mymodule.divide(0,10)
    console.log("Result",result)
} catch (error) {
    console.log("Errror",error.message)
}
