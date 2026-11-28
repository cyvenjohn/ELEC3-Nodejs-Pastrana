
function formatResult(numbers, symbol, result) {
    if (symbol === "average") {
        return `Average of ${numbers.join(", ")} = ${result}`;
    }

    return `${numbers[0]} ${symbol} ${numbers[1]} = ${result}`;
}

module.exports = formatResult;