module.exports = (err, req, res, next) => {
    return res.status(400).json({
        status: false,
        message: err.message || "Something went wrong",
    });
};
