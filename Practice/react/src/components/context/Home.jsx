import { useContext } from "react"
import { Context, Provider, useBioProvider } from "./Context"

const Home = () => {
    const myName = useContext(Provider);

    return (
        <>
            <h1>Hello My name is : {myName} </h1>
        </>
    )
}

export default Home