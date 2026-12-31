const path = require('path');
const express = require('express');
const multer = require('multer');
const { bySlug } = require('../pages');

const router = express.Router();

const UPLOAD_DIR = path.join(__dirname, '..', '..', 'uploads');
const FILES_DIR = path.join(__dirname, '..', '..', 'public', 'files');

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/[^\w.-]/g, '_')}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
});

router.get('/elements/:slug', (req, res, next) => {
  const page = bySlug.get(req.params.slug);
  if (!page) return next();
  res.render(`elements/${page.slug}`, { title: page.title, page });
});

// Renders the upload page with a result (or error) instead of JSON, so UI tests can assert on it.
function renderUpload(res, status, locals) {
  const page = bySlug.get('file-upload');
  res.status(status).render('elements/file-upload', { title: page.title, page, ...locals });
}

router.post('/elements/file-upload', (req, res) => {
  upload.array('files', 5)(req, res, (err) => {
    if (err) return renderUpload(res, 400, { error: err.message });
    if (!req.files?.length) return renderUpload(res, 400, { error: 'Please choose at least one file to upload' });
    const uploaded = req.files.map((f) => ({ name: f.originalname, size: f.size, type: f.mimetype }));
    renderUpload(res, 200, { uploaded });
  });
});

router.get('/download/:file', (req, res, next) => {
  const file = path.basename(req.params.file);
  res.download(path.join(FILES_DIR, file), file, (err) => {
    if (err && !res.headersSent) next();
  });
});

// Returns any HTTP status code, e.g. /status/404, for link and API-status practice.
router.get('/status/:code', (req, res) => {
  const code = Number(req.params.code);
  if (!Number.isInteger(code) || code < 200 || code > 599) return res.status(400).send('Invalid status code');
  if (code >= 300 && code < 400) return res.redirect(code, '/elements/links');
  res.status(code).send(`This page returned a ${code} status code.`);
});

// Responds after a delay so tests can practise waiting for network-driven UI.
router.get('/api/delay', (req, res) => {
  const ms = Math.min(Math.max(Number(req.query.ms) || 2000, 0), 10000);
  setTimeout(() => res.json({ message: `Loaded after ${ms}ms`, delay: ms, time: new Date().toISOString() }), ms);
});

router.get('/frames/:name', (req, res, next) => {
  if (!['frame1', 'frame2', 'parent', 'child'].includes(req.params.name)) return next();
  res.render(`frames/${req.params.name}`);
});

router.get('/sample', (req, res) => res.render('pages/sample', { title: 'Sample Page' }));

module.exports = router;
