# Registration System & Admin Panel

## 📋 Overview

The registration system automatically captures visitor data (Name, Phone, Email) when visitors first access the app. All registered data is stored in Firebase Firestore and accessible via the Admin Panel.

---

## 🎯 How It Works

### For Visitors:
1. ✅ Visitor opens app (index.html or sell.html)
2. ✅ Registration modal appears after 1 second
3. ✅ Visitor enters: Name, Phone, Email
4. ✅ Clicks "Register & Continue"
5. ✅ Data saved to Firebase
6. ✅ Modal closes, visitor can browse/sell
7. ✅ Won't see registration modal again in same browser session (stored in localStorage)

### For You (Admin):
- Access **Admin Panel** at `admin.html`
- View all registered visitors
- Search, filter, export as CSV
- See registration statistics (Today, This Week, Total)

---

## 📊 Admin Panel Features

### View Registrations
- **Access:** Open `/admin.html` in your browser
- **Table Columns:**
  - Name
  - Phone (clickable to call)
  - Email (clickable to email)
  - Registration Date & Time
  - Visitor ID (unique identifier)

### Statistics Dashboard
- **Total Registrations:** All-time count
- **Today:** Registrations in the last 24 hours
- **This Week:** Registrations in the last 7 days

### Search & Filter
- Search box: Find visitors by name, phone, or email
- Results update in real-time

### Export Data
- Click **"📥 Export CSV"** to download all visitor data
- File format: Comma-separated values (Excel/Sheets compatible)
- Filename: `rai-poultrylink-visitors-YYYY-MM-DD.csv`

### Refresh Data
- Click **"🔄 Refresh"** to reload latest registrations

---

## 🔧 Technical Details

### Registration Data Stored:
```javascript
{
  name: "John Adeyemi",
  phone: "08012345678",
  email: "john@example.com",
  registeredAt: <Firebase Timestamp>,
  userAgent: "Mozilla/5.0...",
  timestamp: "2026-07-27T10:30:00Z"
}
```

### Database Collection:
- **Firestore Collection:** `visitors`
- **Auto-generated Document IDs:** Each registration gets a unique ID

### Files Involved:
- **Frontend:** `register.js` (handles registration modal and form)
- **Styling:** Added to `style.css` (.modal, .modal-content, .reg-form classes)
- **Admin:** `admin.html` (displays all registrations)
- **HTML:** Registration modals added to `index.html` and `sell.html`

---

## 🔐 Security Setup

### For Admin Panel Security:
Add authentication before going live. Update `admin.html` to require a password:

```javascript
// Add at the top of the <script> section in admin.html
const ADMIN_PASSWORD = "your-secure-password-here";
const password = prompt("Enter admin password:");
if (password !== ADMIN_PASSWORD) {
  document.body.innerHTML = "<p style='text-align:center; padding:40px;'>Access Denied</p>";
  throw new Error("Unauthorized");
}
```

### Firebase Security Rules (Firestore):
Update security rules in Firebase Console → Firestore → Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Anyone can read/write listings (for listings collection)
    match /listings/{document=**} {
      allow read: if true;
      allow write: if true; // Tighten later
    }
    
    // Only authenticated users can read visitors
    match /visitors/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

---

## 📱 Visitor Experience

### First Visit (Registration):
```
1. Visitor opens Rai PoultryLink Ng
   ↓
2. Modal popup: "Welcome to Rai PoultryLink Ng! 🐔"
   ↓
3. Fills: Name, Phone, Email (30 seconds)
   ↓
4. Clicks "Register & Continue"
   ↓
5. Success message: "✅ Welcome! Registration complete"
   ↓
6. Modal closes automatically
   ↓
7. Visitor can browse listings or post products
```

### Subsequent Visits (Same Browser):
- Modal doesn't appear again (registration remembered locally)
- Can browse and sell freely
- If they clear browser cookies/cache, they'd register again

---

## 📧 Email Integration (Optional)

To send automatic welcome emails when visitors register, add:

```javascript
// In register.js, after successful registration:
fetch('https://your-email-service.com/send-email', {
  method: 'POST',
  body: JSON.stringify({
    to: email,
    subject: 'Welcome to Rai PoultryLink Ng! 🐔',
    message: `Hi ${name}, thanks for joining!`
  })
});
```

Popular services: SendGrid, Mailgun, Firebase Cloud Functions

---

## 📞 Support

**Contact the team:**
- **WhatsApp:** +234 903 157 8441 or +234 803 988 3584
- **For Firebase help:** https://firebase.google.com/support

