// CLI Calculator using process.argv

const args = process.argv.slice(2);

const operation = args[0];
const num1 = Number(args[1]);
const num2 = Number(args[2]);

console.log("----- Smart CLI Calculator -----");

if (!operation || isNaN(num1) || isNaN(num2)) {
    console.log("Usage:");
    console.log("node calculator.js add 10 5");
    console.log("node calculator.js sub 10 5");
    console.log("node calculator.js mul 10 5");
    console.log("node calculator.js div 10 5");
    process.exit();
}

let result;

switch (operation.toLowerCase()) {
    case "add":
        result = num1 + num2;
        break;

    case "sub":
        result = num1 - num2;
        break;

    case "mul":
        result = num1 * num2;
        break;

    case "div":
        if (num2 === 0) {
            console.log("Error: Cannot divide by zero.");
            process.exit();
        }
        result = num1 / num2;
        break;

    default:
        console.log("Invalid operation.");
        console.log("Use: add, sub, mul or div");
        process.exit();
}

console.log(`Operation: ${operation}`);
console.log(`Number 1: ${num1}`);
console.log(`Number 2: ${num2}`);
console.log(`Result: ${result}`);