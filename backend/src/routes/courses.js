const express = require('express');
const router = express.Router();

const courses = [
  { code: 'MAT-10', name: 'Algebra & Geometry', instructor: 'Dr. Kavita Rao', schedule: 'Mon/Wed/Fri 09:00' },
  { code: 'PHY-11', name: 'Mechanics & Thermodynamics', instructor: 'Prof. Nikhil Menon', schedule: 'Tue/Thu 10:30' },
  { code: 'CS-11', name: 'Computer Science & Data Structures', instructor: 'Ananya Deshmukh', schedule: 'Mon/Wed 14:00' }
];

router.get('/', (req, res) => {
  res.json({ count: courses.length, data: courses });
});

module.exports = router;
