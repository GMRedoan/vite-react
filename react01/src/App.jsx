 import './App.css'
 import Counter from './counter'
//  import Actor from './actor'

function App() {
  const actors = ['sakib', 'tamim', 'rubel']
  function handleClick(){
    alert('i am clicked')
  }
 
  return (
    <>
        <h1>Vite + React</h1>
            <Counter></Counter>

        <button onClick={handleClick}>Click me</button>
        {/* {
          actors.map(actor => <Actor actor={actor}></Actor>)
        } */}
     </>
  )
}

export default App
