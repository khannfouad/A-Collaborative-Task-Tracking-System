const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  const comment = await Comment.create({
    task: req.params.taskId,
    user: req.user.id,
    text: req.body.text,
    attachment: req.file ? req.file.path : null,
  });

  res.status(201).json(comment);
};

exports.getCommentsByTask = async (req, res) => {
  const comments = await Comment.find({ task: req.params.taskId }).populate(
    "user",
    "name"
  );

  res.json(comments);
};
