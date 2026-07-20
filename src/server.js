const express = require("express");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (request, response) => {
  response.json({
    status: "healthy",
  });
});

app.use("/api/books", bookRoutes);

app.listen(port, () => {
  console.log(`Book API is running on http://localhost:${port}`);
});