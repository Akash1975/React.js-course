
import { useEffect, useState } from "react";
import "./CleanUpEffect.css";

const CleanUpEffect = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCount(count + 1)
        }, 1000);


        return () => clearInterval(timer)

    }, [count])


    return (
        <div className="subscriber-container">
            <div className="subscriber-card">
                <h1>My Subscriber on YouTube</h1>

                <div className="subscriber-count">
                    <span>{count}</span>
                </div>

                <h3>
                    Subscriber <br />
                    Realtime Counter
                </h3>
            </div>
        </div>
    );
};

export default CleanUpEffect;
