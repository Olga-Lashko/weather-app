import axios from 'axios'

export default async function handler(req, res) {
  const city = req.query.city

  if (!city) {
    return res.status(400).json({ error: 'City is required' })
  }

  try {
    const apiKey = process.env.WEATHER_API_KEY
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    )
    res.status(200).json(response.data)
  } catch (err) {
    if (err.response && err.response.status === 404) {
      res.status(404).json({ error: `City "${city}" not found` })
    } else {
      res.status(500).json({ error: 'Something went wrong' })
    }
  }
}
