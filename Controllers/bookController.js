import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const booksFilePath = path.join(__dirname, '../data/book.json');

// Task 1: Get all books
export const getAllBooks = (req, res) => {
  try {
    const data = fs.readFileSync(booksFilePath, 'utf-8');
    const books = JSON.parse(data);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Task 2: Get books by ISBN
export const getBooksByISBN = (req, res) => {
  try {
    const data = fs.readFileSync(booksFilePath, 'utf-8');
    const books = JSON.parse(data);
    const isbn = req.params.isbn;
    const book = books.find(book => book.isbn === isbn);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ message: 'Book not found' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Task 3: Get books by author
export const getBooksByAuthor = (req, res) => {
  try {
    const data = fs.readFileSync(booksFilePath, 'utf-8');
    const books = JSON.parse(data);
    const author = req.params.author;
    const filteredBooks = books.filter(book => book.author === author);
    res.json(filteredBooks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Task 4: Get books by title
export const getBooksByTitle = (req, res) => {
  try {
    const data = fs.readFileSync(booksFilePath, 'utf-8');
    const books = JSON.parse(data);
    const title = req.params.title;
    const filteredBooks = books.filter(book => book.title === title);
    res.json(filteredBooks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};