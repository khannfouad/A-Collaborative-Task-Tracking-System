const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const userController = require("../controllers/user.controller");

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
});

router.get("/me", auth, userController.getProfile);
router.put("/me", auth, userController.updateProfile);

module.exports = router;

router.put("/me", auth, async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(req.user.id, req.body, {
    new: true,
  }).select("-password");

  res.json(updatedUser);
});

module.exports = router;
