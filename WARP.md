# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This repository demonstrates Node.js performance patterns and optimization techniques, particularly focusing on CPU-intensive operations using clustering and native Rust modules via Neon bindings.

## Common Commands

### Build & Development
- `npm run build` - Build TypeScript and native Rust module (runs `build:native` then `tsc`)
- `npm run build:watch` - Watch TypeScript files and rebuild on changes
- `npm run type-check` - Run TypeScript type checking without emitting files
- `npx ts-node <file>.ts` - Run TypeScript files directly without building

### Rust Native Module (heavy/)
The `heavy/` directory contains a Neon-based Rust addon that exports CPU-intensive functions to Node.js.

- `cd heavy && npm run build` - Build the Rust module (release mode)
- `cd heavy && npm run debug` - Build the Rust module (debug mode)
- `cd heavy && npm test` - Run Rust unit tests via cargo

The build outputs `index.node` which is imported by TypeScript files.

### Load Testing
This project uses k6 for performance testing:

- `k6 run --vus 10 --duration 30s cluster/k6-test.js` - Run load tests
- `k6 run cluster/k6-test.js` - Run with default options (defined in k6-test.js)

Install k6 on Ubuntu using the commands documented in `notes.md`.

### Running Servers
The cluster directory contains three server implementations for performance comparison:

1. **Single Process Server**: `npx ts-node cluster/server_simple.ts` (port 9065)
2. **Clustered Server**: `npx ts-node cluster/server_cluster.ts` (port 9066)
3. **Rust-optimized Clustered Server**: `npx ts-node cluster/server_compute.ts` (port 9067)

Note: Build the heavy/ module first before running servers that import from `../heavy/index.node`.

## Code Architecture

### Project Structure
```
nodejs-patterns/
├── cluster/          # Node.js cluster module demonstrations
├── heavy/            # Neon Rust native addon
├── aws/              # (placeholder directory)
└── build/            # TypeScript compilation output
```

### TypeScript Configuration
- **Target**: ES6 with CommonJS modules
- **Strict mode**: Enabled with all strict type checking options
- **Output**: `build/` directory with source maps and declarations
- The project uses very strict TypeScript settings including `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, and `noUncheckedIndexedAccess`

### Cluster Module Pattern
The cluster examples demonstrate multi-core utilization:
- Primary process forks worker processes (typically `totalCPU - 6` workers)
- Each worker runs an Express server on the same port (shared via IPC)
- Workers handle CPU-intensive tasks (5 billion iterations) in isolation
- The pattern shows performance comparison between JavaScript and Rust implementations

### Neon Rust Integration
The `heavy/` module exports two functions to Node.js:
- `compute(n)` - Performs n iterations in Rust (significantly faster than JS)
- `getcpus()` - Returns the number of CPU cores using Rust's `num_cpus` crate

The Rust module is compiled to a native Node addon (`index.node`) and imported using `require('../heavy/index.node')`.

### Performance Testing Setup
The k6 load tests compare three scenarios:
1. Single process handling requests sequentially
2. Clustered processes distributing load across cores
3. Clustered processes with Rust-accelerated compute functions

All three servers run simultaneously on different ports for side-by-side comparison.

## Code Style
- **Prettier** configuration: no semicolons, single quotes, 2-space tabs
- Use `const` for imports and immutable values (older code may use `var`)
- TypeScript files should have explicit type annotations for function parameters and return types
