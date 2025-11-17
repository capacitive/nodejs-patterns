import cluster from 'node:cluster'
import http from 'node:http'
import os from 'node:os'
const numCPUs = os.availableParallelism()
import process from 'node:process'

if (cluster.isPrimary) {
    //primaryProcess()
    console.log(`Primary ${process.pid} is running`)

    for (let i = 0; i < numCPUs; i++) {
        console.log(`Forking process number: ${i}...`)
        cluster.fork()
    }

    cluster.on('exit', (worker, code, signal) => {
        console.log(`worker ${worker.process.pid} died`)
    })
} else {
     //childProcess()
     //workers share TCP connection of HTTP server:
     http.createServer((req, res) => {
        res.writeHead(200)
        res.end('hello world\n')
     }).listen(9066)

     console.log(`Worker ${process.pid} started`)
}



// function primaryProcess() {
//     console.log(`Primary ${process.pid} is running`)

//     for (let i = 0; i < numCPUs; i++) {
//         console.log(`Forking process number: ${i}...`)
//         cluster.fork()
//     }
//     process.exit()
// }

// function childProcess() {
//     console.log(`Worker ${process.pid} started and finished`)
//     process.exit()
// }