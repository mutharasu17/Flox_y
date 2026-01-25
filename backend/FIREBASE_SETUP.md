# 🔥 Firebase Admin Setup for Password Reset

## Why Firebase Admin is Needed

The password reset system needs to update passwords in Firebase Authentication so users can actually log in with their new passwords. Without Firebase Admin, the reset flow only stores tokens in Prisma but doesn't update the actual Firebase passwords.

## 🚀 Quick Setup (Method 1: Environment Variables)

### 1. Go to Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `faith-connect-c492d`

### 2. Generate Service Account Key
1. Go to **Project Settings** ⚙️
2. Click **Service accounts** tab
3. Click **Generate new private key**
4. Select **Firebase Admin SDK**
5. Click **Generate key**
6. Download the JSON file

### 3. Add to .env file
Copy these values from the downloaded JSON file to your `backend/.env`:

```bash
FIREBASE_PROJECT_ID="faith-connect-c492d"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxxxx@faith-connect-c492d.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...
[Your full private key here]
-----END PRIVATE KEY-----"
```

### 4. Restart Backend
```bash
cd backend
npm run dev
```

## 📁 Alternative Setup (Method 2: Service Account File)

1. Download the service account JSON file from Firebase Console
2. Rename it to `serviceAccountKey.json`
3. Place it in the backend root directory (`/backend/serviceAccountKey.json`)
4. Restart backend

## ✅ Verification

After setup, you should see this in backend logs:
```
✅ Firebase Admin SDK initialized with environment variables!
```

## 🧪 Test Password Reset

1. Try forgot password in mobile app
2. Use dev token to test reset
3. Check backend logs for:
   ```
   ✅ Firebase password updated successfully
   ✅ Prisma user found and verified: user@example.com
   ```

## 🔍 Troubleshooting

### "Firebase Admin initialization warning"
- Check environment variables are set correctly
- Ensure private key has proper line breaks (`\n`)
- Verify project ID matches your Firebase project

### "Failed to update password in both Firebase and Prisma"
- Check Firebase console for project settings
- Ensure service account has proper permissions
- Verify network connectivity

### Private Key Format Issues
Make sure your private key in `.env` looks like:
```bash
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSj...\n-----END PRIVATE KEY-----\n"
```

## 🎯 Expected Behavior

Once Firebase Admin is configured:
1. **Forgot Password** → Token stored in Prisma ✅
2. **Reset Password** → Firebase password updated ✅
3. **User Login** → New password works in Firebase ✅
4. **Prisma Sync** → User record verified ✅

The complete password reset flow will work end-to-end! 🌊
