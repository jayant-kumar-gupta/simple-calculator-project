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
        case "*":
            return parseFloat(firstValue * secondValue);
        case "/":
            return parseFloat(firstValue / secondValue);
        case "%":
            if (secondValue === undefined) {
                return parseFloat(firstValue / 100);
            } else {
                return parseFloat(secondValue / 100 * firstValue);
            }
    }
}

// Backspace is pressed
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


// Keyboard functionality

document.addEventListener("keydown", (event) => {
    // Detecting Numbers
    if (["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."].includes(event.key)) {
        currentInput += event.key;
        updateDisplay();
    }
    //Detecting operators
    else if (["+", "-", '*', "/", "%"].includes(event.key)) {
        if (operator) {  // When operator is pressed to calculate continuosly
            secondValue = Number(currentInput);
            result = calculate(firstValue, operator, secondValue);
            operator = event.key;
            firstValue = result;
            currentInput = "";
            updateDisplay();
        } else {         // When the user is calculating initially / operator is pressed for first time.
            firstValue = Number(currentInput);
            operator = event.key;
            currentInput = "";
            updateDisplay();
        }
    }
    // Detecting Backspace
    else if (event.key === "Backspace") {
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
    }
    // Detecting Clear Button
    else if (event.key === "Escape") {
        currentInput = "";
        firstValue = 0;
        operator = undefined;
        updateDisplay();
    }
    // Detecting Equal to
    else if (event.key === "Enter") {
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
    }
    // Handling Error
    else{
        display.textContent = "Error";
    }
});