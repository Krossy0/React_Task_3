import React, { useState } from "react";
import StudentForm from "./components/StudentForm.js";
import StudentInfo from "./components/StudentInfo";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    university: "",
    faculty: "",
  });

  const [student, setStudent] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudent(formData);
  };

  return (
    <div className="container">
      <StudentForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />

      <StudentInfo student={student} />
    </div>
  );
}
