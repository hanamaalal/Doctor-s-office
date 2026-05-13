const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");
const Prescription = require("../models/Prescription");

const getDashbord = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const userId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    //  RDV aujourd'hui
    const todayAppointments = await Appointment.find({
      user: userId,
      date: { $gte: today, $lte: endOfDay },
      status: { $ne: "annulé" }
    })
      .populate("patient", "first_name last_name phone")
      .sort({ start_time: 1 });

    //  prochain RDV
    const nextAppointment = await Appointment.findOne({
      user: userId,
      date: { $gt: endOfDay },
      status: { $in: ["planifié", "confirmé"] }
    })
      .populate("patient", "first_name last_name")
      .sort({ date: 1, start_time: 1 });

    //  conflits
    const conflicts = [];
    for (let i = 0; i < todayAppointments.length - 1; i++) {
      const a = todayAppointments[i];
      const b = todayAppointments[i + 1];

      if (a.end_time > b.start_time) {
        conflicts.push({
          first: a,
          second: b
        });
      }
    }

    //  patients
    const totalPatients = await Patient.countDocuments({ user: userId });

    const recentPatients = await Patient.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5);

    // stats RDV mois
    const totalAppointmentsMonth = await Appointment.countDocuments({
      user: userId,
      date: {
        $gte: new Date(today.getFullYear(), today.getMonth(), 1),
        $lte: new Date(today.getFullYear(), today.getMonth() + 1, 0)
      }
    });
    const monthAppointments = await Appointment.find({
  user: userId,
  date: {
    $gte: new Date(today.getFullYear(), today.getMonth(), 1),
    $lte: new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59),
  },
});

    // prescriptions
    const activePrescriptions = await Prescription.countDocuments({
      user: userId,
      status: "active"
    });

    const cancelledToday = await Appointment.countDocuments({
      user: userId,
      date: { $gte: today, $lte: endOfDay },
      status: "annulé"
    });

    return res.status(200).json({
      today: {
        date: today.toISOString().split("T")[0],
        appointments: todayAppointments,
        total: todayAppointments.length,
        cancelled: cancelledToday,
        conflicts,
        hasConflicts: conflicts.length > 0
      },
      next_appointment: nextAppointment,
      stats: {
        total_patients: totalPatients,
        appointments_this_month: totalAppointmentsMonth,
        active_prescriptions: activePrescriptions
      },
      recent_patients: recentPatients,
      monthAppointments,
    });

  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

module.exports = { getDashbord };