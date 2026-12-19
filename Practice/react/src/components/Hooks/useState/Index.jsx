import './conter.css';
import { useState } from 'react';

export const Counter = () => {

    const [count, setCount] = useState(0);

    const handleInput = () => {
        count = input
    }

    const handoleIncrement = () => {

        setCount(count + 1)
    }

    const handleDecretement = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    }

    const handleReset = () => {
        setCount(0)
    }

    return (
        <div className="counter-container">
            <div className="counter-card">
                <h1>Counter App</h1>
                <p className="subtitle">React useState Hook</p>

                <div className="count-display">
                    {count}
                </div>

                <div className="button-group">
                    <button className="increment"
                        onClick={() => { handoleIncrement() }}>
                        + Increment
                    </button>
                    <button className="decrement"
                        onClick={() => { handleDecretement() }}>
                        - Decrement
                    </button>


                    <button className="reset"
                        onClick={() => { handleReset() }}>
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
};