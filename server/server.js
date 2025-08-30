const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors("http://localhost:5173"));

// ✅ MongoDB Atlas Connection
mongoose
    .connect("mongodb+srv://Student-Info-App:student12@cluster0.bubmdil.mongodb.net/studentDB?retryWrites=true&w=majority")
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Student Schema & Model
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    course: { type: String, required: true },
});

const Student = mongoose.model("Student", studentSchema);

// ✅ Routes
app.get("/api/students", async(req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.post("/api/students", async(req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.json(student);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete("/api/students/:id", async(req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));