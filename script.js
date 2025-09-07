let displayValue = '';
let currentOperation = null;
let firstOperand = null;

function appendNumber(number) {
    displayValue += number;
    updateDisplay();
}

function setOperation(operation) {
    if (displayValue === '') return;
    firstOperand = parseFloat(displayValue);
    currentOperation = operation;
    displayValue = '';
    updateDisplay();
}

function calculate() {
    if (currentOperation === null || displayValue === '') return;

    const secondOperand = parseFloat(displayValue);

    switch (currentOperation) {
        case '+':
            displayValue = (firstOperand + secondOperand).toString();
            break;
        case '-':
            displayValue = (firstOperand - secondOperand).toString();
            break;
        case '*':
            displayValue = (firstOperand * secondOperand).toString();
            break;
        case '/':
            displayValue = secondOperand !== 0
                ? (firstOperand / secondOperand).toString()
                : "Error";
            break;
    }

    updateDisplay();
    currentOperation = null;
    firstOperand = null;
}

function clearDisplay() {
    displayValue = '';
    currentOperation = null;
    firstOperand = null;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('calc-display').value = displayValue;
}

