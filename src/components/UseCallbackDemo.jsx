import { useState, useCallback } from "react";
import Child from "./Child";

function UseCallbackDemo() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  console.log("Parent Rendered");

  return (
    <div>
      <h2>useCallback Demo</h2>

      <h3>Count: {count}</h3>

      <Child increment={increment} />
    </div>
  );
}

export default UseCallbackDemo;
