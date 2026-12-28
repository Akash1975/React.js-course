import { useReducer } from "react"

export const Reducer = () => {

    const reducer = (state, action) => {
        if (action.type === "INCREMENT") {
            return state + 1
        }

        if (action.type === "DECREMENT") {
            if (state !== 0) {
                return state - 1
            }
            return state
        }
    }

    const [count, dispatch] = useReducer(reducer, 0);
    return (
        <>
            <h1>{count}</h1>
            <button onClick={() => { dispatch({ type: "INCREMENT" }) }}>Increment</button>
            <button onClick={() => { dispatch({ type: "DECREMENT" }) }}>Decrement</button>
        </>
    )
}