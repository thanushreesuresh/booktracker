# 📚 Book Tracker

A beautiful MERN stack application for tracking your reading journey. Upload pictures of books you've read, want to read, and are currently reading.

## Features

- 📖 **Three Reading Categories**: Track books you've read, want to read, and are currently reading
- 📸 **Image Upload**: Upload book cover images to make your library visually appealing
- ⭐ **Rating System**: Rate books from 1-5 stars
- 📝 **Book Details**: Add descriptions and author information
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 🔍 **Filtering**: Filter books by reading status
- ✏️ **Edit & Delete**: Full CRUD operations for your book collection

## Tech Stack

- **Frontend**: React.js with modern CSS
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose
- **File Upload**: Multer for image handling
- **Styling**: Custom CSS with gradients and animations

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd book-tracker
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/booktracker
   PORT=5000
   NODE_ENV=development
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

## Running the Application

### Development Mode

Run both frontend and backend concurrently:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:3000`

### Production Mode

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## API Endpoints

- `GET /api/books` - Get all books
- `GET /api/books/status/:status` - Get books by status
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

## Project Structure

```
book-tracker/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js         # Main App component
│   │   └── index.js       # Entry point
│   └── package.json
├── models/                # MongoDB models
│   └── Book.js
├── routes/                # API routes
│   └── books.js
├── uploads/               # Image uploads directory
├── server.js             # Express server
└── package.json
```

## Usage

1. **Add a Book**: Click the "+" button to add a new book
2. **Upload Image**: Select a book cover image (supports JPG, PNG, GIF, WebP)
3. **Fill Details**: Enter title, author, status, description, and rating
4. **Filter Books**: Use the tabs to filter by reading status
5. **Edit/Delete**: Click edit or delete buttons on book cards

## Features in Detail

### Book Categories
- **Want to Read**: Books you plan to read
- **Currently Reading**: Books you're reading now
- **Read**: Books you've finished reading

### Image Management
- Upload book cover images
- Automatic image optimization
- Fallback for missing images
- Image preview in modal

### Rating System
- 1-5 star rating system
- Visual star display
- Optional rating (can be left blank)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Happy reading! 📚✨
