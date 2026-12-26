# Isha Bhalala — Full Stack Developer Portfolio

A personalized, animated portfolio built with React, Vite, Framer Motion, Three.js / React Three Fiber, Express, and MongoDB.

## What's updated
- Resume-based profile, contact details, skills, languages, work experience, education, and project descriptions.
- Elegant plum, lavender, rose, and soft-gold visual theme.
- Animated hero, profile portrait from the supplied resume, 3D orb, floating details, scroll reveals, hover transitions, and responsive layout.
- Download Resume button linked to `frontend/public/isha-bhalala-resume.pdf`.
- Root-level `npm start` command opens the Vite site in the default browser automatically. Set Google Chrome as the Windows default browser if you specifically want Chrome.

## 1. Install frontend dependencies (one time)
Open a terminal in this project folder and run:

```bash
npm run install:frontend
```

Alternatively:

```bash
cd frontend
npm install
```

## 2. Run the portfolio
From the main project folder, run only:

```bash
npm start
```

Vite will open the site automatically in your default browser. Keep the terminal open while using the site.

## 3. Contact form
The form sends messages to Gmail through [Web3Forms](https://web3forms.com). No password or backend is needed.

1. Enter your Gmail address on web3forms.com to receive a free Access Key.
2. Paste it into `web3formsKey` in `frontend/src/data.js`.

While the key is empty, the form opens the visitor's email app with a pre-filled message.

The `backend` folder (Express + MongoDB) is an optional alternative and is not used by the form now.

## 4. Personalization notes
- Resume details are in `frontend/src/data.js`.
- Replace project descriptions or add real GitHub/live-demo URLs when available.
- LinkedIn URL, email, phone, and location are currently populated from the supplied resume.
- Profile image is cropped from the portrait on the supplied resume and saved at `frontend/public/images/isha-profile.jpg`.

Do not commit `.env` files or database credentials.
