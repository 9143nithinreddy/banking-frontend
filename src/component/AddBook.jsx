import React, { useState } from "react";
import { addBook } from "../api/bookApi";

const AddBook = () => {
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    copies: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addBook(form);
      setMsg("Book added successfully!");
    } catch (err) {
      setMsg("Error adding book!");
    }
  };

  return (
    <div className="container">
      <h3>Add Book</h3>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <input name="author" placeholder="Author" onChange={handleChange} required />
        <input name="category" placeholder="Category" onChange={handleChange} required />
        <input type="number" name="copies" placeholder="Copies" onChange={handleChange} required />

        <button type="submit">Add Book</button>
      </form>

      {msg && <p>{msg}</p>}
    </div>
  );
};

export default AddBook;
