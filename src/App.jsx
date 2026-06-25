import { useState } from "react";
import Counter from "./Counter";
export default function App() {
  const data=[1,2,3,4,5,6,7,8,9,10];
  const [num1, setNum1] = useState();
  const [num2, setNum2] = useState();
  const [result,setResult] = useState(0);
  function handleSubmit(e){
    e.preventDefault();
    setResult(num1 + num2);
    setNum1(0);
    setNum2(0);
  }
  
  return (
    <>
      <div className="flex w-full h-screen justify-around items-center flex-col ">
        <div className="flex flex-col justify-center items-center gap-4 px-20 py-10 shadow-2xl shadow-black/40 p-6 rounded-lg">
          <h1 className="font-bold text-2xl">Calculator</h1>

          <input
            className="border-2 border-gray-300 rounded-md p-2 bg-gray-100 "
            type="number"
            placeholder="enter a number"
            onChange={(e) => setNum1(Number(e.target.value))}
            value={num1}
          />
          <input
          className="border-2 border-gray-300 rounded-md p-2 bg-gray-100"
            type="number"
            placeholder="enter a number"
            onChange={(e) => setNum2(Number(e.target.value))}
            value={num2}
          />
          <button 
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg " 
            onClick={handleSubmit}
          >
            submit
          </button>
         
          <h1 className="font-bold text-amber-600">Sum: {result}</h1>
        </div>
      </div>
      <Counter/>
      {data.map((item) => (
        <h1 key={item} className="font-bold text-amber-600">{item}</h1>
      ))}
    </>
  );
}
