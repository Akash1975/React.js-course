export const GetMoviesData = async () => {
    const API = import.meta.env.VITE_MOVIES_API
    try {
        const response = await fetch(API);

        const data = await response.json();

        return data;
    } catch (error) {
        console.log(error);
    }
}