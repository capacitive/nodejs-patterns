import http from 'k6/http'
import { group } from 'k6'

export const options = {
  vus: 10,
  iterations: 10,
  duration: '20s',
}

// export const options = {
//   scenarios: {
//     //scenario for single process worker:
//     single: {
//       executor: 'shared-iterations',
//       exec: 'single',
//       vus: 10,
//       iterations: 10,
//     },
//     //scenario for cluster of process workers:
//     cluster: {
//       executor: 'shared-iterations',
//       exec: 'cluster',
//       vus: 10,
//       iterations: 10,
//     },
//     //scenario for cluster workers using Rust native module:
//     compute: {
//       executor: 'shared-iterations',
//       exec: 'compute',
//       vus: 10,
//       iterations: 10,
//     },
//   },
// }

export default function () {
  group('single process worker'),
    function () {
      http.get('http://localhost:9065/')
    }

  group('cluster process workers'),
    function () {
      http.get('http://localhost:9066/cluster')
    }

  group('cluster process native module workers'),
    function () {
      http.get('http://localhost:9067/compute')
    }
}

// export function cluster() {
//   http.get('http://localhost:9066/cluster')
// }

// export function compute() {
//   http.get('http://localhost:9067/compute')
// }
