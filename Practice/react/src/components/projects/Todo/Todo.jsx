
import { useState, useEffect } from 'react';
import './todo.css';

import { Form } from './Form';
import { MdDeleteForever, MdDone } from 'react-icons/md';
import { LiaUndoAltSolid } from 'react-icons/lia';

const todoKey = "reactTodo"

export const Todo = () => {

    const [task, setTask] = useState(() => {
        const rawTodo = localStorage.getItem(todoKey);

        if (!rawTodo) return [];
        return JSON.parse(rawTodo)
    })

    const [dateTime, setDateTime] = useState("");

    // Date and Time
    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();

            const date = now.toLocaleDateString('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: '2-digit',
            });

            const time = now.toLocaleTimeString();

            setDateTime(`${date} - ${time}`);
        };

        updateDateTime();

        const interval = setInterval(updateDateTime, 1000);

        return () => clearInterval(interval);
    }, []);

    // Save tasks to localStorage
    useEffect(() => {
        localStorage.setItem(todoKey, JSON.stringify(task));
    }, [task]);

    // Complete Task
    const handleComplete = (id) => {
        setTask((prevTask) =>
            prevTask.map((curTask) =>
                curTask.id === id
                    ? {
                        ...curTask,
                        completed: !curTask.completed
                    }
                    : curTask
            )
        );
    };

    // Delete Task
    const handleDelete = (id) => {
        setTask((prevTask) =>
            prevTask.filter((curTask) => curTask.id !== id)
        );
    };

    // Clear All Tasks
    const clearAll = () => {
        setTask([]);
    };

    return (
        <div className="todo-container">
            <div className="todo-box">

                <h1 className="todo-title">Todo List</h1>

                <h2 className="datetime">{dateTime}</h2>

                <Form task={task} setTask={setTask} />

                <ul className="list">

                    {task.map((curTask) => (
                        <li key={curTask.id} className="todo-item">

                            <span className={curTask.completed ? "completed" : ""}>
                                {curTask.content}
                            </span>

                            <div className="todo-buttons">

                                <button
                                    type="button"
                                    className="complete-btn"
                                    onClick={() => handleComplete(curTask.id)}
                                >
                                    {curTask.completed
                                        ? <LiaUndoAltSolid />
                                        : <MdDone />
                                    }
                                </button>

                                <button
                                    type="button"
                                    className="delete-btn"
                                    onClick={() => handleDelete(curTask.id)}
                                >
                                    <MdDeleteForever />
                                </button>

                            </div>

                        </li>
                    ))}

                </ul>

                {task.length > 0 && (
                    <button
                        type="button"
                        className="clear-all-btn"
                        onClick={clearAll}
                    >
                        Clear All
                    </button>
                )}

            </div>
        </div>
    );
};
