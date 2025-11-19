import express from 'express'
import cluster from 'cluster'
const { compute, getcpus } = require('../heavy/index.node')

const app: express.Application = express()
const port: number = 9067

const totalCPU: number = getcpus()
//import os from 'node:os'
//const totalCPU: number = os.availableParallelism()

//cluster process native Rust module workers:
if (cluster.isPrimary) {
  console.log(`total available CPUs: ${totalCPU}`)
  console.log('---------------------------------------')
  console.log(`Compute: primary process ${process.pid} is running...`)
  console.log('---------------------------------------')

  for (let i = 0; i < totalCPU - 6; i++) {
    cluster.fork()
  }
} else {
  app.get('/compute', (req, res) => {
    console.log(`request: ${req}\n`)

    var total = compute(5_000_000_000)

    res
      .status(200)
      .send(`Process ${process.pid}'s CPU intensive Rust task result: ${total} \n`)
  })

  app.listen(port, () => {
    console.log(
      `Compute process worker ${process.pid} server running at http://localhost:${port}`
    )
  })
}
