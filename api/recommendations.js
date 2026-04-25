export default async function handler(req, res) {
    const { type, id } = req.query
    const response = await fetch(
        `https://api.themoviedb.org/3/${type}/${id}/recommendations?api_key=${process.env.TMDB_API_KEY}&language=ru-RU&page=1`
    )
    const data = await response.json()
    res.json(data)
}