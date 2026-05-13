const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const verifyjwt = require("../middleware/verifyJWT");

router.use(verifyjwt);

router.route("/")
  .get(appointmentController.getAllAppointments)
  .post(appointmentController.createAppointment);

router.route("/:id")
  .get(appointmentController.getAppointmentById)
  .put(appointmentController.updateAppointment)
  .delete(appointmentController.deleteAppointment);

module.exports = router;