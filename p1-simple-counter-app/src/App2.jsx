import "./App.css";
import { useState } from "react";

const App2= () => {

    let [dynamicCounter, setDynamicCounter] = useState(36);

    const increaseHandeler = (payload) => {
        console.log('fuck you');
        setDynamicCounter(dynamicCounter + payload);
    }
    const decreaseHandeler = (payload) => {
        console.log('fuck you too');
        setDynamicCounter(dynamicCounter - payload);
    }

    return(
        <div className="App">
            <p>The value of the counter is {dynamicCounter}</p>
            <button onClick={() => increaseHandeler(1)}>Increase the value by 1</button>
            <button onClick={() => increaseHandeler(10)}>Increase the value by 10</button>
            <button onClick={() => decreaseHandeler(1)}>Decrease the value by 1</button>
            <button onClick={() => decreaseHandeler(10)}>Decrease the value by 10</button>
        </div>
    )
}

export default App2;