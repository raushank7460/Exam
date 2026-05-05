const express = require("express");
const Book = require("../models/bookModel");


const getAllBook = async (req, res) => {
    try {
        const book = await Book.find();

        res.status(200).json({
            success: true,
           
            data: book,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const createBook = async (req, res) => {
    try {
        const book = new Book(req.body);
        const savedBook = await book.save();

        res.status(201).json({
            success: true,
            data: savedBook,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const getBookById = async (req, res) => {
    try {
        const {id} = req.params;

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        res.status(200).json({
            success: true,
            data: book,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const updateBook = async (req, res) => {
    try {
        const {id} = req.params;

        const updatedBook = await Book.findByIdAndUpdate(id,req.body, { new: true,runValidators: true  });
        

        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        res.status(200).json({
            success: true,
            data: updatedBook,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const deleteBook = async (req, res) => {
    try {
        const {id} = req.params;

        const book = await Book.findByIdAndDelete(id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Book deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getAllBook,
    createBook,
    getBookById,
    updateBook,
    deleteBook,
};