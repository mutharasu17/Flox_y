const fs = require('fs');
const path = require('path');

try {
    // Read the service account key
    const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    
    // Create properly formatted .env content
    const envContent = `# Database
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-here"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-here"

# Gmail Configuration for Email Services
GMAIL_USER="your-email@gmail.com"
GMAIL_PASS="your-app-password-here"

# Firebase Admin Configuration
FIREBASE_PROJECT_ID="${serviceAccount.project_id}"
FIREBASE_CLIENT_EMAIL="${serviceAccount.client_email}"
FIREBASE_PRIVATE_KEY="${serviceAccount.private_key}"

# Development
NODE_ENV="development"
`;

    // Write to .env file
    fs.writeFileSync(path.join(__dirname, '.env'), envContent);
    
    console.log('✅ Firebase credentials properly formatted in .env file');
    console.log('🔑 Project ID:', serviceAccount.project_id);
    console.log('📧 Client Email:', serviceAccount.client_email);
    console.log('🔐 Private Key: [PROPERLY FORMATTED]');
    
} catch (error) {
    console.error('❌ Error fixing .env file:', error.message);
}
