import express from 'express'
const { getcpus } = require('../heavy/index.node')

const app: express.Application = express()
const port: number = 9065

const totalCPU: number = getcpus()
//import os from 'node:os'
//const totalCPU: number = os.availableParallelism()

console.log(`total available CPUs: ${totalCPU}`)
console.log('---------------------------------------')

//vanilla single process worker:
app.get('/', (req, res) => {
  console.log(`request: ${req}\n`)

  let total = 0
  for (let i = 0; i < 5_000_000_000; i++) {
    total++
  }

  res
    .status(200)
    .send(`Process ${process.pid}'s CPU intensive task result: ${total} \n`)
})
app.listen(port, () => {
  console.log(
    `process worker ${process.pid} server running at http://localhost:${port}`
  )
})
