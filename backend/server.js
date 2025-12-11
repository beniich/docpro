const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const stripe = require('stripe')('sk_test_mock_key'); // Placeholder key
const { GoogleSpreadsheet } = require('google-spreadsheet');

const app = express();
app.use(cors());
app.use(express.json());

// Cloud DB Connection (Mock or Real)
// using a local fallback if env var not present, but for now specific string as requested
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost/dentist-db';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Connection Error:', err));

// --- SCHEMAS ---

// Schéma Cabinet (profil)
const CabinetSchema = new mongoose.Schema({
  name: String,
  profile: { 
    logo: String, 
    theme: String,
    primaryColor: String 
  },
  email: String,
});
const Cabinet = mongoose.model('Cabinet', CabinetSchema);

// Schéma Patient (avec cabinet_id pour séparation)
const PatientSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  specialty: String, // e.g. orthodontie, generaliste
  cabinet_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Cabinet', required: true },
  nextAppointment: Date,
});
const Patient = mongoose.model('Patient', PatientSchema);

// --- ENDPOINTS ---

// 1. Cabinets (Creation/Simulated Login)
app.post('/api/cabinets', async (req, res) => {
  try {
    const cabinet = new Cabinet(req.body);
    await cabinet.save();
    res.json(cabinet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/cabinets', async (req, res) => {
  const cabinets = await Cabinet.find();
  res.json(cabinets);
});

// 2. Patients (Scoped by Cabinet)
app.post('/api/patients', async (req, res) => {
  try {
    const { cabinet_id } = req.body;
    if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id required' });
    
    const patient = new Patient(req.body);
    await patient.save();
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/patients', async (req, res) => {
  try {
    const { cabinet_id } = req.query;
    if (!cabinet_id) return res.status(400).json({ error: 'cabinet_id required' });
    
    // Isolation des données
    const patients = await Patient.find({ cabinet_id });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Export Google Sheets (Simulation/Integration)
app.post('/api/export-sheets', async (req, res) => {
  try {
    const { cabinet_id, rows } = req.body;
    // Simulation if no creds
    console.log(`Exporting ${rows.length} rows for cabinet ${cabinet_id} to Google Sheets...`);
    
    // Real implementation requires valid creds
    // const doc = new GoogleSpreadsheet('SHEET_ID_HERE');
    // await doc.useServiceAccountAuth({ ... });
    // await doc.loadInfo();
    // const sheet = doc.sheetsByIndex[0];
    // await sheet.addRows(rows);
    
    res.json({ success: true, message: 'Exported successfully (simulated)' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Basic Services & Notifications
app.post('/api/reminders', async (req, res) => {
  const { email, type } = req.body; // type: 'email' or 'sms'
  
  if (type === 'email') {
    // Nodemailer setup
    // const transporter = nodemailer.createTransport({ ... });
    // transporter.sendMail({ ... });
    console.log(`Sending email reminder to ${email} (Basic Plan: Included)`);
  } else if (type === 'sms') {
    console.log(`Sending SMS to ${email} (Add-on: 0.10€ charged)`);
  }
  
  res.json({ success: true });
});

// 5. Checkout (Stripe)
app.post('/api/checkout', async (req, res) => {
  try {
    // const session = await stripe.checkout.sessions.create({ ... });
    // res.json({ id: session.id });
    res.json({ id: 'mock_session_id', url: 'http://localhost:5173/success' }); // Mock for dev
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
