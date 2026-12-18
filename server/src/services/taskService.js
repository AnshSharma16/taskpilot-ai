const Task = require("../models/Task");

const createTask = async (userId, data) => {
    return await Task.create({
        ...data,
        user: userId,
    });
};

const getTasks = async (userId, filters) => {
    const query = { user: userId };

    if (filters.status) query.status = filters.status;
    if (filters.priority) query.priority = filters.priority;
    if (filters.category) query.category = filters.category;

    if (filters.search) {
        query.title = {
            $regex: filters.search,
            $options: "i",
        };
    }

    return await Task.find(query).sort({ createdAt: -1 });
};

const updateTask = async (userId, taskId, data) => {
    return await Task.findOneAndUpdate(
        { _id: taskId, user: userId },
        data,
        { new: true, runValidators: true }
    );
};

const deleteTask = async (userId, taskId) => {
    return await Task.findOneAndDelete({
        _id: taskId,
        user: userId,
    });
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};