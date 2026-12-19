import { useEffect, useState } from "react"

const EffectChallenge = () => {

  const [name, setName] = useState("");
  const [count, setCount] = useState(0);

  const handleInputChange = (e) => {
    setName(e.target.value)
  }

  useEffect(() => {
    document.title = `Count : ${count}`
  }, [count])

  useEffect(() => {
    console.log("Updated Name is :", name);
  }, [name])

  return (
    <>
      <div>
        <p>Count :
          <span>{count}</span>
        </p>
        <button onClick={() => { setCount(count + 1) }}>Increment</button>

        <p>Name :
          <span>{name}</span>
        </p>

        <input type="text"
          value={name}
          onChange={handleInputChange}
        />
      </div>
    </>
  )
}

export default EffectChallenge