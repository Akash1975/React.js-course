import { useRef } from "react";

const UseRef = () => {

    const username = useRef(null);
    const password = useRef(null);

    const handleFormSubmit = (e) => {
        e.preventDefault();
        console.log(username.current.value, password.current.value);
    };

    return (
        <>
            <form onSubmit={handleFormSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="username"
                    id="username"
                    ref={username}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="password"
                    id="password"
                    ref={password}
                    required
                />
                <button type="submit">Submit</button>
            </form>
        </>
    )
}

export default UseRef