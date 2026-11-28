// Name: Cyven John J. Pastrana
// Section: IV-BSIT A
// Activity: N2 - Modular Calculator
// Date: Nov. 22, 2026

const path = require("path");
const calculator = require("./operations");
const formatResult = require("./formatter");

function main() {
    const operation = process.argv[2];
    const inputs = process.argv.slice(3);

    // Show how to use the calculator if no operation was entered.
    if (!operation) {
        const fileName = path.basename(__filename);
        console.log(`Example: node ${fileName} add 12 8`);
        return;
    }

    const choices = ["add", "subtract", "multiply", "divide", "average"];

    if (!choices.includes(operation)) {
        console.log(`Error: Unknown operation "${operation}".`);
        return;
    }

    // Average accepts one or more numbers. The other operations need two.
    if (operation === "average" && inputs.length === 0) {
        console.log("Error: Enter at least one number for average.");
        return;
    }

    if (operation !== "average" && inputs.length !== 2) {
        console.log("Error: Enter exactly two numbers.");
        return;
    }

    // CMD gives us text, so convert each input to a number.
    const numbers = [];

    for (const input of inputs) {
        const number = Number(input);

        if (input.trim() === "" || !Number.isFinite(number)) {
            console.log("Error: Please enter valid numbers.");
            return;
        }

        numbers.push(number);
    }

    const a = numbers[0];
    const b = numbers[1];
    let result;
    let symbol;

    try {
        switch (operation) {
            case "add":
                result = calculator.add(a, b);
                symbol = "+";
                break;

            case "subtract":
                result = calculator.subtract(a, b);
                symbol = "-";
                break;

            case "multiply":
                result = calculator.multiply(a, b);
                symbol = "*";
                break;

            case "divide":
                result = calculator.divide(a, b);
                symbol = "/";
                break;

            case "average":
                result = calculator.average(numbers);
                symbol = "average";
                break;
        }

        console.log(formatResult(numbers, symbol, result));
    } catch (error) {
        console.log("Error: " + error.message);
    }
}

main();