import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import DoctorFilter from '../components/DoctorSearch/DoctorFilter';
import DoctorCard from '../components/DoctorSearch/DoctorCard';
import LocationAccess from '../components/LocationAccess';
import { Search, Filter } from 'lucide-react';
import { supabase } from '../lib/supabase';

const DoctorSearchPage = () => {
  const { isAuthenticated } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    specialization: '',
    state: '',
    availability: '',
    rating: '',
    priceRange: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userState, setUserState] = useState(null);


      // Load doctors from database
  useEffect(() => {
    console.log('🚀 DoctorSearchPage useEffect triggered!');
    console.log('📍 Component mounted, environment check:', {
      url: process.env.REACT_APP_SUPABASE_URL || 'MISSING',
      key: process.env.REACT_APP_SUPABASE_ANON_KEY ? 'PRESENT' : 'MISSING'
    });
    
    let isMounted = true; // Track if component is still mounted

    const loadDoctors = async () => {
      try {
        console.log('🔄 Starting to load doctors...');
        setLoading(true);
        setError(null);

        // Check environment variables first
        console.log('🔌 Environment check:', {
          url: process.env.REACT_APP_SUPABASE_URL ? 'Set' : 'Missing',
          key: process.env.REACT_APP_SUPABASE_ANON_KEY ? 'Set' : 'Missing'
        });

        // If environment variables are missing, show helpful error
        if (!process.env.REACT_APP_SUPABASE_URL || !process.env.REACT_APP_SUPABASE_ANON_KEY) {
          console.error('❌ Missing environment variables!');
          console.error('Please create a .env file in your project root with:');
          console.error('REACT_APP_SUPABASE_URL=your_supabase_url');
          console.error('REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key');
          throw new Error('Supabase environment variables are missing. Please create a .env file with your Supabase credentials.');
        }

        console.log('📡 Making direct Supabase calls...');
        
                     // Test basic connection first
             console.log('🧪 Testing basic Supabase connection...');
             
             try {
               // Simple connection test
               const connectionTest = await supabase.from('doctors').select('count').limit(1);
               console.log('✅ Connection test result:', connectionTest);
               
               if (connectionTest.error) {
                 throw new Error(`Connection failed: ${connectionTest.error.message}`);
               }
             } catch (connError) {
               console.error('❌ Basic connection failed:', connError);
               throw new Error(`Database connection failed: ${connError.message}`);
             }

             // Now try to get actual data with very simple queries
             let doctorsResult, specializationsResult;

             try {
               console.log('📊 Testing simple doctors query...');

               // Simple doctors query with specialization
               const doctorsPromise = supabase
                 .from('doctors')
                 .select(`
                   id, 
                   name, 
                   city, 
                   state, 
                   consultation_fee, 
                   rating, 
                   available, 
                   verified,
                   specializations(name)
                 `)
                 .limit(10);

               const doctorsTimeout = new Promise((_, reject) => {
                 setTimeout(() => reject(new Error('Doctors query timed out after 5 seconds')), 5000);
               });

               doctorsResult = await Promise.race([doctorsPromise, doctorsTimeout]);
               console.log('📊 Simple doctors query result:', doctorsResult);

               if (!isMounted) return;

               console.log('🏥 Testing simple specializations query...');

               // Ultra-simple specializations query
               const specsPromise = supabase
                 .from('specializations')
                 .select('id, name')
                 .limit(20);

               const specsTimeout = new Promise((_, reject) => {
                 setTimeout(() => reject(new Error('Specializations query timed out after 5 seconds')), 5000);
               });

               specializationsResult = await Promise.race([specsPromise, specsTimeout]);
               console.log('🏥 Simple specializations query result:', specializationsResult);

               if (!isMounted) return;

          console.log('📊 API responses received:', {
            doctors: doctorsResult.data?.length || 0,
            specializations: specializationsResult.data?.length || 0,
            doctorsError: doctorsResult.error?.message,
            specsError: specializationsResult.error?.message
          });

          if (doctorsResult.error) {
            throw new Error(`Doctors fetch failed: ${doctorsResult.error.message}`);
          }
          if (specializationsResult.error) {
            throw new Error(`Specializations fetch failed: ${specializationsResult.error.message}`);
          }
        } catch (queryError) {
          console.error('❌ Query error:', queryError);
          throw queryError;
        }

                    // Transform the data to match the expected format (with real specialization)
            const transformedDoctors = doctorsResult.data?.map(doctor => ({
              id: doctor.id,
              name: doctor.name || 'Unknown Doctor',
              specialization: doctor.specializations?.name || 'General Practice',
              location: `${doctor.city || 'Unknown City'}, ${doctor.state || 'Unknown State'}`,
              rating: doctor.rating || 4.0,
              experience: `5+ years`, // Default for now
              availability: doctor.available ? 'Available for booking' : 'Not available',
              image: `https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face&q=80&fm=jpg&crop=entropy&cs=tinysrgb`,
              price: doctor.consultation_fee ? `₹${doctor.consultation_fee}` : '₹500',
              priceValue: doctor.consultation_fee || 500,
              languages: ['English', 'Hindi'],
              education: 'MBBS',
              bio: 'Experienced healthcare professional',
              clinic_name: 'Healthcare Clinic',
              clinic_address: `${doctor.city || 'City'}, ${doctor.state || 'State'}`,
              city: doctor.city,
              state: doctor.state,
              phone: '+91 9876543210',
              email: doctor.email || 'doctor@clinic.com',
              verified: doctor.verified !== false,
              total_reviews: 50,
              available: doctor.available !== false
            })) || [];

        // Check if component is still mounted before updating state
        if (!isMounted) return;

        console.log('✅ Setting state with data...');
        setDoctors(transformedDoctors);
        setFilteredDoctors(transformedDoctors);
        setSpecializations(specializationsResult.data || []);
        
        console.log('🎉 Data loading completed successfully!');
              } catch (err) {
          if (!isMounted) return;
          console.error('❌ Error loading doctors:', err);
          
          // Fallback to mock data if database fails
          console.log('🔄 Database failed, loading mock data as fallback...');
          try {
            const mockDoctors = [
              {
                id: 'mock-1',
                name: 'Dr. Rajesh Kumar',
                specialization: 'Cardiology',
                location: 'Bangalore, Karnataka',
                rating: 4.8,
                experience: '15 years',
                availability: 'Available for booking',
                image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
                price: '₹800',
                priceValue: 800,
                languages: ['English', 'Hindi', 'Kannada'],
                education: 'MBBS, MD Cardiology',
                bio: 'Experienced cardiologist with expertise in preventive cardiology.',
                clinic_name: 'Heart Care Center',
                clinic_address: 'MG Road, Bangalore',
                city: 'Bangalore',
                state: 'Karnataka',
                phone: '+91 98765 43210',
                email: 'rajesh.kumar@heartcare.com',
                verified: true,
                total_reviews: 120,
                available: true
              },
              {
                id: 'mock-2',
                name: 'Dr. Priya Sharma',
                specialization: 'Dermatology',
                location: 'Mumbai, Maharashtra',
                rating: 4.6,
                experience: '12 years',
                availability: 'Available for booking',
                image: 'https://images.unsplash.com/photo-1594824475302-e40d962ba30d?w=150&h=150&fit=crop&crop=face&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
                price: '₹600',
                priceValue: 600,
                languages: ['English', 'Hindi', 'Marathi'],
                education: 'MBBS, MD Dermatology',
                bio: 'Specialist in medical and cosmetic dermatology.',
                clinic_name: 'Skin Care Clinic',
                clinic_address: 'Bandra West, Mumbai',
                city: 'Mumbai',
                state: 'Maharashtra',
                phone: '+91 98765 43211',
                email: 'priya.sharma@skincare.com',
                verified: true,
                total_reviews: 89,
                available: true
              }
            ];
            
            const mockSpecializations = [
              { id: 'mock-1', name: 'Cardiology' },
              { id: 'mock-2', name: 'Dermatology' },
              { id: 'mock-3', name: 'Pediatrics' },
              { id: 'mock-4', name: 'Orthopedics' }
            ];
            
            setDoctors(mockDoctors);
            setFilteredDoctors(mockDoctors);
            setSpecializations(mockSpecializations);
            setError('Database connection failed. Showing sample data.');
            console.log('✅ Mock data loaded successfully as fallback');
          } catch (mockErr) {
            console.error('❌ Failed to load mock data:', mockErr);
            setError('Unable to load any doctor data. Please check your connection and try again.');
          }
        } finally {
          if (isMounted) {
            setLoading(false);
          }
        }
    };

    loadDoctors();

    // Cleanup function
    return () => {
      isMounted = false;
    };
  }, []);

  // Handle location access granted
  const handleLocationGranted = useCallback((location) => {
    // Detect state from coordinates (simplified approach)
    // In production, you'd use a reverse geocoding API
    const detectedState = detectStateFromCoordinates(location);
    if (detectedState) {
      setUserState(detectedState);
      // Auto-filter to user's state
      setFilters(prev => ({ ...prev, state: detectedState }));
    }
  }, []);

  // Simple state detection from coordinates (you can enhance this with reverse geocoding API)
  const detectStateFromCoordinates = (coords) => {
    const { latitude, longitude } = coords;
    
    // This is a simplified approach - in production, use reverse geocoding
    // For now, we'll use a basic mapping based on approximate coordinates
    if (latitude >= 12.5 && latitude <= 13.5 && longitude >= 77.0 && longitude <= 78.0) {
      return 'Karnataka'; // Bangalore area
    } else if (latitude >= 19.0 && latitude <= 20.0 && longitude >= 72.5 && longitude <= 73.5) {
      return 'Maharashtra'; // Mumbai area
    } else if (latitude >= 28.5 && latitude <= 29.0 && longitude >= 76.5 && longitude <= 77.5) {
      return 'Delhi'; // Delhi area
    } else if (latitude >= 17.0 && latitude <= 18.0 && longitude >= 78.0 && longitude <= 79.0) {
      return 'Telangana'; // Hyderabad area
    }
    
    // If no match, return Karnataka as default (since we have most data there)
    return 'Karnataka';
  };

  // Filter doctors based on search term and filters
  useEffect(() => {
    let filtered = doctors;

    // Search by name, specialization, or location
    if (searchTerm) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply filters
    if (filters.specialization) {
      filtered = filtered.filter(doctor => doctor.specialization === filters.specialization);
    }
    if (filters.state) {
      filtered = filtered.filter(doctor => doctor.state === filters.state);
    }
    if (filters.availability) {
      filtered = filtered.filter(doctor => 
        filters.availability === 'available' ? doctor.available : !doctor.available
      );
    }
    if (filters.rating) {
      filtered = filtered.filter(doctor => doctor.rating >= parseFloat(filters.rating));
    }
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(doctor => {
        if (max) {
          return doctor.priceValue >= min && doctor.priceValue <= max;
        }
        return doctor.priceValue >= min;
      });
    }

    setFilteredDoctors(filtered);
  }, [searchTerm, filters, doctors]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const specializationNames = specializations.map(s => s.name);

  // Price range options
  const priceRanges = [
    { label: 'Under ₹500', value: '0-500' },
    { label: '₹500 - ₹1000', value: '500-1000' },
    { label: '₹1000 - ₹1500', value: '1000-1500' },
    { label: 'Above ₹1500', value: '1500-' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="ml-4 text-gray-600">Loading doctors...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64">
        <div className="text-red-500 text-center">
          <h3 className="text-lg font-medium mb-2">Error Loading Doctors</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Find a Doctor</h1>
        <p className="text-gray-600">Search for healthcare professionals by specialization, location, and availability</p>
      </div>

      {/* Location Access Required */}
      {isAuthenticated && (
        <LocationAccess onLocationGranted={handleLocationGranted} silent={true} />
      )}

      {/* State Detection Notification */}
      {false && userState && null}

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search by doctor name, specialization, or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field pl-10 text-lg"
        />
      </div>

      {/* Filters and Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <DoctorFilter
            filters={filters}
            onFilterChange={handleFilterChange}
            specializations={specializationNames}
            priceRanges={priceRanges}
            doctors={doctors}
          />
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
            </h2>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>Filtered results</span>
            </div>
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No doctors found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or filters to find more results.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorSearchPage;
