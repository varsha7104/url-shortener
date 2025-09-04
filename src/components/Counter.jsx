import  { Minus } from "lucide-react"
import { useState } from "react";

export const Counter = () => {
        const [history, setHistory] = useState([0]);
        const [position, setPosition] = useState(0);
        const currentValue = history[position]
  return (

    <div className='flex gt-[150px] justify-center bg-gray-50'>
      <h1>Counter with undo and redo</h1>
      <div className='flex justify-center gap-4'>
        <button>
      <Minus className ="h-4 w-4"/>
     </button>
      </div>
    </div>
  )
}

