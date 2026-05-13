require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db.config");

const app = express();

// ── CORS EN PREMIER ── obligatoire avant tout
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// ── Middleware ────────────────────────────────
app.use(express.json());
app.use(cookieParser());

// ── Routes ────────────────────────────────────
app.use("/auth",              require("./routes/authRoutes"));
app.use("/user",              require("./routes/userRoutes"));
app.use("/api/dashbord",     require("./routes/dashbordRoutes"));
app.use("/api/prescriptions", require("./routes/prescriptionRoutes"));
app.use("/api/patients",      require("./routes/patientRoutes"));
app.use("/api/appointments",  require("./routes/appointmentRoutes"));

// ── Test ──────────────────────────────────────
app.get("/", (req, res) => res.send("hello"));

// ── DB + Start ────────────────────────────────
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
// juste après require("dotenv").config();
console.log("ACCESS_TOKEN_SECRET:", process.env.ACCESS_TOKEN_SECRET);
console.log("NODE_ENV:", process.env.NODE_ENV);