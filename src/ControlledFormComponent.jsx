import { useState, useRef } from "react";
// Controlled Component
const ControlledInput = () => {
  const [value, setValue] = useState("");
  return (
    <>
      <h3>Controlled Input</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Current Value: {value}</p>
    </>
  );
};
export default ControlledInput;