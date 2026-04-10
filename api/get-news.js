export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate')
  if (req.method === 'OPTIONS') return res.status(200).end()

  try {
    const GNEWS_KEY = process.env.GNEWS_API_KEY

    // GNews API — free tier, real-time articles, no 24-hour delay
    const response = await fetch(
      `https://gnews.io/api/v4/search?q=artificial+intelligence+technology&lang=en&sortby=publishedAt&max=6&apikey=${GNEWS_KEY}`
    )
    const data = await response.json()

    if (data.articles && data.articles.length > 0) {
      const articles = data.articles.map(a => ({
        title: a.title,
        description: a.description,
        url: a.url,
        source: a.source.name,
        publishedAt: a.publishedAt,
        urlToImage: a.image
      }))
      res.status(200).json({ success: true, articles })
    } else {
      res.status(200).json({
        success: false,
        error: data.errors ? data.errors.join(', ') : 'No articles found'
      })
    }
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
