import React from 'react'

const Greet = () => {
    const greeting = () => {
        const gerne = "Rome"
        return gerne
    }
    //? Variable
    return (
        <>
            <h1>{greeting()}</h1>
        </>

    )
}

export default Greet