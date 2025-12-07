const express = require('express');
const app = express();
const PORT = process.env.PORT || 3010;

app.use(express.json());

app.get('/tutors', (req, res) => {
  res.json([
    { id: 1, name: 'Sharma Sir', subjects: ['Math', 'Physics'], experience: 5, rating: 4.7 },
    { id: 2, name: 'Priya Mam', subjects: ['English', 'Hindi'], experience: 3, rating: 4.5 },
    { id: 3, name: 'Computer Classes', subjects: ['Computer'], experience: 8, rating: 4.8 }
  ]);
});

app.post('/enroll', (req, res) => {
  const { tutorId, subject, studentName, grade } = req.body;
  res.json({ success: true, enrollmentId: Date.now(), startDate: 'Next Monday' });
});

app.listen(PORT, () => console.log(`Education service running on port ${PORT}`));