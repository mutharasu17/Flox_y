const fs = require('fs');
const path = require('path');

try {
    const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    
    console.log('🔑 Firebase Credentials Extracted:');
    console.log('');
    console.log('Add these to your .env file:');
    console.log('');
    console.log(`FIREBASE_PROJECT_ID="${serviceAccount.project_id}"`);
    console.log(`FIREBASE_CLIENT_EMAIL="${serviceAccount.client_email}"`);
    console.log('FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----');
    
    // Split the private key into lines and join with \n
    const privateKeyLines = serviceAccount.private_key.split('\n');
    privateKeyLines.forEach((line, index) => {
        if (index === 0 || index === privateKeyLines.length - 1) {
            console.log(line);
        } else {
            console.log(line);
        }
    });
    
    console.log('-----END PRIVATE KEY-----"');
    console.log('');
    console.log('✅ Copy these lines to your backend/.env file');
    
} catch (error) {
    console.error('❌ Error reading serviceAccountKey.json:', error.message);
    console.log('Make sure the file exists in the backend root directory');
}
