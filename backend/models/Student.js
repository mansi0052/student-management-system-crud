const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  course: {
    type: String,
    required: [true, 'Please add a course'],
    trim: true,
    maxlength: [100, 'Course cannot exceed 100 characters']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);
