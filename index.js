const express = require("express");
const app = express();
const cors = require("cors");

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

const { initializeDatabase } = require("./db/db.connect");
const Book = require("./models/book.models");

app.use(express.json());

initializeDatabase();

async function saveBook(book) {
  try {
    const bookData = new Book(book);
    await bookData.save();
    return bookData;
  } catch (error) {
    throw error;
  }
}

app.post("/books", async (req, res) => {
  try {
    const book = await saveBook(req.body);
    res.status(201).json({ message: "Book saved successfully.", book: book });
  } catch (error) {
    res.status(500).json({ error: "Error while saving book in DB" });
  }
});

app.get("/books", async (req, res) => {
  try {
    const books = await Book.find({});
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ error: "Error while fetching books from DB" });
  }
});

app.get("/books/:title", async (req, res) => {
  try {
    const book = await Book.findOne({ title: req.params.title });
    if (book) {
      res.status(200).json(book);
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while fetching book from DB" });
  }
});

app.get("/books/author/:author", async (req, res) => {
  try {
    const books = await Book.find({ author: req.params.author });
    if (books.length > 0) {
      res.status(200).json(books);
    } else {
      res.status(404).json({ message: "No books found for this author" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while fetching books from DB" });
  }
});

app.get("/book/genre", async (req, res) => {
  try {
    const books = await Book.find({ genre: "Business" });
    if (books.length > 0) {
      res.status(200).json(books);
    } else {
      res.status(404).json({ message: "No books found for this genre" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while fetching books from DB" });
  }
});

app.get("/book/release", async (req, res) => {
  try {
    const books = await Book.find({ publishedYear: 2012 });
    if (books.length > 0) {
      res.status(200).json(books);
    } else {
      res
        .status(404)
        .json({ message: "No books found released after this year" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while fetching books from DB" });
  }
});

app.post("/books/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (book) {
      res
        .status(200)
        .json({ message: "Book updated successfully.", book: book });
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while updating book in DB" });
  }
});

app.post("/book/title/:title", async (req, res) => {
  try {
    const book = await Book.findOneAndUpdate(
      { title: req.params.title },
      req.body,
      { new: true }
    );
    if (book) {
      res
        .status(200)
        .json({ message: "Book updated successfully.", book: book });
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while updating book in DB" });
  }
});

app.delete("/books/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (book) {
      res.status(200).json({ message: "Book deleted successfully." });
    } else {
      res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while deleting book from DB" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
