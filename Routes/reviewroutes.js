import express from 'express';
import {
  addReview,
  updateReview,
  deleteReview
} from '../Controllers/reviewController.js';

import protect from '../middleware/auth.js';

const router = express.Router();

// POST: Add a review for a book (logged-in users only)
router.post('/:isbn', protect, addReview);

// PUT: Modify a user's own review (logged-in users only)
router.put('/:isbn', protect, updateReview);

// DELETE: Delete a user's own review (logged-in users only)
router.delete('/:isbn', protect, deleteReview);

export default router;
