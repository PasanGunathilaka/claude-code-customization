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

module.exports = {
  listBooks,
  findBookById,
};