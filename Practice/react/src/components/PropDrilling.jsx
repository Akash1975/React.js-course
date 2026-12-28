const PropDrilling = () => {
    return (
        <>
            <h1>Component A</h1>

            <ChildComponet data="React.Js" />

        </>
    )
}

export default PropDrilling

const ChildComponet = (props) => {
    return (
        <>
            <h1>Hello I am Component B</h1>
            <GrandChildComponet data={props.data} />
        </>
    )
}

const GrandChildComponet = (props) => {
    return (
        <>
            <h1>Hello I am Component C</h1>
            <GrandGrandChildComponet data={props.data} />
        </>
    )
}

const GrandGrandChildComponet = (props) => {
    return (
        <>
            <h1>Hello I Love {props.data}</h1>
        </>
    )
}