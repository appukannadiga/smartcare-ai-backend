// backend/routes/mood.js
const express = require('express');
const router = express.Router();
const { db } = require('../utils/firebaseAdmin');

// Mood tracking route - for storing mood logs
router.post('/log', async (req, res) => {
  try {
    const { userId, mood, note, date } = req.body;

    if (!userId || !mood || mood < 1 || mood > 10) {
      return res.status(400).json({ error: 'User ID and mood (1-10) are required' });
    }

    // Validate inputs
    if (typeof mood !== 'number') {
      return res.status(400).json({ error: 'Mood must be a number between 1 and 10' });
    }

    // Save to Firestore if Firebase Admin is initialized
    if (db) {
      await db.collection('users').doc(userId).collection('moodLogs').add({
        mood,
        note: note || '',
        date: date ? new Date(date) : new Date(),
        timestamp: new Date()
      });
    } else {
      console.warn('Firebase Admin not initialized, skipping mood log storage');
    }

    res.json({ message: 'Mood logged successfully' });
  } catch (error) {
    console.error('Error in mood log route:', error);
    res.status(500).json({ 
      error: 'Failed to log mood', 
      message: 'Please try again later' 
    });
  }
});

// Mood data retrieval route
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    let moodLogs = [];

    // Retrieve from Firestore if Firebase Admin is initialized
    if (db) {
      const snapshot = await db.collection('users').doc(userId).collection('moodLogs')
        .orderBy('date', 'desc')
        .limit(7)
        .get();

      snapshot.forEach(doc => {
        moodLogs.push({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date.toDate().toISOString().split('T')[0],
          timestamp: doc.data().timestamp.toDate()
        });
      });
    } else {
      console.warn('Firebase Admin not initialized, returning mock data');
      // Return mock data
      moodLogs = [
        { date: '2023-01-01', mood: 7, note: 'Great day!' },
        { date: '2023-01-02', mood: 5, note: 'Average day' },
        { date: '2023-01-03', mood: 8, note: 'Excellent mood' },
        { date: '2023-01-04', mood: 6, note: 'Tired but okay' },
        { date: '2023-01-05', mood: 4, note: 'Stressful day' },
        { date: '2023-01-06', mood: 7, note: 'Better day' },
        { date: '2023-01-07', mood: 6, note: 'Mixed emotions' },
      ];
    }

    res.json({ moodLogs });
  } catch (error) {
    console.error('Error in mood retrieval route:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve mood logs', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;