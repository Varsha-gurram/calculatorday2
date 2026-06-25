import React, { useState } from "react";
export default function Counter() {
    const [counter, setCounter] = useState(0);
    function handleCounter() {
        setCounter(counter + 1);
    }
  return (
    <div className="flex flex-col justify-center items-center gap-4 px-20 py-10 ">
    <button
      className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg "
      onClick={handleCounter}
    >
      counter: {counter}
    </button>
    </div>
  );
}
