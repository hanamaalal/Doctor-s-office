const Patient = require("../models/Patient");

// GET tous les patients
const getAllPatients = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { first_name: { $regex: search, $options: "i" } },
          { last_name:  { $regex: search, $options: "i" } },
          { phone:      { $regex: search, $options: "i" } },
        ]
      };
    }

    const patients = await Patient.find(query);
    res.status(200).json(patients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET un patient par ID
const getPatientById = async (req, res) => {
  
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: "Patient introuvable" });
    }
    res.status(200).json(patient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// POST créer un patient
const createPatient = async (req, res) => {
    const userId = req.user.id;
  try {
    const {
      first_name, last_name, date_of_birth,
      gender, phone, email, address,
       blood_type,
      allergies
    } = req.body;

    if (!first_name || !last_name || !date_of_birth || !gender || !phone) {
      return res.status(400).json({ message: "Champs obligatoires manquants" });
    }

    const patient = await Patient.create({
      user:userId,
      first_name, last_name, date_of_birth,
      gender, phone, email, address,
       blood_type,
      allergies
    });

    res.status(201).json({ message: "Patient créé", patient });
  } catch (error) {
        console.error("CREATE PATIENT ERROR:", error);

    res.status(500).json({ message: "Erreur serveur" });
  }
};

// PUT modifier un patient
const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!patient) {
      return res.status(404).json({ message: "Patient introuvable" });
    }
    res.status(200).json({ message: "Patient mis à jour", patient });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// DELETE supprimer un patient
const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: "Patient introuvable" });
    }
    res.status(200).json({ message: "Patient supprimé" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
};