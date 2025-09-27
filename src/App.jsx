import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDo from './todo.jsx';
import Cars from './car.jsx';
import Ternary from './ternary.jsx';
import Singer from './Singer.jsx';

function App() {
  const [count, setCount] = useState(0)

  // return (
  //   <>
  //     <h1>CHIPPI CHIPPI CHAPPA CHAPPA</h1>
  //     <ToDo task="React"></ToDo>
  //     <Cars status = "owned"></Cars>
  //     <Ternary task="Cleanup"></Ternary>
  //     <Student name="Nezuko"></Student>
  //     <Student name="Kunohamaru"></Student>
  //     <Student name="Oruchimaru"></Student>
  //     <App2></App2>
  //     <Singer></Singer>
  //   </>)
    const Singers = [
      {id: 1, name:'jackson', popularity:'10M'},
       {id:2, name:'kashem',popularity:'100'},
        {id:3, name:'hamesh',popularity:10},
         {id:4, name:'rukesh', popularity:0},
        ];

    return (
        <>
            {
                Singers.map(items => <Singer key={items.id} details = {items}></Singer>)
            }
        </>

    )
  
}

function Student(props) {
  console.log(props)
  const age = 16;
  const name = "maya";

  const studentStyle = {
    color: 'indigo',
    textAlign: 'left'
  }
  return (

    <>
    
      {/* <div className='student'>
        <p style={studentStyle}>Name: {props.name}</p>
        <p>Age: {age}</p>
        <p>Roll:</p>
        <p>Address:</p>
      </div> */}
    </>
  )
}

function App2() {
  return (
    <p>
      it's a second app made to test only
      
    </p>
  )
}

export default App
