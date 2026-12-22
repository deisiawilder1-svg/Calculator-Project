const display = document.getElementById("display");
const buttons = document.querySelectorAll(".button");

let currentInput = "";
let operator = null;
let firstValue = null;
let resetNext = false;

function clearCalculator() {
  currentInput = "";
  operator = null;
  firstValue = null;
  resetNext = false;
  display.textContent = "0";
}

function calculatorResult() {
  const secondValue = parseFloat(currentInput);

  switch (operator) {
    case "+":
      return firstValue + secondValue;
    case "-":
      return firstValue - secondValue;
    case "*":
      return firstValue * secondValue;
    case "/":
      return firstValue / secondValue;
    default:
      throw new Error("Unknown operator");
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const buttonValue = button.textContent;

    if (button.classList.contains("clear")) {
      clearCalculator();
      return;
    }

    if (resetNext) {
      currentInput = "";
      resetNext = false;
    }

    if ((buttonValue >= "0" && buttonValue <= "9") || buttonValue === ".") {
      if (buttonValue === "." && currentInput.includes(".")) {
        return;
      }

      currentInput += buttonValue;
      display.textContent = currentInput;
    } else if (buttonValue === "=") {
      if (operator && firstValue !== null && currentInput !== "") {
        try {
          currentInput = String(calculatorResult());
          display.textContent = currentInput;
          firstValue = null;
          operator = null;
        } catch (error) {
          display.textContent = "Error";
        }
      }
      resetNext = true;
    } else {
      if (!operator && currentInput !== "") {
        firstValue = parseFloat(currentInput);
        currentInput = "";
        operator = buttonValue;
      } else if (operator && currentInput !== "") {
        try {
          firstValue = calculatorResult();
          operator = buttonValue;
          display.textContent = firstValue;
          currentInput = "";
        } catch (error) {
          display.textContent = "Error";
          firstValue = null;
          operator = null;
        }
      }
    }
  });
});

function calculatorResult() {
  let secondValue = parseFloat(currentInput);
  if (operator === "/" && secondValue === 0) {
    throw new Error("Division by zero");
  }

  switch (operator) {
    case "+":
      return firstValue + secondValue;
    case "-":
      return firstValue - secondValue;
    case "*":
      return firstValue * secondValue;
    case "/":
      return firstValue / secondValue;
    default:
      throw new Error("Invalid operation");
  }
}
