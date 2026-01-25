const admin = require('firebase-admin');

try {
  // Load your service account
  const serviceAccount = require('./serviceAccountKey.json');
  
  // Initialize Firebase Admin
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://faith-connect-c492d-default-rtdb.firebaseio.com",
    storageBucket: "faith-connect-c492d.appspot.com"
  });
  
  console.log('✅ Firebase Admin SDK initialized successfully!');
  console.log(`   Project: ${serviceAccount.project_id}`);
  console.log(`   Service Account: ${serviceAccount.client_email}`);
  
} catch (error) {
  console.warn('⚠️ Firebase Admin initialization warning:', error.message);
  console.warn('👉 To fix this, place your serviceAccountKey.json in the backend directory.');
  console.warn('👉 The server will continue to run, but Firebase features may not work.');
}

module.exports = admin;
