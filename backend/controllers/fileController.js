const File = require('../models/File');
const { GridFSBucket } = require('mongodb');
const mongoose = require('mongoose');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const uploadFile = async (req, res) => {
  const { file } = req;
  const { userId } = req.user;

  const bucket = new GridFSBucket(mongoose.connection.db, {
    bucketName: 'uploads',
  });

  const uploadStream = bucket.openUploadStream(file.originalname, {
    contentType: file.mimetype,
  });

  fs.createReadStream(file.path).pipe(uploadStream);

  uploadStream.on('finish', async () => {
    const newFile = new File({
      filename: file.originalname,
      contentType: file.mimetype,
      size: file.size,
      fileId: uploadStream.id,
      userId,
    });

    await newFile.save();
    fs.unlinkSync(file.path); 

    res.status(201).json({ message: 'File uploaded successfully' });
  });
};

const getFile = async (req, res) => {
  const { fileId } = req.params;
  const file = await File.findById(fileId);

  if (!file) {
    return res.status(404).json({ message: 'File not found' });
  }

  const bucket = new GridFSBucket(mongoose.connection.db, {
    bucketName: 'uploads',
  });

  const downloadStream = bucket.openDownloadStream(file.fileId);

  res.set('Content-Type', file.contentType);
  downloadStream.pipe(res);
};

module.exports = { uploadFile, getFile };
