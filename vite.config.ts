import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";
import authAssistantHandler from './api/auth-assistant.js';

function readJsonBody(request: import('node:http').IncomingMessage) {
  return new Promise<unknown>((resolve, reject) => {
    let body = '';
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 16_000) reject(new Error('Request body too large'));
    });
    request.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); } catch { reject(new Error('Invalid JSON')); }
    });
    request.on('error', reject);
  });
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    build: {
      sourcemap: 'hidden',
    },
    plugins: [
    react({
      babel: {
        plugins: [
          'react-dev-locator',
        ],
      },
      }),
      tsconfigPaths(),
      {
        name: 'auth-assistant-dev-api',
        configureServer(server) {
          server.middlewares.use('/api/auth-assistant', async (request, response, next) => {
            if (request.method !== 'POST') return next();
            try {
              const apiRequest = request as typeof request & { body?: unknown };
              apiRequest.body = await readJsonBody(request);
              const apiResponse = Object.assign(response, {
                status(code: number) { response.statusCode = code; return apiResponse; },
                json(data: unknown) { response.setHeader('Content-Type', 'application/json'); response.end(JSON.stringify(data)); },
              });
              const previousKey = process.env.DEEPSEEK_API_KEY;
              process.env.DEEPSEEK_API_KEY = env.DEEPSEEK_API_KEY || previousKey;
              await authAssistantHandler(apiRequest, apiResponse);
            } catch {
              response.statusCode = 400;
              response.setHeader('Content-Type', 'application/json');
              response.end(JSON.stringify({ error: '请求格式不正确。' }));
            }
          });
        },
      },
    ],
  };
})
