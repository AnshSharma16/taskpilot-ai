const aiService = require("../services/aiService");

const breakdownTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || title.trim().length < 2) {
            return res.status(400).json({
                status: "error",
                message: "Task title is required",
            });
        }

        const result = await aiService.generateTaskBreakdown(
            title,
            description
        );

        res.status(200).json({
            status: "success",
            data: result,
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message,
        });
    }
};

module.exports = { breakdownTask };