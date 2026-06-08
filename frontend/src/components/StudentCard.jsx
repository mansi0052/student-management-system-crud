export default function StudentCard({ student, onDelete, onEdit }) {
  return (
    <div className="student-card">
      <div className="card-header">
        <div className="student-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>
        <div className="card-badge">{student.course}</div>
      </div>
      <div className="card-body">
        <h3 className="student-name">{student.name}</h3>
        <p className="student-email">{student.email}</p>
        <p className="student-course">{student.course}</p>
      </div>
      <div className="card-actions">
        <button className="btn btn-edit" onClick={() => onEdit(student)} title="Edit">
          ✏️ Edit
        </button>
        <button className="btn btn-delete" onClick={() => onDelete(student.id)} title="Delete">
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}