# Creators.app: Sign in, sign up and Bookings

React 19 + Vite + Tailwind CSS v4 + React Router. No backend, all data is mocked in the browser (localStorage).

## Run

```bash
npm install
npm run dev
```

Build: `npm run build`. Deploys as a static SPA (`vercel.json` has the rewrite).

## Flows

- Landing page: Sign In / Join as a Creator / Get Started open the auth modal
- Email: an address containing `new` starts a new account ** (eg: punitha.new@test.com)** (create password, strength rules), any other address is an existing account (password `Password@123`, forgot password flow included)
- Phone: any 10 digit number, OTP `123456` (wrong code shows the error state, 30s resend timer)
- Google / Apple buttons sign in with a mock account
- Complete your profile: username `aanya`, `admin`, `creator`, `karina` are taken (suggestion chips), photo upload accepts PNG/JPG under 5 MB and at least 300x300, with crop
- Welcome: website preview with colour and font pickers
- Bookings: first-time intro, Availability & pricing (weekly hours, copy hours, unavailable days with booked-call warnings, booking rules, unsaved changes prompt), requests (accept, decline with undo, details), upcoming calls, cancel, call notifications
- Use the "Demo: call time" select in the sidebar to preview 10 minutes before and live call states
