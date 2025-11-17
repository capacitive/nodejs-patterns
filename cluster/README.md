## Nodejs Cluster Module

The cluster module contains a set of functions and properties that help us
forking processes to take advantage of multi-core systems. It is propably the first level of scalability
you will handle in your node application, specifically if you are working on an HTTP server, before going to higher scalability levels (vertically and/or horizontally in different machines)

- A single instance of Node.js runs in a single thread. To take advantage of multi-core
systems the user will sometimes want to launch a cluster of Node.js processes to handle
the load.
- The cluster module allows easy creation of child processes that all share server ports.
- The worker (child) processes are spawned using the `child_process.fork()` method, so
that they can communicate with the parent via IPC and pass server handles back and
forth. The `child_process.fork()` method is a special case of `child_process.spawn()`
used specifically to spawn new Node.js processes. Like `child_process.spawn()`, a
ChildProcess object is returned. The returned ChildProcess will have an additional
communication channel built-in that allows messages to be passed back and forth
between the parent and child, through the send() method. See subprocess.sen() for
details.
- It is important to keep in mind that spawned Node.js child processes are independent
of the parent with exception of the IPC communication channel that is established
between the two. Each process has its own memory, with their own V8 instances.
Because of the additional resource allocations required, spawning a large number of
child Node.js processes is not recommended.

1. https://nodejs.org/api/cluster.html
2. http://www.includehelp.com/c-programs/c-fork-function-linux-example.aspx
3. https://en.wikipedia.org/wiki/Inter-process_communication
