import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  // hooks - usestate
   let [counter,setCounter] = useState(15)  

  // let counter = 15

  const addValue = () =>{
    // console.log("clicked", counter);
    counter = counter + 1
    setCounter(counter)
  }

  const removeValue = () => {
    setCounter(counter - 1)
  }
  

  return (
    <>
     <h1>chai aur code</h1>
     <button onClick={addValue}>add value{counter}</button>
     <br />
     <button onClick={removeValue}>remove value{counter}</button>
     <p>footer: {counter}</p>
    </>
  )
}

export default App
