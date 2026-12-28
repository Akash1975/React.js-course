import { createContext, useContext } from "react";


export const Context = createContext();

export const Provider = ({ children }) => {
    const myName = "Akash";
    return (
        <Context.Provider value={myName}>
            {children}
        </Context.Provider>
    )
}

export const useBioProvider = () => {
    const bioContext = useContext(Context)
    return bioContext
}