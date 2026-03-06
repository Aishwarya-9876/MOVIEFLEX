export const TMDB_CONFIG={
    BASE_URL:'https://api.themoviedb.org/3',
    API_KEY:process.env.EXPO_PUBLIC_MOVIE_API_KEY,//access from .env
    headers:{
        accept: 'application/json',//property
        Authorization: `Bearer ${ process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}
// export  const fetchMovies=async({query}:{query:string})=>{

// }
// export const fetchMovieDetails=async(movieId:string):Promise<MovieDetails>=>{
//     try{
// const response= await fetch(`${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,{
// method:'GET',
// headers:TMDB_CONFIG.headers,
// });
// if (!response.ok)throw new Error('Failed to fetch movie details');
// const data=await response.json();
// return data

//     }
//     catch(error){
//     console.log(error);
//     throw error;
//     }
// }



export const fetchMovies=async({query}:{query:string})=>{
    const endpoint=query
    ?`${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`//for safe search text
       : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;//give popular movies
    const response=await fetch(endpoint,{
        method:'GET',
        headers:TMDB_CONFIG.headers,

    });
    if(!response.ok){
        throw new Error(`Failed to fetch movies:${response.statusText}`);

    }
const data=await response.json();
    return data.results;

}
export const fetchMovieDetails= async(movieId:string):Promise<MovieDetails>=>{
    try {
        const response = await fetch(
            `${TMDB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${TMDB_CONFIG.API_KEY}`,
            {
                method: "GET",
                headers: TMDB_CONFIG.headers,//tells the request format like json etc
            });
        if(!response.ok) throw new Error('Failed to fetch movie detail');
        const data=await response.json();
        return data;}
        catch(error){
        console.error(error);
        throw error;
    }
}
// const url = 'https://api.themoviedb.org/3/keyword/keyword_id/movies?include_adult=false&language=en-US&page=1';
// const options = {
//     method: 'GET',
//     headers: {
//         accept: 'application/json',
//         Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNDE2MjBkNmU3NDQ3ZDljYmEyMzE2NmMwZGFjYjVkOCIsIm5iZiI6MTc2OTk1MTQzMS44MTEsInN1YiI6IjY5N2Y1MGM3MTIwYmVmNzUwOTg0Y2U3OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.t5qB2P-q5HtyaBcKxPKiUn8MxyE75zo7RCQGKAtvzyo'
//     }
// };
//
// fetch(url, options)
//     .then(res => res.json())
//     .then(json => console.log(json))
//     .catch(err => console.error(err));