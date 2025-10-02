import { store } from "../data/store.js";

export function listBooks() {
    return store.books;
}

export function getBookByID(id){
    return store.books.find((b) => b.id === id) || null; 
}

export function createBook() {
    const newBook = [...store.books, book];
    store.books = newBook;
    return newBook;
}

export function remove(id) {
    const idx = store.books.filter(b => b.id !== id); 
    if (idx.length === store.books.length) return false;
    store.books = idx;
    return true;
}