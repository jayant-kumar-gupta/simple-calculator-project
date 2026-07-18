const numbers = document.querySelectorAll(".btn-num");
const operators = document.querySelectorAll(".btn-operator");
const display = document.getElementById("display");
const clear = document.getElementById("clear");
const equalto = document.getElementById("btn-equals");
const backspace = document.getElementById("backspace");


let currentInput = "";
// Number is pressed
numbers.forEach(button => {
    button.addEventListener("click", () => {
        currentInput += button.textContent;
        updateDisplay();
    });
});

let firstValue = 0;
let operator;

// Operator is pressed
for (let i = 0; i < operators.length; i++) {
    operators[i].addEventListener("click", () => {
        if (operator) {  // When operator is pressed to calculate continuosly
            secondValue = Number(currentInput);
            result = calculate(firstValue, operator, secondValue);
            operator = operators[i].textContent;
            firstValue = result;
            currentInput = "";
            updateDisplay();
        } else {         // When the user is calculating initially / operator is pressed for first time.
            firstValue = Number(currentInput);
            operator = operators[i].textContent;
            currentInput = "";
            updateDisplay();
        }
    });
}


// Clear is pressed
clear.addEventListener("click", () => {
    currentInput = "";
    firstValue = 0;
    operator = undefined;
    updateDisplay();
});



let result = 0;
let secondValue = 0;

// Equal is pressed
equalto.addEventListener("click", () => {
    if (operator === "%" && currentInput === "") {
        result = calculate(firstValue, operator);
        operator = undefined;
        currentInput = String(result);
        updateDisplay();
        return;
    }


    secondValue = Number(currentInput);
    result = calculate(firstValue, operator, secondValue);
    operator = undefined;
    currentInput = String(result);
    updateDisplay();
});


function updateDisplay() {
    if (operator && currentInput === "") {
        display.textContent = `${firstValue}${operator} `;
    } else if (operator) {
        display.textContent = `${firstValue}${operator}${currentInput}`;
    } else {
        display.textContent = currentInput;
    }


}

function calculate(firstValue, operator, secondValue = undefined) {
    switch (operator) {
        case "+":
            return firstValue + secondValue;
        case "-":
            return firstValue - secondValue;
        case "x":
            return parseFloat(firstValue * secondValue);
        case "÷":
            return parseFloat(firstValue / secondValue);
        case "%":
            if (secondValue === undefined) {
                return parseFloat(firstValue / 100);
            } else {
                return parseFloat(secondValue / 100 * firstValue);
            }
    }
}

backspace.addEventListener("click", () => {
    if (operator && currentInput === "") {
        // delete the operator that is currently shown
        operator = undefined;
        currentInput = String(firstValue);
        firstValue = 0;
    } else if (currentInput.length > 0) {
        // delete the last digit of the current entry
        currentInput = currentInput.slice(0, -1);
    }

    updateDisplay();
});


// Logic Yet to be implemented: Keyboard functionality.