// backend/index.js
const express = require('express');
const cors = require('cors');
const doctorRoutes = require('./routes/doctorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/appointments', appointmentRoutes);

// Root Endpoint
app.get('/', (req, res) => {
    res.json({ message: 'Hospital Management API Running' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});