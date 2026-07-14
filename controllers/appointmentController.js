// backend/controllers/appointmentController.js
const db = require('../config/db');

const getAllAppointments = (req, res) => {
    const sql = `
        SELECT a.*, p.name as patient_name, d.name as doctor_name 
        FROM appointments a 
        JOIN patients p ON a.patient_id = p.id 
        JOIN doctors d ON a.doctor_id = d.id
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

const createAppointment = (req, res) => {
    const { patient_id, doctor_id, appointment_date, notes } = req.body;
    db.query(
        'INSERT INTO appointments (patient_id, doctor_id, appointment_date, notes) VALUES (?, ?, ?, ?)',
        [patient_id, doctor_id, appointment_date, notes],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Appointment scheduled', id: result.insertId });
        }
    );
};

const updateAppointment = (req, res) => {
    const { status } = req.body;
    db.query('UPDATE appointments SET status = ? WHERE id = ?', [status, req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Appointment updated' });
    });
};

const deleteAppointment = (req, res) => {
    db.query('DELETE FROM appointments WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Appointment cancelled' });
    });
};

module.exports = { getAllAppointments, createAppointment, updateAppointment, deleteAppointment };