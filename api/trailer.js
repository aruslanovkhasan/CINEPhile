export default async function handler(req, res) {
    const { type, id } = req.query
    const response = await fetch(
        `https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${process.env.TMDB_API_KEY}`
    )
    const data = await response.json()
    res.json(data)
}