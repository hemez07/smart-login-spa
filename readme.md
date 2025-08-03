
# SmartLoginApp

SmartLoginApp is a simple Single Page Application (SPA) that uses **Google OAuth (OIDC)** to authenticate users and display minimal user demographic information such as name, email, and profile picture.

---

## ✨ Features

- ✅ Google Sign-In using OpenID Connect (OIDC)
- ✅ Displays user's name, email, and profile picture
- ✅ Clean, responsive UI built with HTML, CSS, and JavaScript
- ✅ No framework or build tools required

---

## 🗂️ Folder Structure

```smart-login-spa/
├── index.html       # Main HTML page
├── style.css        # Styling for the app
└── auth.js          # JavaScript logic to handle Google login
```

---

## 🚀 How to Run Locally

1. **Download or Clone this repository**

```bash
git clone https://github.com/hemez07/smart-login-spa.git
cd smart-login-spa
```

2.**Replace your Google Client ID**

Open `index.html` and replace the `data-client_id` value with your own from the Google Cloud Console.

```html
data-client_id="YOUR_GOOGLE_CLIENT_ID"
```

3.**Open with a Live Server**

If you're using **VS Code**, install the **Live Server** extension and click “Go Live” or use:

```bash
python -m http.server 5505
```

The app will open in your browser at [http://localhost:5505](http://localhost:5505)

---

## 🧠 How It Works

- Google’s script (`https://accounts.google.com/gsi/client`) is loaded
- The user clicks the Sign-In button
- On successful login, Google returns a JWT
- The token is decoded using `jwt_decode()` to extract the user info
- Name, email, and profile picture are displayed dynamically
