require('dotenv').config();
const express = require('express');
const cors = require('cors');

const studentsRouter = require('./routes/students');
const coursesRouter = require('./routes/courses');
const feesRouter = require('./routes/fees');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Aurenza Academy ERP API (No-DB Mode)',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/students', studentsRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/fees', feesRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`Aurenza Academy ERP API running on http://localhost:${PORT}`);
});
