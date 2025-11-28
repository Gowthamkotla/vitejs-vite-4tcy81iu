// server/server.js
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { analyzeFinancials } = require('./ai_logic'); // Import your JS logic

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Mock Transaction Data
const transactions = [
  {
    id: '1',
    date: '2025-11-20',
    amount: 15000,
    category: 'Electronics',
    merchant: 'Croma',
    type: 'debit',
  },
  {
    id: '2',
    date: '2025-11-22',
    amount: 85000,
    category: 'Salary',
    merchant: 'Tech Corp',
    type: 'credit',
  },
];

app.get('/api/transactions', (req, res) => {
  res.json(transactions);
});

// Upload Handling
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // In StackBlitz, we might not have permission to write files easily,
    // so we simulate the upload without saving to disk for stability.
    cb(null, '/tmp/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
// Use memoryStorage for StackBlitz compatibility (avoids "folder not found" errors)
const upload = multer({ storage: multer.memoryStorage() });

app.post('/api/upload', upload.array('files'), (req, res) => {
  console.log('File received, running AI analysis...');

  // Run the JavaScript Logic
  const result = analyzeFinancials();

  // Simulate a slight delay to look like "Processing"
  setTimeout(() => {
    res.json({
      success: true,
      ...result,
    });
  }, 1500);
});

// Add this route to check if server is alive
app.get('/', (req, res) => {
  res.send('✅ Backend is running successfully!');
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
