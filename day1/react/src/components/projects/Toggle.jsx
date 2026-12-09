import { useState } from "react";
import './toggle.css'

const Toggle = () => {

    const [on, setOn] = useState(false);

    const handleToggle = () => {
        setOn(!on)
    }

    return (
        <div className="toggle-container" onClick={handleToggle}>
            <div className={`toggle ${on ? "on" : "off"}`}>
                <span className="toggle-circle">{on ? "On" : "Off"}</span>
            </div>
        </div>
    );
};

export default Toggle;