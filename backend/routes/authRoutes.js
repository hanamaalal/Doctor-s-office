const authcontroller=require("../controllers/authController");
const  express=require("express");
const router=express.Router();
router.route("/register").post(authcontroller.register);
router.route("/login").post(authcontroller.login);
router.route("/refresh").get(authcontroller.refresh);
router.route("/logout").post(authcontroller.logout)

module.exports=router;