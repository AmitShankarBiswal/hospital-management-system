const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let patients = [];
let doctors = [];
let appointments = [];

app.post('/add-patient', (req, res) => {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).send("Enter all patient details");
    }

    patients.push({ name, age });
    res.send("Patient Added Successfully");
});

app.get('/patients', (req, res) => {
    res.json(patients);
});


app.post('/add-doctor', (req, res) => {
    const { name, specialization } = req.body;

    if (!name || !specialization) {
        return res.status(400).send("Enter all doctor details");
    }

    doctors.push({ name, specialization });
    res.send("Doctor Added Successfully");
});

app.get('/doctors', (req, res) => {
    res.json(doctors);
});

app.post('/add-appointment', (req, res) => {
    const { name, doctor, date } = req.body;

    if (!name || !doctor || !date) {
        return res.status(400).send("Enter all appointment details");
    }

    appointments.push({ name, doctor, date });
    res.send("Appointment Booked Successfully");
});

app.get('/appointments', (req, res) => {
    res.json(appointments);
});

app.listen(3000, () => {
    console.log(" Server running on http://localhost:3000");
});