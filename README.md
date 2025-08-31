# Healthcare Appointment Booking Platform

A modern, responsive healthcare appointment booking platform built with React and Tailwind CSS. This application allows patients to search for doctors, book appointments, manage their health records, and process payments.

## 🎯 Features

### For Patients
- **Doctor Search**: Find healthcare professionals by specialization, location, and availability
- **Appointment Booking**: Book appointments through an intuitive calendar interface
- **Appointment Management**: View, reschedule, and cancel appointments
- **Payment Processing**: Secure payment handling with Stripe integration
- **Health Dashboard**: Track appointments, health metrics, and medical records
- **Profile Management**: Manage personal information and preferences

### For Doctors/Admins
- **Availability Management**: Set and manage available time slots
- **Patient Records**: View and manage patient information
- **Appointment Confirmation**: Confirm or reject patient bookings
- **Schedule Management**: Organize and optimize appointment schedules

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd healthcare-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
REACT_APP_SUPABASE_URL=your-supabase-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
REACT_APP_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

4. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🏗️ Project Structure

```
src/
 ├─ components/
 │   ├─ DoctorSearch/
 │   │   ├─ DoctorCard.tsx      # Individual doctor display card
 │   │   └─ DoctorFilter.tsx    # Search and filter controls
 │   ├─ Appointment/
 │   │   ├─ Calendar.tsx        # Appointment calendar interface
 │   │   └─ BookingForm.tsx     # Appointment booking form
 │   ├─ Payments/
 │   │   └─ StripeCheckout.tsx  # Payment processing component
 │   ├─ Profile/
 │   │   ├─ PatientProfile.tsx  # Patient profile management
 │   │   └─ DoctorProfile.tsx   # Doctor profile management
 │   ├─ Auth/
 │   │   ├─ Login.tsx          # User authentication
 │   │   └─ Signup.tsx         # User registration
 │   └─ Navigation.js          # Main navigation component
 ├─ pages/
 │   ├─ Home.tsx               # Landing page
 │   ├─ Dashboard.tsx          # Patient dashboard
 │   ├─ DoctorSearchPage.tsx   # Doctor search and listing
 │   ├─ AppointmentsPage.tsx   # Appointment management
 │   └─ PaymentsPage.tsx       # Payment history and methods
 ├─ lib/
 │   └─ supabase.js           # Supabase client configuration
 └─ App.js                    # Main application component
```

## 🛠️ Technologies Used

- **Frontend**: React 19, React Router DOM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **Payments**: Stripe
- **Date Handling**: date-fns
- **Build Tool**: Create React App

## 🎨 Design System

The application uses a comprehensive design system built with Tailwind CSS:

- **Colors**: Primary (blue), Secondary (green), and semantic colors
- **Components**: Cards, buttons, forms, and navigation elements
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 🔧 Configuration

### Tailwind CSS
The project includes custom Tailwind CSS configuration with:
- Custom color palette
- Component classes for common UI elements
- Responsive design utilities

### Supabase Setup
1. Create a Supabase project
2. Set up database tables for users, doctors, appointments, etc.
3. Configure authentication and row-level security
4. Add environment variables

### Stripe Integration
1. Create a Stripe account
2. Get publishable and secret keys
3. Configure webhook endpoints
4. Test with Stripe test cards

## 📱 Responsive Design

The application is fully responsive and works on:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop computers (1024px+)
- Large screens (1280px+)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables

### Deploy to Vercel
1. Import your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `build`
4. Add environment variables

## 🔒 Security Features

- **Authentication**: Secure user authentication with Supabase
- **Authorization**: Role-based access control
- **Data Validation**: Input validation and sanitization
- **HTTPS**: Secure communication protocols
- **Environment Variables**: Secure configuration management

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📊 Performance

- **Code Splitting**: Route-based code splitting
- **Lazy Loading**: Component lazy loading for better performance
- **Optimized Images**: Responsive images with proper sizing
- **Bundle Analysis**: Webpack bundle analyzer integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Video Consultations**: Integrate video calling capabilities
- **AI Symptom Checker**: Implement AI-powered symptom assessment
- **Mobile App**: Develop native mobile applications
- **Analytics Dashboard**: Advanced reporting and analytics
- **Integration APIs**: Connect with other healthcare systems
- **Multi-language Support**: Internationalization features

## 📈 Roadmap

- [x] Basic project structure
- [x] Navigation and routing
- [x] Home page and landing
- [x] Doctor search functionality
- [x] Appointment management
- [x] Payment processing
- [x] User dashboard
- [ ] Authentication system
- [ ] Calendar integration
- [ ] Stripe payment processing
- [ ] Real-time notifications
- [ ] Admin panel
- [ ] Mobile app development

---

Built with ❤️ for better healthcare accessibility
