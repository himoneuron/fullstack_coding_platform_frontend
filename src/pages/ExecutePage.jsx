import { useState } from "react";
import ExecutionForm from "../components/ExecutionForm";
import ResultViewer from "../components/ResultViewer";
import { executeProblem } from "../services/api";

const ExecutePage = () => {
  const [result, setResult] = useState(null);

  const handleExecute = async (data) => {
    const res = await executeProblem("ARRAY_ROTATION", data);
    setResult(res);
  };

  return (
    <div>
      <ExecutionForm onExecute={handleExecute} />
      <ResultViewer result={result} />
    </div>
  );
};

export default ExecutePage;