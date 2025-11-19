import express from 'express'

const app: express.Application = express()
const port: number = 9066

app.get('/cluster', (req, res) => {
  console.log(`request: ${req}\n`)

  let total = 0
  for (let i = 0; i < 5_000_000_000; i++) {
    total++
  }

  res
    .status(200)
    .send(`Process ${process.pid}'s CPU intensive cluster task result: ${total} \n`)
})

app.listen(port, () => {
  console.log(
    `Cluster process worker ${process.pid} server running at http://localhost:${port}`
  )
})
