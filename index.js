import express from 'express'
import fetch from 'node-fetch'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())

app.post('/api/formulario-pt', async (req, res) => {
  try {
    const response = await fetch(
      'http://187.157.36.37:5678/webhook/formulario-PT',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req.body)
      }
    )

    const data = await response.text()
    res.status(200).send(data)

  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Error enviando a n8n' })
  }
})

app.listen(process.env.PORT || 3000, () => {
  console.log('Proxy n8n activo')
})
