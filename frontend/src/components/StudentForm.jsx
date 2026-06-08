import { useState, useEffect } from 'react'
import { createStudent, updateStudent } from '../services/api'

export default function StudentForm({ onSubmit, editingStudent, onCancelEdit }) {
  const [formData, setFormData] = useState({ name: '', email: '', course: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || '',
        email: editingStudent.email || '',
        course: editingStudent.course || '',
      })
    } else {
      setFormData({ name: '', email: '', course: '' })
    }
  }, [editingStudent])

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.course.trim()) newErrors.course = 'Course is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, formData)
      } else {
        await createStudent(formData)
      }
      setFormData({ name: '', email: '', course: '' })
      setErrors({})
      onSubmit()
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Operation failed' })
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter student name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={errors.email ? 'error' : ''}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>
      <div className="form-group">
        <label htmlFor="course">Course</label>
        <input
          id="course"
          type="text"
          placeholder="Enter course name"
          value={formData.course}
          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
          className={errors.course ? 'error' : ''}
        />
        {errors.course && <span className="error-text">{errors.course}</span>}
      </div>
      {errors.submit && <div className="form-error">{errors.submit}</div>}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingStudent ? 'Update Student' : 'Add Student'}
        </button>
        {editingStudent && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}