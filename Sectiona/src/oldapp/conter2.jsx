import React,{useState} from 'react'
import Counter from './components/Counter'
const Counter = () => {
    // let count = 0;
    let [count, setCount]=useState(0);
    function Increment(){
        setCount(()=>count++);
        console.log(count);

    }
    function Decrement(){
        setCount(()=>count--);
        console.log(count);
    }
  return (
    <div>
        <button onclick={Decrement}>Decrement</button>
        <b>{count}</b>
        <button onclick = {Increment}>Increment</button>
    </div>
  )
}

export default Counter