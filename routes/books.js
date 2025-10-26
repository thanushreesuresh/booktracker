const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Simple in-memory storage (shared with server.js)
let books = [];
const dataFile = path.join(__dirname, '..', 'data', 'books.json');

// Load books from file
if (fs.existsSync(dataFile)) {
  try {
    const data = fs.readFileSync(dataFile, 'utf8');
    books = JSON.parse(data);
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

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'book-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// GET all books
router.get('/', (req, res) => {
  try {
    const sortedBooks = books.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    res.json(sortedBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET books by status
router.get('/status/:status', (req, res) => {
  try {
    const { status } = req.params;
    const filteredBooks = books.filter(book => book.status === status)
      .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    res.json(filteredBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single book
router.get('/:id', (req, res) => {
  try {
    const book = books.find(b => b.id === req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new book
router.post('/', upload.single('image'), (req, res) => {
  try {
    const { title, author, status, description, rating } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' });
    }

    const book = {
      id: Date.now().toString(),
      title,
      author,
      status,
      image: req.file.filename,
      description: description || '',
      rating: rating ? parseInt(rating) : undefined,
      dateAdded: new Date().toISOString(),
      dateCompleted: status === 'read' ? new Date().toISOString() : undefined
    };

    books.push(book);
    saveBooks();
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update book
router.put('/:id', upload.single('image'), (req, res) => {
  try {
    const { title, author, status, description, rating } = req.body;
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    
    if (bookIndex === -1) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const book = books[bookIndex];
    
    // Delete old image if new image is uploaded
    if (req.file && book.image) {
      const oldImagePath = path.join('uploads', book.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    // Update book data
    books[bookIndex] = {
      ...book,
      title,
      author,
      status,
      description: description || '',
      rating: rating ? parseInt(rating) : undefined,
      image: req.file ? req.file.filename : book.image,
      dateCompleted: status === 'read' ? new Date().toISOString() : book.dateCompleted
    };

    saveBooks();
    res.json(books[bookIndex]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE book
router.delete('/:id', (req, res) => {
  try {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    if (bookIndex === -1) {
      return res.status(404).json({ message: 'Book not found' });
    }

    const book = books[bookIndex];

    // Delete associated image
    if (book.image) {
      const imagePath = path.join('uploads', book.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    books.splice(bookIndex, 1);
    saveBooks();
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
