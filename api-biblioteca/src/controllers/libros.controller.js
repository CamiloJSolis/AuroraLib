import * as Service from "../services/libros.services.js";

export function listBooks(req, res, next) {
    try {
        const {title, author, year} = req.query;
        let result = Service.listBooks();

        if (title) {
            result = { data: result.filter(b => b.title.toLowerCase().includes(title.toLowerCase())) };
        }

        if (author) {
            result = { data: result.filter(b => b.author.toLowerCase().includes(author.toLowerCase())) };
        }
        
        if (year) {
            result = { data: result.filter(b => b.year === Number(year)) };
        }

    res.status(200).json({ ok: true, ...result});
    } catch (error) {
        next(error);
    }
}

export function getBookByID(req, res, next) {
    try {
        const { id } = req.params;
        const book = Service.getBookByID(id);
        if (!book) {
            return res.status(404).json({ ok: false, error: { code: 404, message: "Libro no encontrado" } });
        }
        res.status(200).json({ ok: true, data: book });
    } catch (error) {
        next(error);
    }
}

export function createBook(req, res, next) {
    try{
        const book = req.body;
        const newBook = Service.createBook(book);
        res.status(201).json({ ok: true, data: newBook });
    } catch (error) {
        next(error);
    }
}

export function removeBook(req, res, next) {
    try {
        const deleted = Service.remove(req.params.id);
        if (!deleted) {
            return res.status(404).json({ ok: false, error: { code: 404, message: "Libro no encontrado" } });
        }
        res.status(200).end();
    } catch (error) {
        next(error);
    }
}