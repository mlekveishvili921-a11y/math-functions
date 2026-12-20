const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

const divide = (a, b) => {
    if (b === 0) {
        return null;
    }

    return a / b;
};

const getAverage = (a, b) => divide(add(a, b), 2);

function printResult(label, value) {
    if (value === null) {
        console.log(`${label} → ნულზე გაყოფა არ შეიძლება`);
        return;
    }

    console.log(`${label} = ${value}`);
}

printResult('8 + 2', add(8, 2));
printResult('8 - 2', subtract(8, 2));
printResult('8 × 2', multiply(8, 2));
printResult('8 ÷ 2', divide(8, 2));
printResult('8 ÷ 0', divide(8, 0));
printResult('8-ისა და 2-ის საშუალო', getAverage(8, 2));