# HolidayHub — Travel & Tour Booking System

A modern, responsive Travel & Tour Booking web application built with React, Vite, Bootstrap, and Firebase. Users can explore curated tour packages, search and filter trips, save favorites to their wishlist, send inquiries, book trips with live price calculation, view printable booking receipts, and cancel their own bookings.

## Live Demo

🚀 **Live Project:** (https://holidayhub-50c56.web.app/)

Click the link above to explore the live application.

## Features

- User Registration and Login (Email & Password)
- Google Sign-In Authentication
- Firebase Session Persistence with Context API
- Protected Routes for Authenticated Pages
- Home Page Hero Carousel with Quick Search Bar & Live Stats
- Public Trip Catalog (16 Curated Destinations)
- Search Trips by Name, Destination, or Overview
- Filter Trips by Budget Range and Difficulty Level
- Sort Trips by Featured, Price, and Rating
- Grid and List View Toggle
- View Individual Trip Details with Day-by-Day Itinerary Accordion
- Share Trip Link & Related Trips Recommendations
- Send Trip Inquiry Modal (Saved to Firestore)
- Per-User Wishlist / Saved Trips (`localStorage` isolated by user UID)
- Live Navbar Saved Trips Counter Badge
- Book Trips with Real-Time Total Price Calculation
- Booking Confirmation Screen with Booking ID
- My Bookings Dashboard with KPI Summary Cards
- Printable E-Booking Receipt Modal
- Cancel Own Bookings with Confirmation Modal
- Global Floating Toast Notifications
- Custom 404 Not Found Page
- Responsive User Interface with Sunset Coral & Warm Sand Theme

## Technology Stack

### Frontend
- React.js (v19)
- Vite (v8)
- JavaScript
- React Router DOM (v7)
- Bootstrap (v5.3)
- React Bootstrap (v2.10)
- Context API
- Custom CSS (Playfair Display & DM Sans fonts)

### Backend & Services
- Firebase Authentication (Email/Password & Google Sign-In)
- Cloud Firestore (`bookings` and `inquiries` collections)
- Firebase Hosting (Deployment)
- Browser `localStorage` (Per-user wishlist storage)

## Trip Difficulty Levels

- Easy
- Moderate
- Challenging

## Project Structure

    src/
    ├── config/
    │   └── firebase.js
    │
    ├── context/
    │   ├── AuthContext.jsx
    │   ├── WishlistContext.jsx
    │   └── ToastContext.jsx
    │
    ├── data/
    │   └── trip.js
    │
    ├── utils/
    │   └── format.js
    │
    ├── routes/
    │   ├── MainLayout.jsx
    │   └── ProtectedRoute.jsx
    │
    ├── components/
    │   ├── ui/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   └── WishlistButton.jsx
    │   │
    │   └── pages/
    │       ├── Home.jsx
    │       ├── Trips.jsx
    │       ├── TripDetails.jsx
    │       ├── Login.jsx
    │       ├── BookNow.jsx
    │       ├── MyBooking.jsx
    │       ├── SavedTrips.jsx
    │       └── NotFound.jsx
    │
    ├── index.css
    ├── App.jsx
    └── main.jsx

## Application Routes

| Route | Component | Access | Description |
|---|---|---|---|
| `/` | Home | Public | Hero slider, quick search, stats, featured trips & reviews |
| `/trips` | Trips | Public | All trips with search, budget/difficulty filter, sort & Grid/List toggle |
| `/trips/:id` | TripDetails | Public | Full itinerary, share link, wishlist & inquiry modal |
| `/auth` | Auth (`Login.jsx`) | Public | Email/Password Login, Sign Up & Google Sign-In |
| `/saved` | SavedTrips | Protected | Logged-in user's saved wishlist trips |
| `/book-now/:id` | BookNow | Protected | Trip booking form, live total & confirmation |
| `/my-bookings` | MyBooking | Protected | User's bookings, KPI stats, receipt print & cancel |
| `*` | NotFound | Public | Custom 404 fallback page |

## Firestore Collections

| Collection | Operations | Description |
|---|---|---|
| `bookings` | Create, Read (own), Delete (own) | Stores trip bookings linked to `userId` |
| `inquiries` | Create | Stores trip inquiry messages from users |

### Booking Document Fields

| Field | Description |
|---|---|
| `userId` | Authenticated Firebase user UID |
| `tripId`, `tripName`, `tripImage` | Selected trip details |
| `destination`, `duration` | Trip location and length |
| `pricePerPerson`, `travelers`, `totalPrice` | Price calculation fields |
| `fullName`, `email`, `phone` | Traveler contact details |
| `travelDate`, `message` | Selected date and optional note |
| `status`, `createdAt` | Booking status (`Confirmed`) and server timestamp |

## Authentication and Authorization

The application uses Firebase Authentication.

- Users can register and log in with Email/Password or Google Sign-In.
- Authentication state is managed globally using React Context API (`AuthContext`).
- Protected routes prevent unauthorized access to booking and saved pages.
- `SavedTrips`, `BookNow`, and `MyBooking` pages require authentication.
- After login, users are redirected back to the page they originally tried to visit.

## Per-User Data Isolation

- **Bookings:** Firestore queries filter strictly by `where("userId", "==", user.uid)` along with ownership checks before deleting/canceling.
- **Saved Trips (Wishlist):** Stored per user under `holidayhub_wishlist_<user.uid>` in `localStorage` and cleared from active state on logout, so one user never sees another user's saved trips.

Important: Database-level security must be enforced using Firestore Security Rules. Frontend checks alone do not provide security.

### Recommended Firestore Security Rules

    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /bookings/{bookingId} {
          allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
          allow read, delete: if request.auth != null && resource.data.userId == request.auth.uid;
        }
        match /inquiries/{inquiryId} {
          allow create: if true;
          allow read, delete: if false;
        }
      }
    }

## Environment Variables

Create a `.env` file in the project root with your Firebase configuration:

    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Security Notes

- Never commit your `.env` file or private credentials to GitHub.
- Add `.env` to `.gitignore` before pushing the repository.
- Always enforce user ownership checks inside Firestore Security Rules.
- Keep `inquiries` read/delete access restricted on the server side.

## Future Improvements

- Sync Wishlist to Cloud Firestore across multiple devices.
- Online Payment Gateway Integration (Razorpay / Stripe).
- Admin Dashboard to manage trips, bookings, and inquiries.
- User Profile Management & Password Reset.
- Traveler Reviews and Ratings submission.
- Email/WhatsApp Booking Confirmation notifications.

## Author

**Ankit Shiyal**
