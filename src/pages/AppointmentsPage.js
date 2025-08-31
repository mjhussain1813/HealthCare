import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, Plus, Eye, Edit, Trash2, CheckCircle, XCircle, Clock as ClockIcon } from 'lucide-react';
import { appointmentService } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const AppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const { userProfile, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Transform database appointments to match component expectations
  const transformAppointments = React.useCallback((appointmentsData) => {
    // Auto-complete any past confirmed/pending appointments
    const now = new Date();
    const normalized = appointmentsData.map(a => {
      const dt = new Date(`${a.appointment_date}T${a.appointment_time}`);
      if (['confirmed','pending'].includes(a.status) && dt < now) {
        return { ...a, status: 'completed' };
      }
      return a;
    });

    // Sort by soonest date-time first
    normalized.sort((a, b) => {
      const ad = new Date(`${a.appointment_date}T${a.appointment_time}`).getTime();
      const bd = new Date(`${b.appointment_date}T${b.appointment_time}`).getTime();
      return ad - bd;
    });

    return normalized.map(appointment => ({
      id: appointment.id,
      doctor: appointment.doctors?.name || 'Unknown Doctor',
      specialization: appointment.doctors?.specializations?.name || 'General Practice',
      date: appointment.appointment_date,
      time: formatTime(appointment.appointment_time),
      status: appointment.status,
      location: appointment.doctors?.clinic_name || 'Clinic Location',
      type: appointment.appointment_type?.replace('_', ' ') || 'Consultation',
      notes: appointment.reason || appointment.notes || '',
      price: appointment.payments?.[0]?.amount ? `$${appointment.payments[0].amount}` : 'TBD'
    }));
  }, []);

  // Load appointments from database, also on reload when auth resolves
  useEffect(() => {
    const loadAppointments = async () => {
      try {
        if (authLoading) return; // wait for auth
        if (!userProfile?.id) {
          setAppointments([]);
          setLoading(false);
          return;
        }

        setLoading(true);
        setError(null);

        const { data: appointmentsData, error: appointmentsError } = await appointmentService.getByPatient(userProfile.id);
        if (appointmentsError) {
          setAppointments([]);
        } else {
          setAppointments(transformAppointments(appointmentsData || []));
        }
      } catch (err) {
        console.error('Error loading appointments:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadAppointments();
  }, [authLoading, userProfile?.id, transformAppointments]);

  // Helper function to format time
  const formatTime = (timeString) => {
    if (!timeString) return 'TBD';
    const time = new Date(`2000-01-01T${timeString}`);
    return time.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <ClockIcon className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return <ClockIcon className="w-4 h-4" />;
    }
  };

  const filterAppointments = (key) => {
    if (key === 'all') return appointments;
    if (key === 'upcoming') {
      return appointments.filter(a => ['confirmed', 'pending'].includes(a.status));
    }
    return appointments.filter(a => a.status === key);
  };

  const handleCancelAppointment = async (appointmentId) => {
    try {
      const reason = prompt('Please provide a reason for cancellation (optional):');
      
      // Update in database
      const { error } = await appointmentService.cancel(appointmentId, reason || 'Cancelled by patient');
      
      if (error) {
        alert('Error cancelling appointment: ' + error.message);
        return;
      }

      // Update local state
      setAppointments(prev => 
        prev.map(app => 
          app.id === appointmentId 
            ? { ...app, status: 'cancelled' }
            : app
        )
      );
      
      alert('Appointment cancelled successfully');
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      alert('Error cancelling appointment. Please try again.');
    }
  };

  const handleRescheduleAppointment = (appointmentId) => {
    // In real app, this would open a rescheduling modal
    alert('Rescheduling feature will be available soon. Please contact the clinic directly.');
    console.log('Reschedule appointment:', appointmentId);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="ml-4 text-gray-600">Loading appointments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-64">
        <div className="text-red-500 text-center">
          <h3 className="text-lg font-medium mb-2">Error Loading Appointments</h3>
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
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600">Manage your healthcare appointments</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Link to="/doctors" className="btn-primary inline-flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Book New Appointment</span>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{appointments.length}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Confirmed</p>
              <p className="text-2xl font-bold text-gray-900">
                {appointments.filter(a => a.status === 'confirmed').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <ClockIcon className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {appointments.filter(a => a.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-gray-900">
                {appointments.filter(a => a.status === 'completed').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'upcoming', label: 'Upcoming', count: appointments.filter(a => ['confirmed', 'pending'].includes(a.status)).length },
            { key: 'completed', label: 'Completed', count: appointments.filter(a => a.status === 'completed').length },
            { key: 'cancelled', label: 'Cancelled', count: appointments.filter(a => a.status === 'cancelled').length },
            { key: 'all', label: 'All', count: appointments.length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                activeTab === tab.key
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                activeTab === tab.key
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filterAppointments(activeTab).length > 0 ? (
          filterAppointments(activeTab).map((appointment) => (
            <div key={appointment.id} className="card">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {appointment.doctor}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(appointment.status)}`}>
                        {getStatusIcon(appointment.status)}
                        <span>{appointment.status}</span>
                      </span>
                    </div>
                    <p className="text-primary-600 font-medium mb-2">
                      {appointment.specialization} • {appointment.type}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{appointment.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{appointment.time}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{appointment.location}</span>
                      </span>
                    </div>
                    {appointment.notes && (
                      <p className="text-sm text-gray-600 mt-2">
                        <strong>Notes:</strong> {appointment.notes}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col items-end space-y-3">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600">
                      {appointment.price}
                    </p>
                    <p className="text-sm text-gray-600">per visit</p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Eye className="w-4 h-4" />
                    </button>
                    {appointment.status === 'confirmed' && (
                      <button 
                        onClick={() => handleRescheduleAppointment(appointment.id)}
                        className="p-2 text-gray-400 hover:text-blue-600"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                    {['confirmed', 'pending'].includes(appointment.status) && (
                      <button 
                        onClick={() => handleCancelAppointment(appointment.id)}
                        className="p-2 text-gray-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-600">
              {activeTab === 'upcoming' 
                ? 'You don\'t have any upcoming appointments. Book one now!'
                : `No ${activeTab} appointments found.`
              }
            </p>
            {activeTab === 'upcoming' && (
              <div className="mt-4">
                <Link to="/doctors" className="btn-primary">
                  Book Appointment
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;
