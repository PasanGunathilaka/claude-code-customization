const books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
  },
  {
    id: 2,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt and David Thomas",
  },
];

function getAll() {
  return books;
}

function getById(id) {
  return books.find((book) => book.id === id);
}

function removeById(id) {
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    return undefined;
  }

  return books.splice(index, 1)[0];
}

module.exports = {
  getAll,
  getById,
  removeById,
};