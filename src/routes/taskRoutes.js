const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const taskController = require("../controllers/task.controller");

router.post("/", auth, taskController.createTask);
router.get("/my", auth, taskController.getMyTasks);
router.get("/", auth, taskController.filterTasks);
router.get("/search", auth, taskController.searchTasks);
router.put("/:id", auth, taskController.updateTask);
router.patch("/:id/status", auth, taskController.updateStatus);
router.delete("/:id", auth, taskController.deleteTask);

module.exports = router;
