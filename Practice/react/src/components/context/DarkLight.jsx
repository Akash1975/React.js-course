import { createContext, use, useState } from "react";

export const themeContext = createContext();

export const ThemeProvide = ({ children }) => {

    const [theme, setTheme] = useState('dark');

    const handleToggle = () => {
        setTheme((prevTheme) => {
            return prevTheme === "dark" ? "light" : "dark"
        });
    };

    return (
        <themeContext.Provider value={{ theme, handleToggle }}>
            {children}
        </themeContext.Provider>
    )
}

export const Toggle = () => {

    const { theme, handleToggle } = use(themeContext)

    return (
        <>
            <div className={`min-h-screen flex flex-col items-center justify-center ${theme === "dark" ?
                "bg-gray-800 text-white" :
                "bg-white text-black"} `}>
                <h1 className="text-4xl font-bold mb-4">Dark Light mode website</h1>
                <p className="text-lg mb-6">Hello!! My react v19 fans</p>
                <button className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition duration-300 cursor-pointer" onClick={handleToggle}>
                    {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                </button>
            </div>
        </>
    )
}