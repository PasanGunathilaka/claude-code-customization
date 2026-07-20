const express = require("express");
const bookService = require("../services/bookService");

const router = express.Router();

router.get("/", (request, response) => {
  const books = bookService.listBooks();

  response.json(books);
});

router.get("/:id", (request, response) => {
  const book = bookService.findBookById(request.params.id);

  if (!book) {
    return response.status(404).json({
      message: "Book not found",
    });
  }

  return response.json(book);
});

router.delete("/:id", (request, response) => {
  const deletedBook = bookService.deleteBook(request.params.id);

  if (!deletedBook) {
    return response.status(404).json({
      message: "Book not found",
    });
  }

  return response.status(204).send();
});

module.exports = router;