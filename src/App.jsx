import { useState } from 'react'

import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment,reset,incrementByAmount } from './assets/Features/Counter/CounterSlice';

function App() {
  let count=useSelector((state)=>state.counter.value);
  const [Amount, setAmount] = useState(0)
  let dispatch=useDispatch()
  function incrementCounter(){
     dispatch(increment())
  }
  function decrementCounter(){
    dispatch(decrement())
  }
    function resetCounter(){
    dispatch(reset())
  }
      function incbyAmount(){
    dispatch(incrementByAmount(Amount))
  }
  return (
    <>
      <h1>Counter app using redux tool kit</h1>
      <button onClick={incrementCounter}>+</button>
      <p>Count :   {count}</p>
       <button onClick={decrementCounter}>-</button>
       <br/>
        <br/>
      <button onClick={resetCounter}>Reset</button>
       <br/>
        <br/>
      <input type='number' placeholder='enter amount' onChange={((e)=>setAmount(e.target.value))}  value={Amount}/>
        <br/>
        <br/>
         <button onClick={incbyAmount}>Inc by amount</button>

    </>
  )
}

export default App
