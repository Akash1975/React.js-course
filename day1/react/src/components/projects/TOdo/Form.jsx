import React, { useState } from 'react'

export const Form = ({task, setTask}) => {
    const [inputVal, setInputVal] = useState("");

    const handleInputChange = (value) => {
        setInputVal(value);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();

        if (!inputVal.trim()) return;

        setTask((prevTask) => [
            ...prevTask,
            { text: inputVal, completed: false }
        ]);

        setInputVal("");
    };

    return (
        <>
            <form className="todo-form" onSubmit={handleFormSubmit}>
                <input
                    type="text"
                    placeholder="Enter the Todo"
                    required
                    value={inputVal}
                    onChange={(event) =>
                        handleInputChange(event.target.value)
                    }
                />

                <button type="submit">Add</button>
            </form>
        </>
    )
}
