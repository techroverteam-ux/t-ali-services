const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Doctor appointments
app.get('/appointments', (req, res) => {
  res.json([
    { id: 1, doctor: 'Dr. Sharma', specialty: 'General', time: '10:00 AM', available: true },
    { id: 2, doctor: 'Dr. Patel', specialty: 'Cardiology', time: '2:00 PM', available: true }
  ]);
});

app.post('/appointments', (req, res) => {
  const { doctorId, patientName, time } = req.body;
  res.json({ success: true, appointmentId: Date.now(), message: 'Appointment booked' });
});

app.listen(PORT, () => console.log(`Doctor service running on port ${PORT}`));