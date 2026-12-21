import React from "react";

export default function StudentInfo({ student }) {
  return (
    <div className="student-container">
      {student ? (
        <div className="student-info">
          <h1>Student registered!</h1>

          <p>
            <strong>Full Name:</strong> {student.fullName}
          </p>

          <p>
            <strong>Student ID:</strong> {student.studentId}
          </p>

          <p>
            <strong>Email:</strong> {student.email}
          </p>

          <p>
            <strong>University:</strong> {student.university}
          </p>

          <p>
            <strong>Faculty:</strong> {student.faculty}
          </p>
        </div>
      ) : (
        <h1 className="empty-message">Student Information</h1>
      )}
    </div>
  );
}
