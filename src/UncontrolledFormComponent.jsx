import { useState, useRef } from "react";
// Uncontrolled Component
const UncontrolledInput = () => {
  const inputRef = useRef();
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    alert(`Entered Value: ${inputRef.current.value}`);
  };
  return (
    <>
      <h3>Uncontrolled Input</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" ref={inputRef} />
        <button className="btn btn-outline-success" type="submit">Submit</button>
      </form>
    </>
  );
};
export default UncontrolledInput;