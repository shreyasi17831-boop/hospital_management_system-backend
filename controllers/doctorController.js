// backend/controllers/doctorController.js
const db = require('../config/db');

const getAllDoctors = (req, res) => {
    db.query('SELECT * FROM doctors', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

const createDoctor = (req, res) => {
    const { name, email, specialization, phone } = req.body;
    db.query(
        'INSERT INTO doctors (name, email, specialization, phone) VALUES (?, ?, ?, ?)',
        [name, email, specialization, phone],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Doctor added successfully', id: result.insertId });
        }
    );
};

const getDoctorById = (req, res) => {
    db.query('SELECT * FROM doctors WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results[0]);
    });
};

const updateDoctor = (req, res) => {
    const { name, email, specialization, phone } = req.body;
    db.query(
        'UPDATE doctors SET name = ?, email = ?, specialization = ?, phone = ? WHERE id = ?',
        [name, email, specialization, phone, req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Doctor updated successfully' });
        }
    );
};

const deleteDoctor = (req, res) => {
    db.query('DELETE FROM doctors WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Doctor deleted successfully' });
    });
};

module.exports = { getAllDoctors, createDoctor, getDoctorById, updateDoctor, deleteDoctor };