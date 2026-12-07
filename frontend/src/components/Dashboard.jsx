import React, { useEffect, useState } from 'react';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [fees, setFees] = useState({ data: [], totalAmount: 0, currency: 'INR' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadErpData() {
      try {
        const [stuRes, crsRes, feeRes] = await Promise.all([
          fetch(`${API_BASE}/students`),
          fetch(`${API_BASE}/courses`),
          fetch(`${API_BASE}/fees`)
        ]);
        const [stuJson, crsJson, feeJson] = await Promise.all([
          stuRes.json(),
          crsRes.json(),
          feeRes.json()
        ]);
        setStudents(stuJson.data || []);
        setCourses(crsJson.data || []);
        setFees(feeJson || { data: [], totalAmount: 0, currency: 'INR' });
      } catch (err) {
        console.error('Failed to load ERP data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadErpData();
  }, []);

  if (loading) {
    return <div style={{ padding: 24 }}>Loading Aurenza Academy ERP...</div>;
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 24, maxWidth: 1080, margin: '0 auto' }}>
      <h1>Aurenza Academy ERP</h1>
      <p>Student Directory, Course Schedule, and Fee Ledger Overview</p>

      <section style={{ marginTop: 24 }}>
        <h2>Students ({students.length})</h2>
        <table border="1" cellPadding="8" cellSpacing="0" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.fullName}</td>
                <td>{s.grade}</td>
                <td>{s.status}</td>
                <td>{s.attendanceRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Courses ({courses.length})</h2>
        <ul>
          {courses.map((c) => (
            <li key={c.code}>
              <strong>{c.code}</strong> — {c.name} ({c.instructor}) • {c.schedule}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Fee Invoices (Total: {fees.currency} {Number(fees.totalAmount || 0).toLocaleString()})</h2>
        <table border="1" cellPadding="8" cellSpacing="0" width="100%">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Student ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {(fees.data || []).map((inv) => (
              <tr key={inv.invoiceId}>
                <td>{inv.invoiceId}</td>
                <td>{inv.studentId}</td>
                <td>{inv.currency} {Number(inv.amount).toLocaleString()}</td>
                <td>{inv.status}</td>
                <td>{inv.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
