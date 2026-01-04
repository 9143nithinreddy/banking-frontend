import React, { useEffect, useState } from "react";
import { getAllBooks, deleteBook, updateBook, borrowBook } from "../api/bookApi";
import "../styles/viewBooks.css";

const ViewBooks = () => {
  const [books, setBooks] = useState([]);
  const [editBookId, setEditBookId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await getAllBooks();
    setBooks(res.data);
  };

  // USER: Borrow book
  const handleBorrow = async (id) => {
    try {
      await borrowBook(id);
      alert("Book borrowed successfully");
      fetchBooks();
    } catch (err) {
      alert("No copies available");
    }
  };

  // ADMIN: Delete book
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    await deleteBook(id);
    fetchBooks();
  };

  // ADMIN: Edit book
  const handleEdit = (book) => {
    setEditBookId(book.id);
    setEditForm(book);
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    await updateBook(editBookId, editForm);
    alert("Book updated successfully");
    setEditBookId(null);
    fetchBooks();
  };

  return (
    <div className="books-container">
      <h2>Available Books</h2>

      <table className="books-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Copies</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>

              {editBookId === book.id ? (
                <>
                  <td><input name="title" value={editForm.title} onChange={handleChange} /></td>
                  <td><input name="author" value={editForm.author} onChange={handleChange} /></td>
                  <td><input name="category" value={editForm.category} onChange={handleChange} /></td>
                  <td><input name="copies" value={editForm.copies} onChange={handleChange} /></td>
                </>
              ) : (
                <>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.category}</td>
                  <td>{book.copies}</td>
                </>
              )}

              {/* ACTION COLUMN */}
              <td>
                {role === "ADMIN" ? (
                  editBookId === book.id ? (
                    <>
                      <button onClick={handleUpdate}>💾 Save</button>
                      <button onClick={() => setEditBookId(null)}>❌ Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEdit(book)}>✏ Edit</button>
                      <button onClick={() => handleDelete(book.id)}>🗑 Delete</button>
                    </>
                  )
                ) : (
                  <button
                    disabled={book.copies === 0}
                    onClick={() => handleBorrow(book.id)}
                  >
                    📖 Borrow
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewBooks;
