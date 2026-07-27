# Rai PoultryLink Ng 🐔

A simple, free website that connects poultry **sellers** and **buyers** across Nigeria — live birds, dressed chicken, eggs, day-old chicks, and feed. Sellers post a listing; buyers browse, filter by category/state, and message the seller directly on WhatsApp or by phone call.

No backend server needed — it uses **Firebase** (free tier) to store listings, and can be hosted for free on **GitHub Pages**.

---

## What's in this folder

```
chicken-market/
├── index.html          ← Homepage (browse & search listings)
├── sell.html            ← Page for sellers to post a listing
├── css/style.css        ← All styling
├── js/data.js            ← States, categories, helper functions
├── js/firebase-config.js ← YOU need to add your Firebase keys here
├── js/app.js              ← Browse page logic
├── js/sell.js              ← Sell page logic
└── README.md              ← This file
```

---

## Step 1: Create a free Firebase project (stores your listings)

1. Go to **console.firebase.google.com** and sign in with a Google account.
2. Click **Add project**, give it a name (e.g. "naijapoultry"), and finish the setup wizard (you can turn off Google Analytics — not needed).
3. Once inside your project, click the **`</>`** (web) icon to register a new web app. Give it any nickname and click **Register app**.
4. Firebase will show you a code block with a `firebaseConfig` object like this:
   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "naijapoultry.firebaseapp.com",
     projectId: "naijapoultry",
     storageBucket: "naijapoultry.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef"
   };
   ```
   Copy these values into `js/firebase-config.js` in this project, replacing the placeholder text.
5. In the left sidebar, go to **Build → Firestore Database → Create database**. Choose **Start in test mode** for now (this lets the app read/write freely while you're setting up — you'll lock it down in Step 2).

## Step 2: Secure your database (do this before sharing the link publicly)

Test mode allows anyone to read/write for 30 days, then locks everything. Instead, go to **Firestore Database → Rules** and replace the rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /listings/{listing} {
      allow read: if true;          // anyone can browse listings
      allow create: if true;        // anyone can post a listing
      allow update, delete: if false; // nobody can edit/delete (yet)
    }
  }
}
```

This lets buyers browse freely and sellers post freely, but prevents anyone from editing or deleting other people's listings. Click **Publish**.

## Step 3: Put this project on GitHub

1. Go to **github.com** and log into your account (create one free if you don't have it).
2. Click the **+** icon top-right → **New repository**. Name it e.g. `naijapoultry-market`, keep it **Public**, then click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Drag and drop **all the files and folders** from this `chicken-market` folder into the upload box (make sure `css/` and `js/` folders come along with their files inside).
5. Scroll down and click **Commit changes**.

## Step 4: Publish it live for free with GitHub Pages

1. In your repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. The repository now includes an automatic workflow that publishes the site whenever you push to `main`.
4. Wait 1–2 minutes, then refresh — GitHub will show you a live URL like:
   `https://your-username.github.io/naijapoultry-market/`
5. That's your live website! Share this link with sellers and buyers.

---

## How it works

- **Buyers**: open the homepage, filter by category/state, tap **WhatsApp Seller** or **Call** to contact the seller directly. No account needed.
- **Sellers**: click **Post a Listing**, fill the form, submit — the listing appears instantly on the homepage for everyone to see. No account needed either (keeps things simple for a first version).

## What to add next (as the business grows)

- Seller accounts/login (Firebase Authentication) so sellers can edit or remove their own listings
- Photo uploads for each listing (Firebase Storage)
- Ratings/reviews for sellers to build trust
- In-app order tracking instead of just WhatsApp handoff
- Push notifications for price alerts by category/state
- A simple admin view to remove spam listings

Happy to help build any of these next — just ask.
