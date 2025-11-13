// backend/index.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');

// Load environment variables
dotenv.config();

// Import routes
const symptomsRoute = require('./routes/symptoms');
const medicineRoute = require('./routes/medicine');
const dietRoute = require('./routes/diet');
const moodRoute = require('./routes/mood');
const chatRoute = require('./routes/chat');
const fitnessRoute = require('./routes/fitness');
const sleepRoute = require('./routes/sleep');
const stressRoute = require('./routes/stress');
const periodRoute = require('./routes/period');
const waterRoute = require('./routes/water');
const skinRoute = require('./routes/skin');
const caloriesRoute = require('./routes/calories');
const interactionsRoute = require('./routes/interactions');
const firstaidRoute = require('./routes/firstaid');
const wellnessRoute = require('./routes/wellness');
const recipesRoute = require('./routes/recipes');
const emergencyRoute = require('./routes/emergency');
const reportRoute = require('./routes/report');

// Initialize Firebase Admin if credentials are provided
const { initializeFirebaseAdmin } = require('./utils/firebaseAdmin');
initializeFirebaseAdmin();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/symptoms', symptomsRoute);
app.use('/medicine', medicineRoute);
app.use('/diet', dietRoute);
app.use('/mood', moodRoute);
app.use('/chat', chatRoute);
app.use('/fitness', fitnessRoute);
app.use('/sleep', sleepRoute);
app.use('/stress', stressRoute);
app.use('/period', periodRoute);
app.use('/water', waterRoute);
app.use('/skin', upload.single('image'), skinRoute);
app.use('/calories', upload.single('image'), caloriesRoute);
app.use('/interactions', interactionsRoute);
app.use('/firstaid', firstaidRoute);
app.use('/wellness', wellnessRoute);
app.use('/recipes', recipesRoute);
app.use('/emergency', emergencyRoute);
app.use('/report', reportRoute);

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ message: 'SmartCare AI Backend is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`SmartCare AI Backend server running on port ${PORT}`);
});