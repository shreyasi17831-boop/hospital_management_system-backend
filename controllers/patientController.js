// backend/controllers/patientController.js
const db = require('../config/db');

const getAllPatients = (req, res) => {
    const sql = `
        SELECT p.*, d.name as doctor_name 
        FROM patients p 
        LEFT JOIN doctors d ON p.doctor_id = d.id
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

const createPatient = (req, res) => {
    const { name, email, age, gender, phone, address, disease, doctor_id, admission_date } = req.body;
    db.query(
        `INSERT INTO patients (name, email, age, gender, phone, address, disease, doctor_id, admission_date) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, email, age, gender, phone, address, disease, doctor_id, admission_date],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Patient admitted successfully', id: result.insertId });
        }
    );
};

const getPatientById = (req, res) => {
    db.query('SELECT * FROM patients WHERE id = ?', [req.params.id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results[0]);
    });
};

const updatePatient = (req, res) => {
    const { name, email, age, gender, phone, address, disease, doctor_id } = req.body;
    db.query(
        `UPDATE patients SET name = ?, email = ?, age = ?, gender = ?, phone = ?, address = ?, disease = ?, doctor_id = ? 
         WHERE id = ?`,
        [name, email, age, gender, phone, address, disease, doctor_id, req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Patient updated successfully' });
        }
    );
};

const deletePatient = (req, res) => {
    db.query('DELETE FROM patients WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Patient discharged successfully' });
    });
};

module.exports = { getAllPatients, createPatient, getPatientById, updatePatient, deletePatient };