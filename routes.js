const multer = require('multer');

module.exports = function registerRoutes(app) {
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024, files: 1 } });
  app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'File required' });
    res.json({ name: req.file.originalname, type: req.file.mimetype, size: req.file.size });
  });
  app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) return res.status(400).json({ error: err.message });
    next(err);
  });
};
