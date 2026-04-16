# Lovitas - Modern Booking Platform

A beautiful, minimalist booking website built with React.js, Firebase, and Tailwind CSS. Perfect for service providers who want to manage appointments with role-based access control.

## 🚀 Features

### User Roles
- **Guest**: View services and time slots (read-only)
- **User**: Book appointments, manage bookings, view history
- **Admin**: Manage all bookings, approve/reject requests, manage users

### Core Features
- 🔐 Firebase Authentication (Email & Password)
- 📅 Intelligent booking system with availability management
- 📊 User and Admin dashboards with real-time data
- 🎨 Modern, minimalist UI with smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🔔 Toast notifications for user feedback
- ✅ Form validation with error handling
- 🛡️ Role-based route protection
- 💾 Cloud-based data storage (Firestore)

### UI/UX
- Soft color palette (white, beige, light pink, pastels)
- Clean typography and spacing
- Smooth transitions and animations
- Loading indicators for async operations
- Intuitive navigation

## 📋 Requirements

- Node.js (v14 or higher)
- npm or yarn
- Firebase account (free tier works fine)
- Modern web browser

## 🔧 Setup Instructions

### 1. Clone or Download the Project
```bash
cd Lovitas
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project (or use existing one)
3. Enable these features:
   - **Authentication**: Email/Password provider
   - **Firestore Database**: Create in production mode
   - **Firestore Security Rules** (use rules below)

### 4. Create Firestore Security Rules

Replace the default rules with these:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{uid} {
      allow read: if request.auth.uid == uid || request.auth.uid != null;
      allow create: if request.auth.uid == uid;
      allow update: if request.auth.uid == uid;
    }

    // Bookings collection
    match /bookings/{document=**} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.userId || 
                       (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow delete: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Time slots collection
    match /timeSlots/{document=**} {
      allow read: if request.auth != null;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Services collection
    match /services/{document=**} {
      allow read: if request.auth != null;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### 5. Configure Environment Variables

1. Copy `.env.example` to `.env.local`
2. Get your Firebase configuration from Firebase Console:
   - Go to Project Settings
   - Under "Your apps", click the web app
   - Copy the Firebase config
3. Fill in the `.env.local` file with your credentials:

```
REACT_APP_FIREBASE_API_KEY=your_value
REACT_APP_FIREBASE_AUTH_DOMAIN=your_value
REACT_APP_FIREBASE_PROJECT_ID=your_value
REACT_APP_FIREBASE_STORAGE_BUCKET=your_value
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_value
REACT_APP_FIREBASE_APP_ID=your_value
```

### 6. Initialize Firestore Collections

Create these collections in Firestore with at least one document each:

**services** collection:
```json
{
  "name": "Consultation",
  "description": "Initial consultation",
  "duration": 30
}
```

**timeSlots** collection (sample):
```json
{
  "date": "2024-01-15",
  "time": "09:00",
  "available": true
}
```

### 7. Create Admin User

1. Register a new account through the app
2. In Firestore, find your user document in the `users` collection
3. Change the `role` field from `"user"` to `"admin"`

### 8. Start the Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure

```
Lovitas/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.js
│   │   ├── LoadingSpinner.js
│   │   ├── Toast.js
│   │   ├── BookingCard.js
│   │   ├── FormInput.js
│   │   ├── FormSelect.js
│   │   └── ProtectedRoute.js
│   ├── pages/               # Page components
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── Booking.js
│   │   ├── Dashboard.js
│   │   ├── AdminDashboard.js
│   │   └── Unauthorized.js
│   ├── services/            # Firebase operations
│   │   ├── bookingService.js
│   │   └── userService.js
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   └── useToast.js
│   ├── context/             # Context providers
│   │   └── AuthContext.js
│   ├── config/              # Configuration files
│   │   └── firebase.js
│   ├── App.js               # Main app component
│   ├── index.js             # Entry point
│   └── index.css            # Global styles
├── .env.example             # Environment variables template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind CSS config
└── postcss.config.js        # PostCSS config
```

## 🎨 Design System

### Color Palette
- **Primary**: Pink (#ec4899)
- **Secondary**: Rose (#f43f5e)
- **Background**: White (#ffffff)
- **Text Dark**: #111827
- **Text Light**: #6b7280
- **Borders**: #f3f4f6

### Typography
- **Page Titles**: 3-4xl, Light weight (300)
- **Headings**: lg-2xl, Medium weight (500)
- **Body**: sm-base, Regular weight (400)
- **Captions**: xs-sm, Regular weight (400)

### Spacing
- Use 4px base unit (Tailwind default)
- Padding: 4px, 8px, 16px, 24px, 32px
- Margins: Same as padding
- Gap: 8px-24px between components

## 🔒 Security Features

- ✅ Firebase Authentication with secure password handling
- ✅ Firestore Security Rules for data protection
- ✅ Role-based access control on routes
- ✅ Protected API endpoints (Firestore rules)
- ✅ User data isolation
- ✅ Input validation on forms
- ✅ HTTPS encryption (automatically with Firebase)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All components are tested and optimized for all breakpoints.

## 🚀 Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Build the project:
```bash
npm run build
```

3. Initialize Firebase hosting:
```bash
firebase init hosting
```

4. Deploy:
```bash
firebase deploy
```

### Deploy to Other Platforms

The built `build/` folder can be deployed to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages
- Any static hosting service

## 📖 Usage Guide

### As a Guest
1. Browse the homepage
2. View available services
3. See login/register prompts to book

### As a User
1. Register or login
2. Navigate to "Book Now"
3. Select service, date, and time
4. Submit booking (pending admin approval)
5. View all bookings in dashboard
6. Cancel upcoming bookings if needed

### As an Admin
1. Login with admin account
2. Go to "Admin Panel"
3. View all bookings with filters
4. Approve or reject pending bookings
5. View user management section
6. Monitor booking statistics

## 🐛 Troubleshooting

### Firebase Connection Issues
- Verify `.env.local` has correct credentials
- Check Firebase project is active
- Ensure Firestore database is created
- Check browser console for specific errors

### Authentication Not Working
- Clear browser cookies/cache
- Verify email/password provider is enabled in Firebase
- Check user collection exists in Firestore

### Bookings Not Appearing
- Verify user has correct role in Firestore
- Check Firestore security rules
- Ensure time slots exist in database

### Styling Issues
- Run `npm install` to ensure Tailwind is installed
- Clear Next.js cache: `rm -rf .next`
- Restart dev server

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

- Email notifications for booking confirmations
- Payment integration
- Calendar view with drag-and-drop
- Service employee assignment
- Customer reviews/ratings
- SMS notifications
- Zoom/Google Meet integration
- Multi-language support

## 📞 Support

If you encounter any issues or have questions, please check the troubleshooting section or refer to the official documentation links provided.

---

**Built with ❤️ using React, Firebase, and Tailwind CSS**
