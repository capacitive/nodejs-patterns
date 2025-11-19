import { spawn, ChildProcess } from 'child_process'
import { resolve } from 'path'

interface ServerProcess {
  name: string
  file: string
  port: number
  process: ChildProcess | null
}

const servers: ServerProcess[] = [
  { name: 'Simple', file: 'server_simple.ts', port: 9065, process: null },
  { name: 'Cluster', file: 'server_cluster.ts', port: 9066, process: null },
  { name: 'Compute', file: 'server_compute.ts', port: 9067, process: null },
]

function spawnServer(server: ServerProcess): void {
  console.log(`Starting ${server.name} server on port ${server.port}...`)

  const serverPath = resolve(__dirname, server.file)
  const proc = spawn('npx', ['ts-node', serverPath], {
    stdio: 'inherit',
    env: { ...process.env },
  })

  server.process = proc

  proc.on('error', (err) => {
    console.error(`Error starting ${server.name} server:`, err)
  })

  proc.on('exit', (code, signal) => {
    if (code !== null) {
      console.log(`${server.name} server exited with code ${code}`)
    } else {
      console.log(`${server.name} server exited with signal ${signal}`)
    }
  })
}

function cleanup(): void {
  console.log('\nShutting down all servers...')
  servers.forEach((server) => {
    if (server.process) {
      server.process.kill('SIGTERM')
    }
  })
  process.exit(0)
}

// Handle graceful shutdown
process.on('SIGINT', cleanup)
process.on('SIGTERM', cleanup)

// Start all servers
console.log('='.repeat(50))
console.log('Starting all server variants...')
console.log('='.repeat(50))

servers.forEach((server) => spawnServer(server))

console.log('\n' + '='.repeat(50))
console.log('All servers started!')
console.log('Press Ctrl+C to stop all servers')
console.log('='.repeat(50))
console.log('\nServer endpoints:')
servers.forEach((server) => {
  const endpoint =
    server.name === 'Simple'
      ? `http://localhost:${server.port}/`
      : `http://localhost:${server.port}/${server.name.toLowerCase()}`
  console.log(`  ${server.name}: ${endpoint}`)
})
console.log('\nRun k6 test with:')
console.log('  k6 run k6-benchmark.js')
console.log('='.repeat(50) + '\n')
