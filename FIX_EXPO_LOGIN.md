# 🔧 Fix Expo Login Issue

## ❌ Error
```
You don't have the required permissions to perform this operation.
Entity not authorized: AppEntity[7a01e9a9-c38d-43f7-b97c-40a6915cc339]
```

## 🔍 Root Cause
You're logged into the **wrong Expo account**. The project belongs to `xyzrajabhai` but you're logged in as a different user.

## ✅ Solution

### Step 1: Check Current User
```bash
eas whoami
```

**Expected**: Should show `xyzrajabhai`  
**If different**: You're logged in as wrong user

### Step 2: Logout
```bash
eas logout
```

### Step 3: Login with Correct Account
```bash
eas login
```

**Enter**:
- **Username**: `xyzrajabhai`
- **Password**: (your xyzrajabhai password)

### Step 4: Verify Login
```bash
eas whoami
```

**Should show**: `xyzrajabhai`

### Step 5: Try Build Again
```bash
eas build --platform android --profile preview --clear-cache
```

---

## 🔐 If You Don't Know the Password

### Option 1: Reset Password
1. Go to: https://expo.dev/login
2. Click "Forgot Password"
3. Enter email for `xyzrajabhai` account
4. Follow reset instructions
5. Use new password in terminal

### Option 2: Check Saved Credentials
Look in your password manager or browser saved passwords for:
- Site: expo.dev
- Username: xyzrajabhai

### Option 3: Use Different Account
If you can't access `xyzrajabhai`, you'll need to:
1. Create a new Expo project with your account
2. Update `app.json` with new project ID
3. Build with your account

---

## 🎯 Quick Fix Commands

```bash
# 1. Logout
eas logout

# 2. Login
eas login
# Enter: xyzrajabhai + password

# 3. Verify
eas whoami

# 4. Build
eas build --platform android --profile preview --clear-cache
```

---

## ⚠️ Important Notes

1. **Project Ownership**: This project is owned by `xyzrajabhai`
2. **Cannot Transfer**: You must use the owner's account to build
3. **Team Access**: Or the owner can add you as a team member

---

## 🔄 Alternative: Create New Project

If you can't access `xyzrajabhai` account:

### Step 1: Login with Your Account
```bash
eas logout
eas login
# Use YOUR Expo account
```

### Step 2: Create New Project
```bash
eas init
```

This will create a new project ID.

### Step 3: Update app.json
Replace the project ID in `app.json`:
```json
"extra": {
  "eas": {
    "projectId": "YOUR-NEW-PROJECT-ID"
  }
}
```

### Step 4: Build
```bash
eas build --platform android --profile preview
```

---

## 📞 Need Help?

### Check Account Details
```bash
# See who you're logged in as
eas whoami

# See account details
eas account:view
```

### Expo Dashboard
Visit: https://expo.dev/accounts/xyzrajabhai/projects/joincab

If you can't access this page, you don't have permission to this project.

---

**Last Updated**: 2026-05-27  
**Status**: Login Issue - Need Correct Account
