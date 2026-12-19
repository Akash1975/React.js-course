import { useState } from 'react'
import './Registeration.css'

export const Registeration = () => {

    const [user, setUser] = useState({
        first: "",
        last: "",
        email: "",
        pass: ""
    });


    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setUser((prev) => ({
            ...prev, [name]: value
        }))
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();

        const registerData = {
            first: user.first,
            last: user.last,
            email: user.email,
            pass: user.pass
        }

        console.log(user);
    }

    return (
        <div className="registration-container">
            <h1>Registration Form</h1>

            <form>
                <div className="form-group">
                    <label>First Name</label>
                    <input type="text" name='first' placeholder="Enter your First name" value={user.first}
                        onChange={handleInputChange} />
                </div>

                <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" name='last' placeholder="Enter your last name " value={user.last}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" name='email' placeholder="Enter your Email " value={user.email}
                        onChange={handleInputChange} />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input type="password" name='pass' placeholder="Enter password" value={user.pass}
                        onChange={handleInputChange}
                    />
                </div>

                <button type="submit" onClick={handleFormSubmit} className="register-btn">
                    SignUp
                </button>
            </form>
        </div>
    )
}
