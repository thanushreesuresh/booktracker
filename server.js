const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Load environment variables
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Simple in-memory storage for now (instead of MongoDB)
let books = [];
const dataFile = path.join(__dirname, 'data', 'books.json');

// Create data directory if it doesn't exist
if (!fs.existsSync(path.dirname(dataFile))) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
}

// Load books from file
if (fs.existsSync(dataFile)) {
  try {
    const data = fs.readFileSync(dataFile, 'utf8');
    books = JSON.parse(data);
    console.log(`Loaded ${books.length} books from file`);
  } catch (error) {
    console.error('Error loading books:', error);
  }
}

// Save books to file
const saveBooks = () => {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(books, null, 2));
  } catch (error) {
    console.error('Error saving books:', error);
  }
};

console.log('Using file-based storage instead of MongoDB');

// Routes
app.use('/api/books', require('./routes/books'));

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
