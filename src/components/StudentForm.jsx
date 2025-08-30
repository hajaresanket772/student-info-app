import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUserGraduate, FaEnvelope, FaBook } from "react-icons/fa";

const StudentForm = ({ onAddStudent }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !course) return;
    // Hand over to App.jsx to do the API call + tab switch
    onAddStudent({ name, email, course });
    // Clear local inputs immediately for a snappy UX
    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="student-form"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="form-title">✨ Add Student</h2>

      <label className="form-label">
        <FaUserGraduate /> Student Name
      </label>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label className="form-label">
        <FaEnvelope /> Email
      </label>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label className="form-label">
        <FaBook /> Course
      </label>
      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        required
      />

      <motion.button
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="submit-btn"
      >
        Submit
      </motion.button>
    </motion.form>
  );
};

export default StudentForm;
