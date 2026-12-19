import React, { useState } from 'react'

export const ShortCircuitEvalution = () => {

  const [isLoggedIN, setIsLoggedIN] = useState(true);

  const [user, setUser] = useState("")
  return (
    <>
      <section className='container short-container'>
        <h1>Welcome to the Short circuit Evaluation</h1>

        {isLoggedIN && <p>You are Toggled in!</p>}


        {user ? `Hello ${user}` : ""}

        <div className='grid-three-cols'>
          <button onClick={() => { setIsLoggedIN(!isLoggedIN) }}>Toggle Login stack</button>
          <button onClick={() => { setUser("Akash Dhaigude") }}>Set Users</button>
          <button onClick={()=>{setUser("")}}>Clear Users</button>
        </div>
      </section>
    </>
  )
}
