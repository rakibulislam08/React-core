
import './App.css'
import Counter from './counter'
import BatsMan from './betsman'
import Boller from './boller'

function App() {

  const handleClick = () => {
    alert('click me')
  }

  const handle4 = (num) => {
    const result = num + 5;
    alert(result)
  }

  const handleClick5 = (nums) => {
    const newNum = nums + 10;
    alert(newNum);
    // with out perameter 
    // alert('add me ')
  }
  return (
    <>
      <h1>React part 2</h1>
      <BatsMan></BatsMan>
      <button onClick={handleClick}> Click me</button> 
      <button onClick={() => alert('click 3')}> Click me2</button>
      <button onClick={() => handle4()}> Click me 4</button>
       <button onClick={handleClick5}>Add Me</button>
      <button onClick={() => handleClick5(5)}>Add Me</button>
      
    <Counter></Counter>

      <Boller></Boller>
    </>
  )
}



export default App
