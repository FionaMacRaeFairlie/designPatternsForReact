 const Child = ({ value, setValue }) => {
  return (
    <div style={{ marginTop: "10px" }}>
      <p>Child received: {value}</p>
      <button onClick={() => setValue("Updated from Child")}>
        Update Parent Value
      </button>
    </div>
  );
};
 export default Child;