export default async function handler(req, res) {
    const { question } = req.query
    const [movieRes, tvRes] = await Promise.all ([
        fetch(`https://api.themoviedb.org/3/search/movie?query=${question}&api_key=${process.env.TMDB_API_KEY}`),
        fetch(`https://api.themoviedb.org/3/search/tv?query=${question}&api_key=${process.env.TMDB_API_KEY}`)
    ])
    const movies = await movieRes.json()
    const tvs = await tvRes.json()
    res.json({movies: movies.results, tvs: tvs.results})
}