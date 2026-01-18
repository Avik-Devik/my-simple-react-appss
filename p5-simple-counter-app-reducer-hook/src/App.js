import './App.css';
import { useReducer } from 'react';

const counterReducer = (currentState, action) => {
  switch(action.type) {
    case "Increase_Counter": {
      return currentState + action.payload;
    }
    case "Decrease_Counter": {
      return currentState - action.payload;
    }
    default: {
      return currentState;
    }
  }
}

const App = () =>{

  const [counter, dispatch] = useReducer(counterReducer, 7);
  return (
    <div className="App">
      <p>The value of  the Counter is {counter}</p>
      <button onClick={() => dispatch({type: "Increase_Counter", payload: 1})}>Increase by 1</button>
      <button onClick={() => dispatch({type: "Decrease_Counter", payload: 1})}>Decrease by 1</button>
      <button onClick={() => dispatch({type: "Increase_Counter", payload: 10})}>Increase by 10</button>
      <button onClick={() => dispatch({type: "Decrease_Counter", payload: 10})}>Decrease by 10</button>
    </div>
  );
}

export default App;
