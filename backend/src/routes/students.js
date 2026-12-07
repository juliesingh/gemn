const express = require('express');
const router = express.Router();

const students = [
  { id: 'STU-1001', fullName: 'Aarav Sharma', grade: '10-A', status: 'Active', attendanceRate: 96.4 },
  { id: 'STU-1002', fullName: 'Diya Nair', grade: '10-A', status: 'Active', attendanceRate: 94.8 },
  { id: 'STU-1003', fullName: 'Rohan Verma', grade: '11-B', status: 'Active', attendanceRate: 91.2 }
];

router.get('/', (req, res) => {
  const { grade, status } = req.query;
  let results = students;
  if (grade) results = results.filter((s) => s.grade.toLowerCase() === String(grade).toLowerCase());
  if (status) results = results.filter((s) => s.status.toLowerCase() === String(status).toLowerCase());
  res.json({ count: results.length, data: results });
});

router.get('/:id', (req, res) => {
  const student = students.find((s) => s.id === req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.json({ data: student });
});

router.post('/', (req, res) => {
  const { fullName, grade, status = 'Active' } = req.body;
  if (!fullName || !grade) {
    return res.status(400).json({ error: 'fullName and grade are required' });
  }
  const newStudent = {
    id: `STU-${1000 + students.length + 1}`,
    fullName,
    grade,
    status,
    attendanceRate: 100.0
  };
  students.push(newStudent);
  res.status(201).json({ data: newStudent });
});

module.exports = router;
