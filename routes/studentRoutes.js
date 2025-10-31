const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// ✅ GET all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching students', error });
  }
});

// ✅ POST add new student
router.post('/', async (req, res) => {
  try {
    const { name, course, age, city } = req.body;

    if (!name || !course) {
      return res.status(400).json({ message: 'Name and course are required' });
    }

    const student = new Student({ name, course, age, city });
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: 'Error adding student', error });
  }
});

// ✅ PUT update student by ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Error updating student', error });
  }
});

// ✅ DELETE student by ID
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting student', error });
  }
});

module.exports = router;
