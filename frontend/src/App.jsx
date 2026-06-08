import { useState, useEffect, useCallback } from 'react'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import { getStudents, createStudent, updateStudent, deleteStudent } from './services/api'

export default function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingStudent, setEditingStudent] = useState(null)

  const fetchStudents = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getStudents()
      setStudents(data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch students')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStudents()
  }, [fetchStudents])

  const showSuccess = (message) => {
    setSuccess(message)
    setTimeout(() => setSuccess(null), 3000)
  }

  const showError = (message) => {
    setError(message)
    setTimeout(() => setError(null), 5000)
  }

  const handleCreate = async (studentData) => {
    try {
      await createStudent(studentData)
      showSuccess('Student added successfully!')
      await fetchStudents()
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to add student')
    }
  }

  const handleUpdate = async (studentData) => {
    try {
      await updateStudent(editingStudent.id, studentData)
      showSuccess('Student updated successfully!')
      setEditingStudent(null)
      await fetchStudents()
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to update student')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return
    try {
      await deleteStudent(id)
      showSuccess('Student deleted successfully!')
      await fetchStudents()
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to delete student')
    }
  }

  const handleEdit = (student) => {
    setEditingStudent(student)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
  }

  const handleSubmit = editingStudent ? handleUpdate : handleCreate

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Management System</h1>
        <span className="student-count">{students.length} Student{students.length !== 1 ? 's' : ''}</span>
      </header>

      <main className="app-main">
        {error && (
          <div className="alert alert-error">
            <span className="alert-icon">⚠️</span>
            <span>{error}</span>
            <button className="alert-close" onClick={() => setError(null)}>×</button>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <span className="alert-icon">✅</span>
            <span>{success}</span>
            <button className="alert-close" onClick={() => setSuccess(null)}>×</button>
          </div>
        )}

        <div className="search-container">
          <input
            type="text"
            placeholder="Search students by name, email or course..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="search-clear" onClick={() => setSearchTerm('')}>×</button>
          )}
        </div>

        <StudentForm
          onSubmit={handleSubmit}
          editingStudent={editingStudent}
          onCancelEdit={handleCancelEdit}
        />

        <StudentList
          students={students}
          loading={loading}
          searchTerm={searchTerm}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </main>
    </div>
  )
}