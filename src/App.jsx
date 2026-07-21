import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { evaluateExp } from "./utils/Calculator";
import "./App.css";

function App() {
  const [value, setValue] = useState("0");

  function handleClick(btnValue) {
    if (btnValue === "=") {
      const result = evaluateExp(value);
      setValue(result);
    } else if (btnValue === "DEL") {
      let val = value;
      val = val.slice(0, -1);
      setValue(val ? val : "0");
    } else if (btnValue === "C") {
      setValue("0");
    } else {
      setValue(
        value === "0" || value === "syntax error..."
          ? btnValue
          : (prev) => prev + btnValue
      );
    }
  }

  return (
    <>
      <div className="container">
        <Display value={value} />
        <Keypad onBtnClick={handleClick} />
      </div>
    </>
  );
}
export default App;
