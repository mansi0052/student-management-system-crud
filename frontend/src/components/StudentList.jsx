import StudentCard from './StudentCard'

export default function StudentList({ students, loading, searchTerm, onDelete, onEdit }) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading students...</p>
      </div>
    )
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <h3>No students found</h3>
        <p>{searchTerm ? 'Try adjusting your search terms' : 'Add your first student to get started'}</p>
      </div>
    )
  }

  const filtered = searchTerm
    ? students.filter(
        (s) =>
          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.course.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : students

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>No matching students</h3>
        <p>No students match "{searchTerm}"</p>
      </div>
    )
  }

  return (
    <div className="student-grid">
      {filtered.map((student) => (
        <StudentCard key={student.id} student={student} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  )
}