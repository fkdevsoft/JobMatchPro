const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const excelService = require('../services/excelService');
const path = require('path');
const fs = require('fs');

// GET all job descriptions
router.get('/', (req, res) => {
  try {
    const jds = excelService.readJDs();
    res.json(jds);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch job descriptions' });
  }
});

// POST new job description
router.post('/', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    if (!req.body.title || req.body.title.trim() === '') {
      // Delete uploaded file if title is missing
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Title is required' });
    }
    
    if (req.body.title.length > 100) {
      // Delete uploaded file if title is too long
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Title must be 100 characters or less' });
    }
    
    const jdData = {
      title: req.body.title.trim(),
      fileName: req.file.originalname,
      filePath: req.file.path
    };
    
    const newJD = excelService.writeJD(jdData);
    res.status(201).json(newJD);
  } catch (error) {
    // Delete uploaded file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Failed to create job description' });
  }
});

// DELETE job description
router.delete('/:id', (req, res) => {
  try {
    const id = req.params.id;
    const deletedJD = excelService.deleteJD(id);
    
    if (!deletedJD) {
      return res.status(404).json({ error: 'Job description not found' });
    }
    
    // Delete the file
    if (deletedJD.FilePath && fs.existsSync(deletedJD.FilePath)) {
      fs.unlinkSync(deletedJD.FilePath);
    }
    
    res.json({ message: 'Job description deleted successfully', deletedJD });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete job description' });
  }
});

module.exports = router;

