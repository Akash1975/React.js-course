
import { data } from "../api/Data";
import { SeriesData } from "./List";

const Card = () => {
    return (
        <div className="card-container">
            {data.map((curEle) => {
                return (
                    <SeriesData
                        key={curEle.id}
                        data={curEle}
                    />
                );
            })}
        </div>
    );
};

export default Card;
