module.exports = (err, req, res, next) => {
    console.error('ERROR:', err.stack || err);
    res.status(500).json({
        message: 'Terjadi kesalahan di server',
        error: err.message || String(err)
    });
};
