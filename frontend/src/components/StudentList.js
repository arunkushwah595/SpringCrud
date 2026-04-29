import React from 'react';

function StudentList({ students, onDelete, onEdit }) {

if (!Array.isArray(students)) {
    return (
      <div className="students-section">
        <h2>📋 All Students</h2>
        <p style={{ color: "red" }}>
          Error: Backend not returning student list
        </p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="students-section">
        <h2>📋 All Students</h2>
        <div className="empty-state">
          <p>No students found. Add a new student to get started! 👇</p>
        </div>
      </div>
    );
  }

  return (
    <div className="students-section">
      <h2>📋 All Students ({students.length})</h2>
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <strong>#{student.id}</strong>
              </td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn btn-secondary"
                    onClick={() => onEdit(student)}
                    title="Edit this student"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => onDelete(student.id)}
                    title="Delete this student"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ 
        marginTop: '20px', 
        color: '#666', 
        fontSize: '0.9em' 
      }}>
        Total: {students.length} student{students.length !== 1 ? 's' : ''}
      </p>
    </div>
  );
}

export default StudentList;
