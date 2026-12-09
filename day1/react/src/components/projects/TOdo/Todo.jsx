import { useState, useEffect } from 'react';
import { MdDeleteForever, MdDeleteOutline, MdDone } from 'react-icons/md';
import { LiaUndoAltSolid } from 'react-icons/lia';
import './todo.css'
import { Form } from './Form';

export const Todo = () => {


    const [task, setTask] = useState([]);
    const [dateTime, setDateTime] = useState("");

    //^ Date and Time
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

        setInterval(updateDateTime, 1000);
    }, []);

    //! Complete Task
    const handleComplete = (index) => {
        setTask((prevTask) =>
            prevTask.map((curTask, i) =>
                i === index
                    ? { ...curTask, completed: !curTask.completed }
                    : curTask
            )
        );
    };

    //* Delete Task
    const handleDelete = (value) => {
        console.log(task);
        console.log(value);

        const deleteTask = task.filter((curTask) => { return curTask !== value });

        setTask(deleteTask);
    };

    //todo Clear all Tasks 

    const clearAll = () => {
        setTask([]);
    }

    return (
        <div className="todo-container">
            <div className="todo-box">

                <h1 className="todo-title">Todo List</h1>

                <h2 className="datetime">{dateTime}</h2>

                <Form task={task} setTask={setTask}/>

                <ul className="list">
                    {task.map((curTask, index) => (
                        <li key={index} className="todo-item">

                            <span className={curTask.completed ? "completed" : ""}>
                                {curTask.text}
                            </span>

                            <div className="todo-buttons">

                                <button
                                    className="complete-btn"
                                    onClick={() => handleComplete(index)}
                                >
                                    {curTask.completed ? <LiaUndoAltSolid /> : <MdDone />}
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(curTask)}
                                >
                                    <MdDeleteForever width={'30px'} />
                                </button>

                            </div>

                        </li>
                    ))}
                    {task.length > 0 && (
                        <button className="clear-all-btn" onClick={clearAll}>
                            Clear All
                        </button>
                    )}

                </ul>

            </div>
        </div>
    );
};