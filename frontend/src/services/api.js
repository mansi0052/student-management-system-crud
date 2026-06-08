import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getStudents = () => api.get('/students').then((res) => res.data)

export const createStudent = (student) => api.post('/students', student).then((res) => res.data)

export const updateStudent = (id, student) => api.put(`/students/${id}`, student).then((res) => res.data)

export const deleteStudent = (id) => api.delete(`/students/${id}`).then((res) => res.data)

export default api