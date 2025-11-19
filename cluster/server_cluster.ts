import express from 'express'
import cluster from 'cluster'
const { getcpus } = require('../heavy/index.node')

const app: express.Application = express()
const port: number = 9066

const totalCPU: number = getcpus()
//import os from 'node:os'
//const totalCPU: number = os.availableParallelism()

//cluster process wprkers:
if (cluster.isPrimary) {
  console.log(`total available CPUs: ${totalCPU}`)
  console.log('---------------------------------------')
  console.log(`Cluster: primary process ${process.pid} is running...`)
  console.log('---------------------------------------')

  for (let i = 0; i < totalCPU - 6; i++) {
    cluster.fork()
  }
} else {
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
}

