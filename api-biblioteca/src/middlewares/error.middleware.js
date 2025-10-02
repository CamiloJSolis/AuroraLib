function errorHandler(err, req, res, next) {
    const status = Number(500);
    const message = err.message || 'Internal Server Error';
    res.status(status).json({ error:{code:status, message:err.message || "Internal Server Error"} });
}
export default errorHandler;