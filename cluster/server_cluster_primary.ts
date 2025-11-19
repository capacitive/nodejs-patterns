import cluster from 'cluster'
const { getcpus } = require('../heavy/index.node')

const totalCPU: number = getcpus()

console.log(`total available CPUs: ${totalCPU}`)
console.log('---------------------------------------')
console.log(`Cluster: primary process ${process.pid} is running...`)
console.log('---------------------------------------')

// Fork workers
for (let i = 0; i < totalCPU - 6; i++) {
  cluster.fork()
}
