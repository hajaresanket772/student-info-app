import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaUserPlus, FaListUl } from "react-icons/fa";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./index.css";

const API_BASE = "http://localhost:5000"; // Backend server URL

const App = () => {
  const [activeTab, setActiveTab] = useState("form");
  const [students, setStudents] = useState([]);

  // Load students from backend on mount
  useEffect(() => {
    axios
      .get(`${API_BASE}/api/students`)
      .then((res) => setStudents(res.data))
      .catch((err) => {
        console.error("Failed to load students:", err);
        alert("Could not load students from server. Check backend is running.");
      });
  }, []);

  // Add student -> POST to server -> update list -> switch tab
  const handleAddStudent = async ({ name, email, course }) => {
    try {
      const res = await axios.post(`${API_BASE}/api/students`, {
        name,
        email,
        course,
      });
      setStudents((prev) => [...prev, res.data]);
      setActiveTab("list"); // switch after success
    } catch (err) {
      console.error("Error adding student:", err);
      alert(
        "Failed to add student. Check server logs / CORS / connection string."
      );
    }
  };

  // Delete student by _id
  const handleDeleteStudent = async (id) => {
    try {
      await axios.delete(`${API_BASE}/api/students/${id}`);
      setStudents((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Error deleting student:", err);
      alert("Failed to delete student. Check server logs.");
    }
  };

  return (
    <div className="app-container">
      {/* Background Animated Gradient */}
      <div className="background-animation" />

      {/* Tabs */}
      <div className="tabs">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={activeTab === "form" ? "tab active" : "tab"}
          onClick={() => setActiveTab("form")}
        >
          <FaUserPlus /> Add Student
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={activeTab === "list" ? "tab active" : "tab"}
          onClick={() => setActiveTab("list")}
        >
          <FaListUl /> Student List
        </motion.button>
      </div>

      {/* Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="content-box"
      >
        {activeTab === "form" ? (
          <StudentForm onAddStudent={handleAddStudent} />
        ) : (
          <StudentList
            students={students}
            onDeleteStudent={handleDeleteStudent}
          />
        )}
      </motion.div>
    </div>
  );
};

export default App;
