export const EventProps = () => {

    const handleWelcomeUser = (user) => {
        alert(`Hey ${user}`)
    }

    const handleHover = () => {
        alert(`Hey thanks for hovering me...!`)
    }

    return (
        <>
            <WelcomeProps onclick={() => handleWelcomeUser('Akash')}
                onMouseEnter={handleHover}
            />
        </>
    )
}


const WelcomeProps = (props) => {
    const { onclick, onMouseEnter } = props;
    console.log(props);
    return (
        <>
            <button
                onClick={onclick}
                className="cursor-pointer bg-pink-600 m-1 p-2 rounded-xl"
            >
                Click Me!
            </button>
            <button onMouseEnter={onMouseEnter} className="cursor-pointer bg-pink-600 m-1 p-2 rounded-xl">Hover Me..!</button>
        </>
    )
}