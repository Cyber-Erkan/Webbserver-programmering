// routes/shop.js
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Läs in JSON-data här
const dataPath = path.join(__dirname, '..', 'data.json');
const jsonData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

router.get('/', (req, res, next) => {
  res.render('index', { names: jsonData.japanska_namn });
});

router.get('/nextpage', (req, res, next) => {
  res.render('index1', {});
});

router.get('/nextpage2', (req, res, next) => {
  res.render('page2', {});
});

module.exports = router;
