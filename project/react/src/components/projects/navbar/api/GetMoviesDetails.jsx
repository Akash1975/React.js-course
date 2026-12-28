export const GetMoviesDetails = async ({ params }) => {

    // console.log(params);

    const API = `http://www.omdbapi.com/?i=${params.movieID}&apikey=1c12799f&`
    try {
        const response = await fetch(API);

        const data = await response.json();

        return data;
    } catch (error) {
        console.log(error);
    }
}