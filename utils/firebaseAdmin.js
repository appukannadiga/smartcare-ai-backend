// backend/utils/firebaseAdmin.js
const admin = require('firebase-admin');
let db = null;

function initializeFirebaseAdmin() {
  if (process.env.FIREBASE_ADMIN_JSON) {
    try {
      // Parse the service account key from environment variable
      const serviceAccount = JSON.parse(process.env.FIREBASE_ADMIN_JSON);
      
      // Initialize Firebase Admin
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: `https://${serviceAccount.project_id}.firebaseio.com`
      });
      
      // Get Firestore instance
      db = admin.firestore();
      console.log('Firebase Admin initialized successfully');
    } catch (error) {
      console.error('Error initializing Firebase Admin:', error.message);
      console.warn('Firebase functionality will be disabled');
    }
  } else {
    console.warn('FIREBASE_ADMIN_JSON not provided, Firebase functionality will be disabled');
  }
}

module.exports = {
  initializeFirebaseAdmin,
  db
};