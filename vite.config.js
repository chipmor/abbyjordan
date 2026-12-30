import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Netlify functions only run on Netlify. This plugin runs them inside the
// Vite dev server at /.netlify/functions/<name>, so the admin page works on
// the normal `npm run dev` address. Variables from .env (such as
// ADMIN_PASSWORD) are made available to the function.
function netlifyFunctionsDev(env) {
  const functionsDir = path.resolve(process.cwd(), 'netlify/functions')

  return {
    name: 'netlify-functions-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const prefix = '/.netlify/functions/'
        if (!req.url || !req.url.startsWith(prefix)) return next()

        const name = req.url.slice(prefix.length).split('?')[0]
        const file = path.join(functionsDir, `${name}.mjs`)
        if (!fs.existsSync(file)) return next()

        if (env.ADMIN_PASSWORD && !process.env.ADMIN_PASSWORD) {
          process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD
        }

        try {
          const chunks = []
          for await (const chunk of req) chunks.push(chunk)
          const body = chunks.length ? Buffer.concat(chunks) : undefined

          const mod = await server.ssrLoadModule(file)
          const request = new Request(`http://localhost${req.url}`, {
            method: req.method,
            headers: req.headers,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body,
          })
          const response = await mod.default(request)

          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (err) {
          server.config.logger.error(`Netlify function "${name}" failed: ${err.message}`)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: 'Local function error. See the terminal.' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), netlifyFunctionsDev(env)],
    server: {
      port: 3000,
      open: true,
    },
  }
})
