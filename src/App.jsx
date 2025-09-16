import Counter from './counter';
import Batsman from './batsman';
import './App.css'

function App() {
  function handleClick(){
    alert("I am clicked");
  }

  const handleClick2 = () =>{
    alert('clicked 3');
  }

  const handleAdd5 = (num) =>{
    const newNumber = num+5;
    alert(newNumber);
  }
  return (
    <>
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick2}>clicked 3</button>
      <button onClick={() => handleAdd5(5)}>Add 5</button>
      
    </>
  )
}

export default App
