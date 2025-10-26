import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from './components/BookCard';
import BookModal from './components/BookModal';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [books, activeTab]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterBooks = () => {
    if (activeTab === 'all') {
      setFilteredBooks(books);
    } else {
      setFilteredBooks(books.filter(book => book.status === activeTab));
    }
  };

  const handleAddBook = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`/api/books/${bookId}`);
        setBooks(books.filter(book => book._id !== bookId));
      } catch (error) {
        console.error('Error deleting book:', error);
        alert('Error deleting book. Please try again.');
      }
    }
  };

  const handleBookSubmit = async (bookData) => {
    try {
      const formData = new FormData();
      formData.append('title', bookData.title);
      formData.append('author', bookData.author);
      formData.append('status', bookData.status);
      formData.append('description', bookData.description || '');
      formData.append('rating', bookData.rating || '');
      
      if (bookData.image) {
        formData.append('image', bookData.image);
      }

      let response;
      if (editingBook) {
        response = await axios.put(`/api/books/${editingBook._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setBooks(books.map(book => 
          book._id === editingBook._id ? response.data : book
        ));
      } else {
        response = await axios.post('/api/books', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setBooks([response.data, ...books]);
      }

      setIsModalOpen(false);
      setEditingBook(null);
    } catch (error) {
      console.error('Error saving book:', error);
      alert('Error saving book. Please try again.');
    }
  };

  const getTabCount = (status) => {
    if (status === 'all') return books.length;
    return books.filter(book => book.status === status).length;
  };

  if (loading) {
    return (
      <div className="loading">
        <div>Loading your books...</div>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>📚 Book Tracker</h1>
          <p>Track your reading journey with beautiful book covers</p>
        </header>

        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Books ({getTabCount('all')})
          </button>
          <button 
            className={`tab ${activeTab === 'read' ? 'active' : ''}`}
            onClick={() => setActiveTab('read')}
          >
            Read ({getTabCount('read')})
          </button>
          <button 
            className={`tab ${activeTab === 'currently-reading' ? 'active' : ''}`}
            onClick={() => setActiveTab('currently-reading')}
          >
            Currently Reading ({getTabCount('currently-reading')})
          </button>
          <button 
            className={`tab ${activeTab === 'want-to-read' ? 'active' : ''}`}
            onClick={() => setActiveTab('want-to-read')}
          >
            Want to Read ({getTabCount('want-to-read')})
          </button>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="empty-state">
            <h3>No books found</h3>
            <p>
              {activeTab === 'all' 
                ? "Start by adding your first book!" 
                : `No books in the ${activeTab.replace('-', ' ')} category yet.`
              }
            </p>
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.map(book => (
              <BookCard
                key={book._id}
                book={book}
                onEdit={handleEditBook}
                onDelete={handleDeleteBook}
              />
            ))}
          </div>
        )}

        <button className="add-book-btn" onClick={handleAddBook}>
          +
        </button>

        {isModalOpen && (
          <BookModal
            book={editingBook}
            onSubmit={handleBookSubmit}
            onClose={() => {
              setIsModalOpen(false);
              setEditingBook(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
