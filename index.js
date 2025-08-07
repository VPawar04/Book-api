const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // Middleware to parse JSON bodies

// ✅ Root route
app.get('/', (req, res) => {
  res.send('Welcome to the Books API!');
});

// ✅ In-memory store for books
let books = [
    { id: "1", title: "The Alchemist", author: "Paulo Coelho" },
  { id: "2", title: "Atomic Habits", author: "James Clear" },
  { id: "3", title: "1984", author: "George Orwell" }
]; // Each book will have { id, title, author }

// ✅ GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// ✅ POST a new book
app.post('/books', (req, res) => {
  const { id, title, author } = req.body;
  if (!id || !title || !author) {
    return res.status(400).json({ error: 'Please provide id, title, and author' });
  }

  books.push({ id, title, author });
  res.status(201).json({ message: 'Book added successfully', book: { id, title, author } });
});

// ✅ PUT update a book by ID
app.put('/books/:id', (req, res) => {
  const bookId = req.params.id;
  const { title, author } = req.body;

  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  if (title) book.title = title;
  if (author) book.author = author;

  res.json({ message: 'Book updated successfully', book });
});

// ✅ DELETE a book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = req.params.id;
  const index = books.findIndex(b => b.id === bookId);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  books.splice(index, 1);
  res.json({ message: 'Book deleted successfully' });
});

// ✅ Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
