import { useRef, useEffect } from "react";

function UseRefDemo() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>useRef Demo</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your name"
      />
    </div>
  );
}

export default UseRefDemo;
