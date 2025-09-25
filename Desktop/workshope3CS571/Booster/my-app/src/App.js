import './App.css';
import reducer from './reducer';
import { useReducer } from 'react';
// import redux from 'redux'
// const createStore = redux.createStore;

function App() {

  const [{ current, history }, dispatch] = useReducer(reducer, { n1: 0, n2: 0, operation: '', result: 0 },)
  // const ADD = "ADD"
  const add = () => {
    return dispatch({ type: "ADD", payload: add })
    // return { type: ADD }
  }
  const onchangeEventHandler = (event) => {
    dispatch({ type: "changeField", payload: event.currentTarget.value })
  }
  const onchangetextEventHandler = (event) => {
    dispatch({ type: "changeField", payload: event.currentTarget.value })
  }
  const onchangeEventHandlern2 = (event) => {
    dispatch({ type: "changeField", payload: event.currentTarget.value })
  }
  
  return (
    <div className="App">
      {/* <img src="./calculator.png" width="25%" /> */}
      <div>{current}</div>
      <div>{history}</div>
      <img src="./calculator.png" width="25%" alt="calculator" />
      <input type='number' value={current} onChange={(event) => { onchangeEventHandler(event) }} />
      <input type='text' value={current}
        placeholder='operation' onChange={(event) => { onchangetextEventHandler(event) }} />
      <input type='number' value={current} onChange={(event) => { onchangeEventHandlern2(event) }} />
      <button onClick={add}>Add</button>
    </div>
  );
}
export default App;


