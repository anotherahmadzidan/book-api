module.exports = (req, res, next) => {
    const timestamp = Math.floor(Date.now() / 1000); // unix seconds
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
    next();
};
