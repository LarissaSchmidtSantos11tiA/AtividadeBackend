import express from 'express'

const app = express()
const port = 3000

app.get('/', (req, res) => {
  const response = {}
  response['message'] = 'Vou sobreviver até o final do terceiro ano?'
  res.json(response)
})

app.listen(port, () => {
  console.log('Server running on port 3000')
})
