const authService = require("../services/authService");

const register = async (req, res) => {
    try {
        const result = await authService.registerUser(req.body);

        res.status(201).json({
            status: "success",
            message: "User registered successfully",
            data: result,
        });
    } catch (error) {
        res.status(error.statusCode || 500).json({
            status: "error",
            message: error.message,
        });
    }
};

const login = async (req, res) => {
    try {
        const result = await authService.loginUser(req.body);

        res.status(200).json({
            status: "success",
            message: "Login successful",
            data: result,
        });
    } catch (error) {
        res.status(error.statusCode || 500).json({
            status: "error",
            message: error.message,
        });
    }
};

module.exports = { register, login };