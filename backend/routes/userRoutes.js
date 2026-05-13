const usercontroller=require("../controllers/userController.js");
const  express=require("express");
const router=express.Router();
const verifyJWT=require("../middleware/verifyJWT.js");
router.use(verifyJWT);
router.route("/getAllUsers").get(usercontroller.getAllUsers);
router.route("/:id").put(usercontroller.updateUser);

router.get("/me", verifyJWT, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) return res.sendStatus(404);

  res.json({
    id: user._id,
    email: user.email,
    first_name: user.first_name,
    last_name: user.last_name,
  });
});
module.exports=router;