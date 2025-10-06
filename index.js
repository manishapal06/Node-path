// Import dependencies
const express = require('express');
const getFileInfo = require('./fileinfo');
const parseUrl = require('./urlparser');

// Initialize express app
const app = express();
const PORT = 3000;

// ---------------- ROUTES ----------------

// 1️⃣ Test route
app.get('/test', (req, res) => {
  res.send('Test route is working!');
});

// 2️⃣ Route: /fileinfo?filepath=folder/sample.txt
app.get('/fileinfo', (req, res) => {
  const filePath = req.query.filepath;

  const info = getFileInfo(filePath);

  if (info.error) {
    return res.status(400).json(info);
  }

  res.json(info);
});

// 3️⃣ Route: /parseurl?url=https://masaischool.com/course?name=backend&duration=6weeks
app.get('/parseurl', (req, res) => {
  const fullUrl = req.query.url;

  const result = parseUrl(fullUrl);

  if (result.error) {
    return res.status(400).json(result);
  }

  res.json(result);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
