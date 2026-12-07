const express = require('express');
const router = express.Router();

const invoices = [
  { invoiceId: 'INV-2026-001', studentId: 'STU-1001', amount: 45000, currency: 'INR', status: 'Paid', dueDate: '2026-04-15' },
  { invoiceId: 'INV-2026-002', studentId: 'STU-1002', amount: 45000, currency: 'INR', status: 'Pending', dueDate: '2026-12-15' },
  { invoiceId: 'INV-2026-003', studentId: 'STU-1003', amount: 48000, currency: 'INR', status: 'Paid', dueDate: '2026-04-15' }
];

router.get('/', (req, res) => {
  const { status } = req.query;
  const data = status
    ? invoices.filter((inv) => inv.status.toLowerCase() === String(status).toLowerCase())
    : invoices;
  const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);
  res.json({ count: data.length, totalAmount, currency: 'INR', data });
});

module.exports = router;
