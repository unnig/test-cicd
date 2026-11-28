import express from 'express';

export const app = express();

app.get('/', (_req, res) => {
  res.json({ message: 'Hello from my DevOps pipeline!', version: '1.0.0' });
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});