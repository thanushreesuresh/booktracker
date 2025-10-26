import React from 'react';
import { FaEdit, FaTrash, FaStar } from 'react-icons/fa';

const BookCard = ({ book, onEdit, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'read':
        return 'status-read';
      case 'currently-reading':
        return 'status-currently-reading';
      case 'want-to-read':
        return 'status-want-to-read';
      default:
        return '';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'read':
        return 'Read';
      case 'currently-reading':
        return 'Reading';
      case 'want-to-read':
        return 'Want to Read';
      default:
        return status;
    }
  };

  const renderStars = (rating) => {
    if (!rating) return null;
    
    return (
      <div className="book-rating">
        <div className="stars">
          {[...Array(5)].map((_, i) => (
            <FaStar 
              key={i} 
              style={{ 
                color: i < rating ? '#ffd700' : '#ddd',
                fontSize: '14px'
              }} 
            />
          ))}
        </div>
        <span style={{ fontSize: '0.9rem', color: '#666' }}>
          {rating}/5
        </span>
      </div>
    );
  };

  return (
    <div className="book-card">
      <div className={`status-badge ${getStatusClass(book.status)}`}>
        {getStatusText(book.status)}
      </div>
      
      <img 
        src={`http://localhost:5000/uploads/${book.image}`} 
        alt={book.title}
        className="book-image"
        onError={(e) => {
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
        }}
      />
      
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        
        {book.description && (
          <p className="book-description">{book.description}</p>
        )}
        
        {renderStars(book.rating)}
        
        <div className="book-actions">
          <button 
            className="btn btn-edit"
            onClick={() => onEdit(book)}
          >
            <FaEdit style={{ marginRight: '5px' }} />
            Edit
          </button>
          <button 
            className="btn btn-delete"
            onClick={() => onDelete(book._id)}
          >
            <FaTrash style={{ marginRight: '5px' }} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
