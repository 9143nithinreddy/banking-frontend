import axios from "axios";

const BOOK_API = "http://localhost:8089/api/books";

export const addBook = (data) => axios.post(`${BOOK_API}/add`, data);
export const getAllBooks = () => axios.get(`${BOOK_API}/all`);
export const deleteBook = (id) => axios.delete(`${BOOK_API}/delete/${id}`);

export const getBookById = (id) => axios.get(`${BOOK_API}/${id}`);

export const updateBook = (id, data) =>
  axios.put(`${BOOK_API}/update/${id}`, data);

export const borrowBook = (id) =>
  axios.post(`${BOOK_API}/borrow/${id}`);
