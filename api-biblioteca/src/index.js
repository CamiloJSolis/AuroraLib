import express from "express";
import librosRoutes from "./routes/libros.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js"

const app = express();

app.use(express.json());

const prefix = "/api/v1";

app.use(prefix + "/libros", librosRoutes);

app.use(errorMiddleware);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}${prefix}`);
});