import React, { useState } from "react";
import { getBookById } from "../api/bookApi";

const SearchBook = () => {
  const [bookId, setBookId] = useState("");
  const [book, setBook] = useState(null);
  const [msg, setMsg] = useState("");

  const handleSearch = async () => {
    try {
      const res = await getBookById(bookId);
      setBook(res.data);
      setMsg("");
    } catch (err) {
      setMsg("Book not found!");
      setBook(null);
    }
  };

  return (
    <div className="container">
      <h3>Search Book by ID</h3>

      <input
        type="number"
        placeholder="Enter Book ID"
        value={bookId}
        onChange={(e) => setBookId(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {/* Error Message */}
      {msg && <p>{msg}</p>}

      {/* If book found */}
      {book && (
        <div className="book-result">
          <h4>Book Details</h4>
          <p><strong>Title:</strong> {book.title}</p>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Category:</strong> {book.category}</p>
          <p><strong>Copies:</strong> {book.copies}</p>
        </div>
      )}
    </div>
  );
};

export default SearchBook;
