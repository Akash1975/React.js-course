
export const SeriesData = ({ data }) => {
    //* destructuring props
    console.log(data);
    const { url, title, thumbnailUrl, button } = data;
    return (
        <div className="card">
            <img
                src={url}
                alt={title}
                className="card-image"
            />

            <div className="card-content">
                <h2>Name: {title}</h2>

                <p>{thumbnailUrl}</p>

                <button className="card-btn">
                    Read More! {button}
                </button>
            </div>
        </div>
    );
};
