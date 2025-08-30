import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrash } from "react-icons/fa";


const StudentList = ({ students, onDeleteStudent }) => {
  return (
    <div className="student-list">
      <h2 className="list-title">📋 Student List</h2>

      {students.length === 0 ? (
        <motion.p
          className="empty-msg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          🚫 No students added yet.
        </motion.p>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {students.map((student, idx) => (
                  <motion.tr
                    key={student._id || `${student.email}-${idx}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                  >
                    <td>{idx + 1}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => onDeleteStudent(student._id)}
                        title="Remove"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
