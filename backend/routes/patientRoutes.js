const express = require("express");
const router = express.Router();
const patientController = require("../controllers/patientController.js");
const verifyjwt = require("../middleware/verifyJWT.js");

router.use(verifyjwt); // toutes les routes protégées

router.route("/")
  .get(patientController.getAllPatients)
  .post(patientController.createPatient);

router.route("/:id")
  .get(patientController.getPatientById)
  .put(patientController.updatePatient)
  .delete(patientController.deletePatient);

module.exports = router;