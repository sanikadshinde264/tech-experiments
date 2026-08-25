import { useState } from "react";
import "./App.css";

export default function App() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [resetDisplay, setResetDisplay] = useState(false);

  const handleNumber = (number) => {
    if (display === "Error" || resetDisplay) {
      setDisplay(number);
      setResetDisplay(false);
      return;
    }

    setDisplay(display === "0" ? number : display + number);
  };

  const handleOperator = (nextOperator) => {
    const current = Number(display);

    if (previous !== null && operator && !resetDisplay) {
      const result = calculate(previous, current, operator);
      setDisplay(String(result));
      setPrevious(result);
    } else {
      setPrevious(current);
    }

    setOperator(nextOperator);
    setResetDisplay(true);
  };

  const calculate = (first, second, op) => {
    switch (op) {
      case "+":
        return first + second;
      case "-":
        return first - second;
      case "*":
        return first * second;
      case "/":
        return second === 0 ? "Error" : first / second;
      default:
        return second;
    }
  };

  const handleEquals = () => {
    if (previous === null || operator === null) return;

    const result = calculate(previous, Number(display), operator);

    setDisplay(String(result));
    setPrevious(null);
    setOperator(null);
    setResetDisplay(true);
  };

  const clearCalculator = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setResetDisplay(false);
  };

  return (
    <div className="app">
      <div className="calculator">
        <div className="header">
          <span>Calculator</span>
          <span className="dot"></span>
        </div>

        <div className="display">
          <span>{display}</span>
        </div>

        <div className="calculator-body">
          <div className="number-section">
            <button className="clear" onClick={clearCalculator}>
              AC
            </button>

            <button onClick={() => handleNumber("7")}>7</button>
            <button onClick={() => handleNumber("8")}>8</button>
            <button onClick={() => handleNumber("9")}>9</button>

            <button onClick={() => handleNumber("4")}>4</button>
            <button onClick={() => handleNumber("5")}>5</button>
            <button onClick={() => handleNumber("6")}>6</button>

            <button onClick={() => handleNumber("1")}>1</button>
            <button onClick={() => handleNumber("2")}>2</button>
            <button onClick={() => handleNumber("3")}>3</button>

            <button className="zero" onClick={() => handleNumber("0")}>
              0
            </button>
          </div>

          <div className="operator-section">
            <button
              className="operator"
              onClick={() => handleOperator("/")}
            >
              ÷
            </button>

            <button
              className="operator"
              onClick={() => handleOperator("*")}
            >
              ×
            </button>

            <button
              className="operator"
              onClick={() => handleOperator("-")}
            >
              −
            </button>

            <button
              className="operator"
              onClick={() => handleOperator("+")}
            >
              +
            </button>

            <button className="equals" onClick={handleEquals}>
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}