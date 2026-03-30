async function addPatient() {
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;

    if (!name || !age) {
        alert("Fill all fields");
        return;
    }

    await fetch('/add-patient', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, age })
    });

    alert("Patient Added");
}

async function getPatients() {
    const res = await fetch('/patients');
    const data = await res.json();

    const list = document.getElementById('list');
    list.innerHTML = "";

    data.forEach(p => {
        const li = document.createElement('li');
        li.innerText = `${p.name} - ${p.age}`;
        list.appendChild(li);
    });
}

async function addDoctor() {
    const name = document.getElementById('dname').value;
    const specialization = document.getElementById('specialization').value;

    if (!name || !specialization) {
        alert("Fill all fields");
        return;
    }

    await fetch('/add-doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, specialization })
    });

    alert("Doctor Added");
}

async function getDoctors() {
    const res = await fetch('/doctors');
    const data = await res.json();

    const list = document.getElementById('doctorList');
    list.innerHTML = "";

    data.forEach(d => {
        const li = document.createElement('li');
        li.innerText = `${d.name} - ${d.specialization}`;
        list.appendChild(li);
    });
}

async function addAppointment() {
    const name = document.getElementById('apName').value;
    const doctor = document.getElementById('apDoctor').value;
    const date = document.getElementById('apDate').value;

    if (!name || !doctor || !date) {
        alert("Fill all fields");
        return;
    }

    await fetch('/add-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, doctor, date })
    });

    alert("Appointment Booked");
}

async function getAppointments() {
    const res = await fetch('/appointments');
    const data = await res.json();

    const list = document.getElementById('appointmentList');
    list.innerHTML = "";

    data.forEach(a => {
        const li = document.createElement('li');
        li.innerText = `${a.name} with Dr. ${a.doctor} on ${a.date}`;
        list.appendChild(li);
    });
}