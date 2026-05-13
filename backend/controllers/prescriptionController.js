const Prescription = require("../models/Prescription");
const Patient = require("../models/Patient");

// GET toutes les prescriptions
const getAllPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find()
      .populate("patient", "first_name last_name")
      .populate("appointment", "date start_time")
      .sort({ createdAt: -1 });

    res.status(200).json(prescriptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET prescriptions d'un patient spécifique
const getPrescriptionsByPatient = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.params.patientId })
      .populate("appointment", "date start_time reason")
      .sort({ createdAt: -1 });

    res.status(200).json(prescriptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET une prescription par ID
const getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate("patient", "first_name last_name date_of_birth")
      .populate("appointment", "date start_time");

    if (!prescription) {
      return res.status(404).json({ message: "Prescription introuvable" });
    }

    res.status(200).json(prescription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// POST créer une prescription
const createPrescription = async (req, res) => {
    const userId = req.user.id;
  try {
    const {
      patient,
      appointment,
      medications,
      instructions,
      date_prescribed,
      valid_until
    } = req.body;

    if (!patient || !medications || medications.length === 0) {
      return res.status(400).json({ message: "Patient et médicaments obligatoires" });
    }

    // vérifier que le patient existe
    const patientExists = await Patient.findById(patient);
    if (!patientExists) {
      return res.status(404).json({ message: "Patient introuvable" });
    }

    const prescription = await Prescription.create({
      user: userId,
      patient,
      appointment,
      medications,
      instructions,
      date_prescribed,
      valid_until
    });

    res.status(201).json({ message: "Prescription créée", prescription });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// PUT modifier une prescription
const updatePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!prescription) {
      return res.status(404).json({ message: "Prescription introuvable" });
    }

    res.status(200).json({ message: "Prescription mise à jour", prescription });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// DELETE supprimer une prescription
const deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndDelete(req.params.id);

    if (!prescription) {
      return res.status(404).json({ message: "Prescription introuvable" });
    }

    res.status(200).json({ message: "Prescription supprimée" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  getAllPrescriptions,
  getPrescriptionsByPatient,
  getPrescriptionById,
  createPrescription,
  updatePrescription,
  deletePrescription
};