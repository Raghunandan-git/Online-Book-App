import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const booksData = path.join(__dirname, 'book.json');
const reviewsData = path.join(__dirname, 'reviews.json');

// Task-5 => Add a review
export const addReview = async (req, res) => {
  const { isbn } = req.params;
  const { comment, rating } = req.body;
  const userId = req.user.id;

  try {
    // Read books data
    const books = JSON.parse(fs.readFileSync(booksData, 'utf8'));
    const book = books.find(book => book.isbn === isbn);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    // Read reviews data
    const reviews = JSON.parse(fs.readFileSync(reviewsData, 'utf8'));
    const existingReview = reviews.find(review => review.user === userId && review.book === book._id);
    if (existingReview) return res.status(400).json({ message: 'You have already reviewed this book' });

    // Add new review
    const review = {
      user: userId,
      book: book._id,
      comment,
      rating,
    };

    reviews.push(review);

    // Save updated reviews data
    fs.writeFileSync(reviewsData, JSON.stringify(reviews, null, 2));

    res.status(201).json({ message: 'Review added', review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Task-8 => Update a review
export const updateReview = async (req, res) => {
  const { isbn } = req.params;
  const { comment, rating } = req.body;
  const userId = req.user.id;

  try {
    // Read books data
    const books = JSON.parse(fs.readFileSync(booksData, 'utf8'));
    const book = books.find(book => book.isbn === isbn);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    // Read reviews data
    const reviews = JSON.parse(fs.readFileSync(reviewsData, 'utf8'));
    const review = reviews.find(review => review.user === userId && review.book === book._id);

    if (!review) return res.status(404).json({ message: 'Review not found' });

    // Update review fields
    review.comment = comment || review.comment;
    review.rating = rating || review.rating;

    // Save updated reviews data
    fs.writeFileSync(reviewsData, JSON.stringify(reviews, null, 2));

    res.json({ message: 'Review updated', review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Task-9 => Delete a review
export const deleteReview = async (req, res) => {
  const { isbn } = req.params;
  const userId = req.user.id;

  try {
    // Read books data
    const books = JSON.parse(fs.readFileSync(booksData, 'utf8'));
    const book = books.find(book => book.isbn === isbn);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    // Read reviews data
    const reviews = JSON.parse(fs.readFileSync(reviewsData, 'utf8'));
    const reviewIndex = reviews.findIndex(review => review.user === userId && review.book === book._id);

    if (reviewIndex === -1) return res.status(404).json({ message: 'Review not found' });

    // Remove review from reviews array
    reviews.splice(reviewIndex, 1);

    // Save updated reviews data
    fs.writeFileSync(reviewsData, JSON.stringify(reviews, null, 2));

    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
