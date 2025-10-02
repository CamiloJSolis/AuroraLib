import fs from "fs";
import path from "path";
import { v4 as uuid4 } from "uuid";

const booksFilePath = path.join(process.cwd(), "src", "data", "libros_1000.json");

let booksData;
try {
    booksData = fs.readFileSync(booksFilePath, "utf-8");
    booksData = JSON.parse(booksData);
} catch (error) {
    console.error("Error al leer el archivo de libros:", error);
    booksData = "[]";
}

function saveBooksData() {
    fs.writeFileSync(booksFilePath, JSON.stringify(booksData, null, 2));
}

export const store = {
    // books: booksData,
    get books() {
        return booksData;
    },
    set books(newBookData) {
        booksData = newBookData;
        saveBooksData(booksData);
    },
    getNextID: () => uuid4()
}