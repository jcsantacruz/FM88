import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';
import AdmZip from 'adm-zip';

async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProduction = process.env.NODE_ENV === 'production';
  const rootDir = process.cwd();

  // API endpoint to generate and download Netlify ZIP package
  app.get('/api/download-netlify-zip', (req, res) => {
    try {
      const distPath = path.resolve(rootDir, 'dist');

      execSync('npm run build', { cwd: rootDir, stdio: 'inherit' });

      if (!fs.existsSync(distPath)) {
        return res.status(500).json({ error: 'Build directory not found' });
      }

      const zip = new AdmZip();
      zip.addLocalFolder(distPath);
      const zipBuffer = zip.toBuffer();

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename=fm88-netlify.zip');
      res.send(zipBuffer);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.error('Error generating Netlify zip:', error);
      res.status(500).json({ error: 'Failed to generate deployment package', details: message });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(rootDir, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(rootDir, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
