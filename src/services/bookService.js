const bookStore = require("../data/bookStore");

function listBooks() {
  return bookStore.getAll();
}

function findBookById(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId)) {
    return null;
  }

  return bookStore.getById(numericId);
}

function deleteBook(id) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId)) {
    return null;
  }

  return bookStore.removeById(numericId);
}

module.exports = {
  listBooks,
  findBookById,
  deleteBook,
};