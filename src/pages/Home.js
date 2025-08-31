import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Search, CreditCard, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import SupabaseTest from '../components/SupabaseTest';

const Home = () => {
  const { isAuthenticated } = useAuth();
  
  const features = [
    {
      icon: Search,
      title: 'Find the Right Doctor',
      description: 'Search by specialization, location, and availability to find the perfect healthcare provider.'
    },
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Book appointments through our intuitive calendar interface with real-time availability.'
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Process payments securely with our integrated payment system.'
    },
    {
      icon: User,
      title: 'Manage Your Health',
      description: 'Keep track of your appointments, medical history, and health records in one place.'
    }
  ];

  const stats = [
    { number: '1000+', label: 'Doctors' },
    { number: '50+', label: 'Specializations' },
    { number: '10K+', label: 'Happy Patients' },
    { number: '24/7', label: 'Support' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Your Health, Our
          <span className="text-primary-600"> Priority</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Book appointments with top healthcare professionals, manage your health records, 
          and take control of your wellness journey with our comprehensive platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {isAuthenticated ? (
            <>
              <Link
                to="/doctors"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>Find a Doctor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dashboard"
                className="btn-outline inline-flex items-center space-x-2"
              >
                <span>View Dashboard</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/register"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="btn-outline inline-flex items-center space-x-2"
              >
                <span>Sign In</span>
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose Our Platform?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white rounded-2xl p-8 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Supabase Connection Test - Only for authenticated users */}
      {isAuthenticated && (
        <section className="bg-gray-50 rounded-2xl p-8">
          <SupabaseTest />
        </section>
      )}

      {/* CTA Section */}
      <section className="text-center bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of patients who trust our platform for their healthcare needs. 
          Book your first appointment today!
        </p>
        {isAuthenticated ? (
          <Link
            to="/doctors"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg inline-flex items-center space-x-2 transition-colors duration-200"
          >
            <span>Book Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            to="/register"
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg inline-flex items-center space-x-2 transition-colors duration-200"
          >
            <span>Sign Up Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </section>
    </div>
  );
};

export default Home;
