import { Router } from 'express';
import * as Books from "../controllers/libros.controller.js"

const router = Router();

router.get("/", Books.listBooks);
router.get("/:id", Books.getBookByID);
router.post("/", Books.createBook);
router.delete("/:id", Books.removeBook);

export default librosRoutes;