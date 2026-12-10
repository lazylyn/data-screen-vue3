import http from 'node:http'
import { performance } from 'node:perf_hooks'

const base = process.argv[2] ?? 'http://127.0.0.1:4173'
const target = process.argv[3] ?? '/'
const concurrency = Number(process.argv[4] ?? 100)
const total = Number(process.argv[5] ?? 2000)
const url = new URL(target, base)

const agent = new http.Agent({ keepAlive: true, maxSockets: concurrency })

function request() {
  return new Promise((resolve) => {
    const started = performance.now()
    const req = http.get(
      {
        hostname: url.hostname,
        port: url.port,
        path: `${url.pathname}${url.search}`,
        agent,
        headers: { 'accept-encoding': 'gzip' },
      },
      (res) => {
        let bytes = 0
        res.on('data', (chunk) => {
          bytes += chunk.length
        })
        res.on('end', () => {
          resolve({
            ok: res.statusCode === 200,
            status: res.statusCode ?? 0,
            ms: performance.now() - started,
            bytes,
          })
        })
      },
    )
    req.setTimeout(15000, () => req.destroy(new Error('timeout')))
    req.on('error', (error) => {
      resolve({
        ok: false,
        status: 0,
        ms: performance.now() - started,
        bytes: 0,
        error: error.code ?? error.message,
      })
    })
  })
}

async function warmup() {
  await Promise.all(Array.from({ length: 50 }, request))
}

function percentile(sorted, p) {
  if (!sorted.length) return 0
  const index = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)
  return sorted[index]
}

async function run() {
  await warmup()
  let cursor = 0
  const results = []
  const started = performance.now()

  async function worker() {
    while (true) {
      const index = cursor++
      if (index >= total) return
      results.push(await request())
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker))
  const duration = (performance.now() - started) / 1000

  const latencies = results.filter((item) => item.ok).map((item) => item.ms).sort((a, b) => a - b)
  const errors = results.filter((item) => !item.ok)
  const bytes = results.reduce((sum, item) => sum + item.bytes, 0)

  console.log(
    JSON.stringify(
      {
        target,
        concurrency,
        requests: total,
        duration: Number(duration.toFixed(2)),
        qps: Math.round(total / duration),
        success: results.length - errors.length,
        failed: errors.length,
        status: Object.entries(
          results.reduce((acc, item) => {
            acc[item.status] = (acc[item.status] ?? 0) + 1
            return acc
          }, {}),
        ).map(([status, count]) => `${status}:${count}`),
        latencyMs: {
          min: Number((latencies[0] ?? 0).toFixed(2)),
          p50: Number(percentile(latencies, 50).toFixed(2)),
          p90: Number(percentile(latencies, 90).toFixed(2)),
          p95: Number(percentile(latencies, 95).toFixed(2)),
          p99: Number(percentile(latencies, 99).toFixed(2)),
          max: Number((latencies.at(-1) ?? 0).toFixed(2)),
        },
        throughputMBps: Number((bytes / 1024 / 1024 / duration).toFixed(2)),
        errors: errors.slice(0, 5).map((item) => item.error ?? item.status),
      },
      null,
      2,
    ),
  )
}

run().finally(() => agent.destroy())
