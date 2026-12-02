import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ES Module mode
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Block direct HTTP access to server/config files
app.use((req, res, next) => {
  const blocked = new Set(['/server.js', '/package.json', '/package-lock.json', '/metadata.json']);
  if (blocked.has(req.path)) {
    return res.status(404).end();
  }
  next();
});

// Serve static guides: / (Landing), /tableau/ (Tableau Guide), /python/ (Python Guide)
app.use(express.static(__dirname, { dotfiles: 'ignore' }));

// Fallback unknown routes to the Learning Hub landing page
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
