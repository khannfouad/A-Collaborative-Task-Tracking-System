const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const multer = require("multer");
const Comment = require("../models/Comment");

const upload = multer({ dest: "uploads/" });

router.post("/:taskId", auth, upload.single("attachment"), async (req, res) => {
  const comment = await Comment.create({
    task: req.params.taskId,
    user: req.user.id,
    text: req.body.text,
    attachment: req.file?.path,
  });
  res.status(201).json(comment);
});

router.get("/:taskId", auth, async (req, res) => {
  const comments = await Comment.find({ task: req.params.taskId }).populate(
    "user",
    "name"
  );
  res.json(comments);
});

module.exports = router;
