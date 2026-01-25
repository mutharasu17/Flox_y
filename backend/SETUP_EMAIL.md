# Email Setup for Password Reset

## Gmail Configuration

### 1. Enable 2-Factor Authentication
1. Go to [Google Account Settings](https://myaccount.google.com/)
2. Enable 2-Factor Authentication if not already enabled

### 2. Generate App Password
1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" for the app
3. Select "Other (Custom name)" and enter "Floxy Backend"
4. Copy the generated 16-character password

### 3. Update Environment Variables
Add these to your `.env` file:

```bash
GMAIL_USER="your-email@gmail.com"
GMAIL_PASS="your-16-character-app-password"
```

### 4. Test the Setup
Start your backend and test the forgot password flow:

```bash
npm run dev
```

## Email Flow

1. User enters email in "Forgot Password" screen
2. Backend generates secure token (1 hour expiry)
3. Email is sent with deep link: `faithconnect://reset-password?token={token}`
4. User clicks email link → App opens → ResetPasswordScreen loads with token
5. User enters new password → Updates in Firebase & Prisma

## Security Features

- ✅ Tokens expire in 1 hour
- ✅ Tokens are marked as used after reset
- ✅ Secure random token generation
- ✅ Email verification required
- ✅ Deep link protection

## Troubleshooting

### "Email could not be sent" Error
- Check Gmail credentials in `.env`
- Ensure 2FA is enabled
- Use App Password (not regular password)
- Check network connectivity

### Deep Link Not Working
- Ensure app is built with deep linking support
- Test on physical device (simulator may have issues)
- Check `app.json` configuration

### Firebase Password Update Not Working
- Ensure `serviceAccountKey.json` is in backend root
- Check Firebase project configuration
- Verify IAM permissions
