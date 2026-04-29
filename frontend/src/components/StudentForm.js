import React, { useState, useEffect } from 'react';

function StudentForm({ onSubmit, initialData, isEditing, onCancelEdit }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.email || '',
        course: initialData.course || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        course: '',
      });
    }
    setErrors({});
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.course.trim()) {
      newErrors.course = 'Course is required';
    } else if (formData.course.trim().length < 2) {
      newErrors.course = 'Course must be at least 2 characters';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);

    setFormData({
      name: '',
      email: '',
      course: '',
    });
    setErrors({});
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      email: '',
      course: '',
    });
    setErrors({});
    onCancelEdit();
  };

  return (
    <div className="form-section">
      <h2>
        {isEditing ? '✏️ Edit Student' : '➕ Add New Student'}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Student Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter student's full name"
          />
          {errors.name && (
            <span style={{ color: '#f44336', fontSize: '0.9em', display: 'block', marginTop: '5px' }}>
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter student's email"
          />
          {errors.email && (
            <span style={{ color: '#f44336', fontSize: '0.9em', display: 'block', marginTop: '5px' }}>
              {errors.email}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="course">Course *</label>
          <input
            type="text"
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            placeholder="Enter course name (e.g., Java, Spring Boot)"
          />
          {errors.course && (
            <span style={{ color: '#f44336', fontSize: '0.9em', display: 'block', marginTop: '5px' }}>
              {errors.course}
            </span>
          )}
        </div>

        <div className="btn-group">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Update Student' : 'Add Student'}
          </button>
          {isEditing && (
            <button 
              type="button" 
              className="btn" 
              style={{ 
                backgroundColor: '#999', 
                color: 'white',
                flex: 1 
              }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>

        <p style={{ 
          fontSize: '0.9em', 
          color: '#999', 
          marginTop: '15px' 
        }}>
          * indicates required fields
        </p>
      </form>
    </div>
  );
}

export default StudentForm;
