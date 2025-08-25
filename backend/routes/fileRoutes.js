const express = require('express');
const multer = require('multer');
const { uploadFile, getFile } = require('../controllers/fileController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post('/upload', protect, upload.single('file'), uploadFile);
router.get('/:fileId', protect, getFile);

module.exports = router;
