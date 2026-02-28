import express from 'express';

const app = express();
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'CaseForge API' });
});

app.post('/api/session/export', (req, res) => {
  res.json({ ok: true, payload: req.body });
});

const port = process.env.PORT || 8787;
app.listen(port, () => {
  console.log(`CaseForge backend listening on ${port}`);
});
