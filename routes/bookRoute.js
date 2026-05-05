const express = require("express");
const {
    getAllBook,
    createBook,
    getBookById,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

const router = express.Router();

router.get("/books", getAllBook);
router.post("/books", createBook);
router.get("/books/:id", getBookById);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);

module.exports = router;