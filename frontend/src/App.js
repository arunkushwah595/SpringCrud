import React, { useState, useEffect } from 'react';
import studentAPI from './services/studentAPI';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await studentAPI.getAllStudents();
      setStudents(data);
      setMessage(null);
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Failed to fetch students. Make sure the backend is running.',
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingId) {
        await studentAPI.updateStudent(editingId, formData);
        setMessage({
          type: 'success',
          text: 'Student updated successfully!',
        });
        setEditingId(null);
        setEditingData(null);
      } else {
        await studentAPI.createStudent(formData);
        setMessage({
          type: 'success',
          text: 'Student created successfully!',
        });
      }
      await fetchStudents();
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || error.message || 'Failed to save student.',
      });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentAPI.deleteStudent(id);
        setMessage({
          type: 'success',
          text: 'Student deleted successfully!',
        });
        await fetchStudents();
      } catch (error) {
        setMessage({
          type: 'error',
          text: error.response?.data?.message || error.message || 'Failed to delete student.',
        });
      }
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setEditingData(student);
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingData(null);
  };

  return (
    <div className="container">
      <header>
        <h1>📚 Student CRUD Application</h1>
        <p>Manage your student records with ease</p>
      </header>

      {message && (
        <div className={`message ${message.type}`}>
          {message.type === 'success' ? '✓ ' : '✗ '}
          {message.text}
        </div>
      )}

      <div className="main-content">
        <StudentForm 
          onSubmit={handleSubmit}
          initialData={editingData}
          isEditing={!!editingId}
          onCancelEdit={handleCancelEdit}
        />

        <div>
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading students...</p>
            </div>
          ) : (
            <StudentList
              students={students}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          )}
        </div>
      </div>

      <footer>
        <p>Student CRUD Application | Built with React & Spring Boot</p>
      </footer>
    </div>
  );
}

export default App;
