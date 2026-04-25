export default async function handler(req, res) {
    const { type, page } = req.query
    const response = await fetch(
        `https://api.themoviedb.org/3/${type}/popular?api_key=${process.env.TMDB_API_KEY}&language=ru-RU&page=${page}`
    )
    const data = await response.json()
    res.json(data)
}