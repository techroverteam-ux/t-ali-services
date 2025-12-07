const express = require('express');
const app = express();
const PORT = process.env.PORT || 3009;

app.use(express.json());

app.get('/salons', (req, res) => {
  res.json([
    { id: 1, name: 'Royal Beauty Parlor', services: ['Haircut', 'Facial', 'Manicure'], rating: 4.6 },
    { id: 2, name: 'Gents Salon', services: ['Haircut', 'Shave', 'Massage'], rating: 4.3 },
    { id: 3, name: 'Bridal Makeup Studio', services: ['Bridal Makeup', 'Mehendi'], rating: 4.9 }
  ]);
});

app.post('/appointment', (req, res) => {
  const { salonId, service, date, time } = req.body;
  res.json({ success: true, appointmentId: Date.now(), slot: `${date} ${time}` });
});

app.listen(PORT, () => console.log(`Beauty service running on port ${PORT}`));