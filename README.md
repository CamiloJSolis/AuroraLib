# API de Biblioteca - Solución Propuesta

Esta es una implementación de ejemplo para gestionar libros en una biblioteca mediante servicios **POST** y operaciones básicas (GET, DELETE).

## Funcionalidades

- Listar libros.
- Crear libros (POST) con `title` y `author` obligatorios, `year` opcional.
- Consultar libros por ID.
- Eliminar libros por ID.
- Prevención de duplicados.
- Generación automática de ID con `uuid4`.
- Persistencia en `libros.json`.
- Manejo claro de errores.
