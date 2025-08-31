# Healthcare App Database Setup Guide

## 🚀 Quick Setup Instructions

### 1. Configure Environment Variables

Create a `.env` file in your project root with your Supabase credentials:

```env
REACT_APP_SUPABASE_URL=your-supabase-project-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
REACT_APP_STRIPE_PUBLISHABLE_KEY=your-stripe-publishable-key
```

### 2. Get Supabase Credentials

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to **Settings** → **API**
3. Copy your **Project URL** and **anon/public key**
4. Add them to your `.env` file

### 3. Database Setup

1. In your Supabase project, go to **SQL Editor**
2. Copy the entire content from `database-setup.sql`
3. Paste and run the script
4. Verify all 7 tables were created successfully

### 4. Add Sample Data (Recommended)

1. In the **SQL Editor**, copy the content from `sample-data.sql`
2. Paste and run the script
3. This will add:
   - 4 sample patients
   - 6 doctors across different specializations
   - Sample appointments and availability slots
   - Payment records and reviews

### 5. Test the Connection

1. Start your app: `npm start`
2. Navigate to **Find Doctors** page
3. You should see the doctors from your database!

## 🔧 What's Connected

✅ **Doctor Search** - Real doctors from your Supabase database  
✅ **Appointments** - Real appointment management with database updates  
✅ **Payments** - Real payment tracking from database  
✅ **Error Handling** - Proper error states and loading indicators  

## 📊 Database Structure

Your app now uses these tables:
- `patients` - Patient profiles and information
- `doctors` - Healthcare provider profiles  
- `appointments` - Appointment bookings and scheduling
- `payments` - Payment transactions and history
- `reviews` - Patient reviews and ratings
- `specializations` - Medical specializations (pre-populated)
- `availability_slots` - Doctor availability management

## 🔑 Authentication (Coming Next)

Currently using demo patient IDs. Once authentication is implemented:
- Patient data will be linked to authenticated users
- Doctors will have their own portals
- Role-based access control will be enforced

## 🎯 Next Features to Implement

1. **Authentication System** - Login/signup with Supabase Auth
2. **Calendar Integration** - Real appointment booking calendar
3. **Stripe Payments** - Live payment processing
4. **Real-time Updates** - Live appointment notifications
5. **Admin Panel** - Doctor management interface

## 🐛 Troubleshooting

### "Error Loading Doctors"
- Check your Supabase URL and API key in `.env`
- Ensure the database script ran successfully
- Check browser console for detailed errors

### "No doctors found"
- Verify the database setup script created sample doctors
- Check that doctors are marked as `available = true` and `verified = true`

### Permission Errors
- Ensure Row Level Security policies are set up correctly
- Check that your anon key has proper permissions

## 📝 Sample Data

The database includes sample doctors:
- Dr. Sarah Johnson (Cardiology)  
- Dr. Michael Chen (Dermatology)
- Dr. Emily Rodriguez (Pediatrics)

And 12 medical specializations ready for use!
