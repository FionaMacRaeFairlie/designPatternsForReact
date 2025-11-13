import React, { useState } from "react";
// Parent Component
const Parent = ({ children }) => {
  const [value, setValue] = useState("Default Value");
  return (
    <div style={{ border: "1px solid black", padding: "10px" }}>
      <h2>Parent Component</h2>
      {React.Children.map(
        children,
        (child) => React.cloneElement(child, { value, setValue })
        // Passing props automatically
      )}
    </div>
  );
};
 export default  Parent 
