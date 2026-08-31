const crypto = require("crypto");
console.log("----- Dice Roller -----");

function rollDice() {
    const randomnumber = crypto.randomInt(1, 7); 
    return randomnumber;
}

for (let i = 1; i <= 5; i++) {
    const result = rollDice();
    console.log(`Roll ${i}: ${result}`);
}