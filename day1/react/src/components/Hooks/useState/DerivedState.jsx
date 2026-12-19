import { useState } from "react"

export const DerivedState = () => {

    const [users, setusers] = useState([
        {
            name: "Akash",
            age: 21
        },
        {
            name: "Rohan",
            age: 23
        },
        {
            name: "Abhijeet",
            age: 22
        },
        {
            name: "Aditi",
            age: 20
        },
    ]);

    return (
        <>
            <ul>
                {
                    users.map((curEle, index) => {
                        return (
                            <>
                                <li key={index} >{curEle.name} - {curEle.age} years old..!</li>
                            </>
                        )
                    })
                }
            </ul>
        </>
    )
}