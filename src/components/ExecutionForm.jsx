import { useState } from "react";

const ExecutionForm = ({ onExecute }) => {
  const [array, setArray] = useState("");
  const [k, setK] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const parsedArray = array.split(",").map(Number);

    onExecute({
      array: parsedArray,
      k: Number(k),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Run Algorithm</h2>

      <input
        placeholder="Array (1,2,3,4)"
        value={array}
        onChange={(e) => setArray(e.target.value)}
      />

      <input
        placeholder="k"
        value={k}
        onChange={(e) => setK(e.target.value)}
      />

      <button type="submit">Execute</button>
    </form>
  );
};

export default ExecutionForm;