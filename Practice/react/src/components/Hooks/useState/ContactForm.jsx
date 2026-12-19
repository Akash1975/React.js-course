import { useState } from "react"

const ContactForm = () => {

    const [user, setUser] = useState({
        username: "",
        password: "",
        message: ""
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setUser((prev) => ({ ...prev, [name]: value }))
    };

    const handleFormSubmit = (e) => {
        e.preventDefault()

        const formData = {
            username: user.username,
            password: user.password,
            message: user.message
        }

        console.log(formData);
    }

    return (
        <>
            <form onSubmit={handleFormSubmit}>
                <h1>Contact Form</h1>
                <label htmlFor="username">UserName</label>
                <input
                    type="text"
                    placeholder="Enter the username"
                    required
                    name="username"
                    autoComplete="off"
                    value={user.username}
                    onChange={handleInputChange} />

                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    placeholder="Enter the password"
                    required
                    name="password"
                    autoComplete="off"
                    value={user.password}
                    onChange={handleInputChange} />

                <label htmlFor="message">Message</label>
                <textarea
                    style={{ border: "1px solid grey" }}
                    name="message"
                    type="text"
                    value={user.message}
                    onChange={handleInputChange}
                />

                <button>Send Message</button>
            </form>
        </>
    )
}

export default ContactForm