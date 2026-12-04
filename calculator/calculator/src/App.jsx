
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("0");
  const [expression, setExpression] = useState("");

  const buttons = [
    "AC", "DEL", "%", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "00", "0", ".", "="
  ];

  const handleClick = (value) => {
    if (value === "AC") {
      setInput("0");
      setExpression("");
      return;
    }

    if (value === "DEL") {
      setInput((prev) => prev.length > 1 ? prev.slice(0, -1) : "0");
      return;
    }

    if (value === "=") {
      try {
        const result = Function(
          `"use strict"; return (${input.replace(/×/g, "*").replace(/÷/g, "/")})`
        )();

        if (!Number.isFinite(result)) {
          setExpression("Invalid calculation");
          return;
        }

        setExpression(input + " =");
        setInput(String(Number(result.toPrecision(12))));
      } catch {
        setExpression("Invalid expression");
      }
      return;
    }

    if (value === "%") {
      try {
        const result = Number(input) / 100;
        setInput(String(result));
      } catch {
        setInput("0");
      }
      return;
    }

    if (input === "0" && !["+", "-", "×", "÷", "."].includes(value)) {
      setInput(value);
    } else {
      setInput((prev) => prev + value);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;

      if (/^[0-9.]$/.test(key)) handleClick(key);
      else if (key === "+") handleClick("+");
      else if (key === "-") handleClick("-");
      else if (key === "*") handleClick("×");
      else if (key === "/") {
        e.preventDefault();
        handleClick("÷");
      }
      else if (key === "Enter" || key === "=") handleClick("=");
      else if (key === "Backspace") handleClick("DEL");
      else if (key === "Escape") handleClick("AC");
      else if (key === "%") handleClick("%");
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input]);

  return (
    <div className="app-container">
      <div className="calculator">

        <div className="header">
          <div>
            <h1>Calculator</h1>
            <p>Smart & Simple Calculations</p>
          </div>
          <div className="status-dot"></div>
        </div>

        <div className="display">
          <div className="expression">{expression}</div>
          <div className="result">{input}</div>
        </div>

        <div className="button-grid">
          {buttons.map((btn, index) => (
            <button
              key={index}
              className={`
                calc-button
                ${["AC", "DEL", "%"].includes(btn) ? "utility" : ""}
                ${["÷", "×", "-", "+"].includes(btn) ? "operator" : ""}
                ${btn === "=" ? "equal" : ""}
              `}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="footer">
          <span>Designed with React</span>
          <span>⌨ Keyboard supported</span>
        </div>

      </div>
    </div>
  );
}

export default App;
