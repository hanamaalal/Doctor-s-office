const express = require("express");
const router = express.Router();
const dashbordController = require("../controllers/dashbordController");
const verifyJWT = require("../middleware/verifyJWT");

router.use(verifyJWT);

router.get("/", dashbordController.getDashbord);

module.exports = router;