const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const Team = require("../models/Team");

router.post("/", auth, async (req, res) => {
  const team = await Team.create({
    name: req.body.name,
    members: [req.user.id],
  });
  res.status(201).json(team);
});

router.post("/:id/join", auth, async (req, res) => {
  const team = await Team.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { members: req.user.id } },
    { new: true }
  );
  res.json(team);
});

router.get("/my", auth, async (req, res) => {
  const teams = await Team.find({ members: req.user.id });
  res.json(teams);
});

module.exports = router;
