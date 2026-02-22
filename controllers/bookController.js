import Book from "../models/Book.js";

export const createBook = async (req, res) => {
  const { title, author, publishedYear } = req.body;

  const book = await Book.create({ title, author, publishedYear });

  res.status(201).json(book);
};

export const getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

export const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
};

export const updateBook = async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book) {
    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.publishedYear =
      req.body.publishedYear || book.publishedYear;

    const updatedBook = await book.save();
    res.json(updatedBook);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
};

export const deleteBook = async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book) {
    await book.deleteOne();
    res.json({ message: "Book removed" });
  } else {
    res.status(404).json({ message: "Book not found" });
  }
};