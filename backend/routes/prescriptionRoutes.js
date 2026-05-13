const express = require("express");
const router = express.Router();
const prescriptionController = require("../controllers/prescriptionController");
const verifyJWT = require("../middleware/verifyJWT");

router.use(verifyJWT);

router.route("/")
  .get(prescriptionController.getAllPrescriptions)
  .post(prescriptionController.createPrescription);

router.route("/:id")
  .get(prescriptionController.getPrescriptionById)
  .put(prescriptionController.updatePrescription)
  .delete(prescriptionController.deletePrescription);

// route spéciale : toutes les prescriptions d'un patient
router.get("/patient/:patientId", prescriptionController.getPrescriptionsByPatient);

module.exports = router;