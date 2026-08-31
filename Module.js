// reusing custom module

const isEven = require('./isEven');

console.log("----- Custom Module Example -----");

const number = [10, 15, 20, 25, 30];

number.forEach((number) => {
    if (isEven(number)) {
        console.log(`${number} is even`);
    } else {
        console.log(`${number} is odd`);
    }
});
