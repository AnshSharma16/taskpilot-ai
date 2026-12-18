const express = require("express");

const router = express.Router();

const protect = require("../middleware/auth");
const validate = require("../middleware/validate");

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
} = require("../controllers/taskController");

const {
    createTaskSchema,
    updateTaskSchema,
} = require("../validators/taskValidator");

router.use(protect);

router.route("/")
    .post(validate(createTaskSchema), createTask)
    .get(getTasks);

router.route("/:id")
    .patch(validate(updateTaskSchema), updateTask)
    .delete(deleteTask);

module.exports = router;