const Appointment = require("../models/Appointment");

const getAllAppointments = async (req, res) => {
  try {
    const { date } = req.query;
    let query = {};

    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }

    const appointments = await Appointment.find(query)
      .populate("patient", "first_name last_name phone")
      .sort({ date: 1, start_time: 1 });

    res.status(200).json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET un RDV par ID
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate("patient");
    if (!appointment) {
      return res.status(404).json({ message: "Rendez-vous introuvable" });
    }
    res.status(200).json(appointment);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// POST créer un RDV avec détection de conflit
const createAppointment = async (req, res) => {
  try {
      const userId = req.user.id;
    const { patient, date, start_time, end_time, reason, notes } = req.body;

    if (!patient || !date || !start_time || !end_time || !reason) {
      return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    // Détection de conflit horaire
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const conflict = await Appointment.findOne({
      date: { $gte: start, $lte: end },
      status: { $ne: "annulé" },
      $or: [
        { start_time: { $lt: end_time }, end_time: { $gt: start_time } }
      ]
    });

    if (conflict) {
      return res.status(409).json({
        message: "Conflit horaire détecté",
        conflict: {
          start_time: conflict.start_time,
          end_time: conflict.end_time
        }
      });
    }

    const appointment = await Appointment.create({
       user: userId,patient, date, start_time, end_time, reason, notes
    });

    res.status(201).json({ message: "Rendez-vous créé", appointment });
  } catch (error) {
    console.error("CREATE APPOINTMENT ERROR:", error); 
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// PUT modifier un RDV
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!appointment) {
      return res.status(404).json({ message: "Rendez-vous introuvable" });
    }
    res.status(200).json({ message: "Rendez-vous mis à jour", appointment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// DELETE annuler un RDV
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Rendez-vous introuvable" });
    }
    res.status(200).json({ message: "Rendez-vous supprimé" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment
};