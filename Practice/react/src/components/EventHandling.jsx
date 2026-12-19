

export const EventHandling = () => {

    const handleClick = (event)=>{

        
        console.log(event);
        alert("You clicked on it...!")
    }
    return (
        <>
            <button onClick={handleClick} className="cursor-pointer bg-pink-600 m-1 p-2 rounded-xl">Click Me!</button>
            <button onClick={()=>handleClick(event)} className="cursor-pointer bg-pink-600 m-1 p-2 rounded-xl">Click Me2</button>
        </>
    )
}
