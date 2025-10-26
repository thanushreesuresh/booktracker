import React, { useState, useEffect } from 'react';
import { FaTimes, FaImage, FaUpload } from 'react-icons/fa';

const BookModal = ({ book, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    status: 'want-to-read',
    description: '',
    rating: '',
    image: null
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        status: book.status || 'want-to-read',
        description: book.description || '',
        rating: book.rating || '',
        image: null
      });
      setPreviewImage(book.image ? `http://localhost:5000/uploads/${book.image}` : null);
    }
  }, [book]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    return formData.title.trim() && formData.author.trim() && 
           (formData.image || (book && book.image));
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>
        
        <h2 style={{ marginBottom: '20px', color: '#333' }}>
          {book ? 'Edit Book' : 'Add New Book'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Book Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter book title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              placeholder="Enter author name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Reading Status *</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              required
            >
              <option value="want-to-read">Want to Read</option>
              <option value="currently-reading">Currently Reading</option>
              <option value="read">Read</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter book description or your thoughts..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Rating (1-5)</label>
            <select
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
            >
              <option value="">No rating</option>
              <option value="1">1 Star</option>
              <option value="2">2 Stars</option>
              <option value="3">3 Stars</option>
              <option value="4">4 Stars</option>
              <option value="5">5 Stars</option>
            </select>
          </div>

          <div className="form-group">
            <label>Book Cover Image *</label>
            <div className="file-input">
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
                required={!book}
              />
              <label htmlFor="image" className="file-input-label">
                <FaUpload style={{ marginRight: '8px' }} />
                {formData.image ? 'Change Image' : 'Choose Image'}
              </label>
            </div>
            
            {previewImage && (
              <div style={{ marginTop: '10px', textAlign: 'center' }}>
                <img
                  src={previewImage}
                  alt="Preview"
                  style={{
                    maxWidth: '200px',
                    maxHeight: '200px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    border: '2px solid #e1e5e9'
                  }}
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={!isFormValid() || isSubmitting}
          >
            {isSubmitting ? 'Saving...' : (book ? 'Update Book' : 'Add Book')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookModal;
