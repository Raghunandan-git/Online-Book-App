import express from "express";
import {
    getAllBooks,
    getBooksByAuthor,
    getBooksByISBN,
    getBooksByTitle
} from "../Controllers/bookController.js";

const router = express.Router();

router.get('/',getAllBooks);//Task-1
router.get('/isbn/:isbn',getBooksByISBN);//Task-2
router.get('/author/:author',getBooksByAuthor);//Task-3
router.get('/title/:title',getBooksByTitle);//Task-4

export default router;