import "../projects/navbar/style/loading.css";

export const Loading = () => {
    return (
        <div className="loading-container">
            <div className="loader"></div>
            <h1>Loading Movies</h1>
            <p>Please wait while we fetch your Data...</p>
        </div>
    );
};

export const PageLoader = async () => {
    await new Promise((resolve) => {
        setTimeout(resolve, 1000);
    });

    return null;
}