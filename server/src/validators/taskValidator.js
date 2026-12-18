const { z } = require("zod");

const taskSchema = z.object({
    title: z.string().trim().min(2).max(100),
    description: z.string().max(1000).optional(),
    category: z.string().max(50).optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
    status: z.enum(["pending", "in-progress", "completed"]).optional(),
    dueDate: z.string().optional(),
});

const createTaskSchema = taskSchema;

const updateTaskSchema = taskSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field is required" }
);

module.exports = {
    createTaskSchema,
    updateTaskSchema,
};