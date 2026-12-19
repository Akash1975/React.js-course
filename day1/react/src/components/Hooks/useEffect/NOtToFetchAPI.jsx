import { useEffect, useState } from "react"

const NOtToFetchAPI = () => {

    const [apiData, setApiData] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts/")
            .then((res) => { return res.json() })
            .then((data) => { setApiData(data) })
            .catch((err) => { console.log(err) })
    }, []);


    return (
        <>
            <div>
                <ul>Data :
                    {
                        apiData.map((curData) => {
                            return <li key={curData.id}>{curData.title}</li>
                        })
                    }
                </ul>
            </div>
        </>
    )
}

export default NOtToFetchAPI