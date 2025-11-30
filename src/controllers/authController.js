const authService = require("../services/authService");

exports.register = async (req, res, next) => {
    try {
        const response = await authService.register(req.body);
        res.status(201).json(response);
    } catch (err) {
        next(err);
    }
};

exports.login = async (req, res, next) => {
    try {
        const response = await authService.login(req.body);
        res.status(200).json(response);
    } catch (err) {
        next(err);
    }
};
