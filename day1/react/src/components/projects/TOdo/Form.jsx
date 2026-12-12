
import React, { useState } from 'react';

export const Form = ({ task, setTask }) => {
    const [inputVal, setInputVal] = useState("");

    const handleFormSubmit = (e) => {
        e.preventDefault();

        const trimmedValue = inputVal.trim();

        if (!trimmedValue) return;

        const isDuplicate = task.some(
            (curTask) => curTask.content === trimmedValue
        );

        if (isDuplicate) return;

        setTask((prevTask) => [
            ...prevTask,
            {
                id: Date.now(),
                content: trimmedValue,
                completed: false
            }
        ]);

        setInputVal("");
    };

    return (
        <form className="todo-form" onSubmit={handleFormSubmit}>
            <input
                type="text"
                placeholder="Enter the Todo"
                required
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
            />

            <button type="submit">Add</button>
        </form>
    );
};
