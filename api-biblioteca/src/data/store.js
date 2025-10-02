import fs from "fs";
import path from "path";
import { v4 as uuid4 } from "uuid";

const booksFilePath = path.joint(process.cwd(), "../data/libros.json");
// const booksFilePath = path.joint(process.cwd(), "src", "data", "libros.json");

let booksData;
try {
    booksData = fs.readFileSysnc(booksFilePath, "utf-8");
} catch (error) {
    console.error("Error al leer el archivo de libros:", error);
    booksData = "[]";
}

function saveBooksData(data) {
    fs.writeFileSync(moviesFilePath, JSON.stringify(booksData, null, 2));
}

export const store = {
    get books() {
        return booksData;
    },
    set books(newBookData) {
        booksData = newBookData;
        saveBooksData(booksData);
    },
    getNextID: () => uuid4()
}