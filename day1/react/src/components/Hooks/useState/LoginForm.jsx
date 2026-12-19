import { useState } from 'react';
import './login.css';

export const LoginForm = () => {

    const [user, setUser] = useState({
        username: '',
        password: ''
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target

        setUser((prev) => ({ ...prev, [name]: value }))
    }

    const handleFormSubmit = (e) => {
        e.preventDefault()

        const loginData = {
            username: user.username,
            password: user.password
        }

        setUser(loginData)
        console.log(user);
    }


    return (
        <>
            <form onSubmit={handleFormSubmit}>
                <h1>Login Form</h1>
                <label>Username</label>
                <input
                    required
                    name='username'
                    type="text"
                    placeholder='Enter the Username'
                    value={user.username}
                    onChange={handleInputChange}
                />
                <label>Pasword</label>
                <input
                    required
                    name='password'
                    type="password"
                    placeholder='Enter the password'
                    value={user.password}
                    onChange={handleInputChange}
                />
                <button type='submit'>Login</button>
            </form>
        </>
    )
}
