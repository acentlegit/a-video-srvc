import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import livekitRoutes from './routes/livekit';
import v1Routes from './routes/v1';
import mediaRoutes from './routes/media';

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '4000', 10);

app.use(cors());
app.use(express.json());

// API Info for integrators
app.get('/', (_, res) => res.json({
  name: 'Video Call Platform API',
  version: '1.0',
  status: 'running',
  documentation: '/api/docs',
  endpoints: {
    health: '/health',
    v1: '/api/v1',
    legacy: '/api/livekit', // backward compatible
  },
}));

app.get('/health', (_, res) => res.json({
  status: 'OK',
  timestamp: new Date().toISOString(),
  version: '1.0',
}));

// OpenAPI spec (for integrators)
app.get('/api/docs', (_, res) => {
  try {
    const specPath = path.resolve(process.cwd(), 'openapi.json');
    const spec = JSON.parse(fs.readFileSync(specPath, 'utf-8'));
    res.json(spec);
  } catch {
    res.status(404).json({ error: 'API docs not found' });
  }
});

// v1 APIs (integrator-facing, API key optional when REQUIRE_API_KEY=false)
app.use('/api/v1', v1Routes);

// Legacy routes (demo frontend, no API key)
app.use('/api/livekit', livekitRoutes);
app.use('/api/livekit/media', mediaRoutes);

app.listen(PORT, () => {
  const base = process.env.API_BASE_URL ? `${process.env.API_BASE_URL}` : `port ${PORT}`;
  console.log(`🚀 Video Call API running on ${base}`);
  console.log(`📊 Health: /health`);
});
