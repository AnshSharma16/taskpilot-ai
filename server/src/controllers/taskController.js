const taskService = require("../services/taskService");

const createTask = async (req, res) => {
    try {
        const task = await taskService.createTask(req.user.id, req.body);

        res.status(201).json({
            status: "success",
            data: { task },
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message,
        });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getTasks(req.user.id, req.query);

        res.status(200).json({
            status: "success",
            results: tasks.length,
            data: { tasks },
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message,
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const task = await taskService.updateTask(
            req.user.id,
            req.params.id,
            req.body
        );

        if (!task) {
            return res.status(404).json({
                status: "error",
                message: "Task not found",
            });
        }

        res.status(200).json({
            status: "success",
            data: { task },
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message,
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await taskService.deleteTask(
            req.user.id,
            req.params.id
        );

        if (!task) {
            return res.status(404).json({
                status: "error",
                message: "Task not found",
            });
        }

        res.status(200).json({
            status: "success",
            message: "Task deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message,
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};