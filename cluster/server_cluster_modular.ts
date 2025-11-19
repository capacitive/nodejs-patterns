import cluster from 'cluster'

if (cluster.isPrimary) {
  // Only import and execute primary logic in primary process
  require('./server_cluster_primary')
} else {
  // Only import and execute worker logic in worker processes
  require('./server_cluster_worker')
}
