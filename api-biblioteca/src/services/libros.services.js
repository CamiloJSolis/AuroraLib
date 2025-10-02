import { store } from "../data/store.js";

export function listBooks() {
    return store.books;
}

export function getBookByID(id){
    return store.books.find((b) => b.id === id) || null; 
}

function exists(title, year) {
  return store.books.find(b => b.title === title && b.year === year) || null;
}

export function createBook(book) {
    const { title, author, year } = book;
    if (!title || !author) {
        const error = new Error("El libro debe tener un título y un autor.");
        error.status = 400;
        throw error;
    }

    if (exists(title, year)) {
        const error = new Error("El libro ya existe.");
        error.status = 409;
        throw error;
    }

    const newBook = {
        id: store.getNextID(),
        title,
        author,
        year: year || null,
    }

    store.books = [...store.books, newBook];

    return newBook;
}

export function remove(id) {
    const updatedBooks = store.books.filter(b => b.id !== id); 
    if (updatedBooks.length === store.books.length) return false;
    store.books = updatedBooks;
    return true;
}