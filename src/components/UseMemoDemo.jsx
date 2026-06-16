import { useState, useMemo } from "react";

function UseMemoDemo() {
  const [number, setNumber] = useState(0);

  const factorial = useMemo(() => {
    console.log("Calculating Factorial...");

    let result = 1;

    for (let i = 1; i <= number; i++) {
      result *= i;
    }

    return result;
  }, [number]);

  return (
    <div>
      <h2>useMemo Demo</h2>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />

      <h3>Factorial: {factorial}</h3>
    </div>
  );
}

export default UseMemoDemo;
