import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'your-supabase-url'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database tables
export const TABLES = {
  PATIENTS: 'patients',
  DOCTORS: 'doctors',
  APPOINTMENTS: 'appointments',
  PAYMENTS: 'payments',
  REVIEWS: 'reviews',
  SPECIALIZATIONS: 'specializations',
  AVAILABILITY_SLOTS: 'availability_slots'
}

// Authentication helpers
export const authHelpers = {
  signUp: async (email, password, userData) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    })
    return { data, error }
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    return { data, error }
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser()
    return user
  }
}

// Database service functions
export const doctorService = {
  // Get all doctors - simplified query first
  getAll: async () => {
    const { data, error } = await supabase
      .from(TABLES.DOCTORS)
      .select('*')
      .eq('available', true)
      .eq('verified', true)
      .order('name')
      .limit(20)  // Limit to avoid large data sets
    
    return { data, error }
  },

  // Search doctors with filters
  search: async (filters = {}) => {
    let query = supabase
      .from(TABLES.DOCTORS)
      .select(`
        *,
        specializations(name)
      `)
      .eq('available', true)
      .eq('verified', true)

    // Apply filters
    if (filters.specialization) {
      query = query.eq('specializations.name', filters.specialization)
    }
    if (filters.city) {
      query = query.eq('city', filters.city)
    }
    if (filters.rating) {
      query = query.gte('rating', parseFloat(filters.rating))
    }

    const { data, error } = await query.order('rating', { ascending: false })
    return { data, error }
  },

  // Get doctor by ID
  getById: async (id) => {
    const { data, error } = await supabase
      .from(TABLES.DOCTORS)
      .select(`
        *,
        specializations(name),
        reviews(rating, comment, patients(name))
      `)
      .eq('id', id)
      .maybeSingle()
    
    return { data, error }
  }
}

export const appointmentService = {
  // Get appointments for a patient
  getByPatient: async (patientId) => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .select(`
        *,
        doctors(name, specializations(name), clinic_name),
        payments(amount, status)
      `)
      .eq('patient_id', patientId)
      .order('appointment_date', { ascending: false })
    
    return { data, error }
  },

  // Get appointments for a doctor
  getByDoctor: async (doctorId) => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .select(`
        *,
        patients(name, email, phone),
        payments(amount, status)
      `)
      .eq('doctor_id', doctorId)
      .order('appointment_date', { ascending: true })
    
    return { data, error }
  },

  // Create new appointment
  create: async (appointmentData) => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .insert([appointmentData])
      .select()
    
    return { data, error }
  },

  // Update appointment
  update: async (id, updates) => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .update(updates)
      .eq('id', id)
      .select()
    
    return { data, error }
  },

  // Cancel appointment
  cancel: async (id, cancellationReason = '') => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .update({
        status: 'cancelled',
        cancellation_reason: cancellationReason,
        cancelled_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
    
    return { data, error }
  }
}

// Availability and booking helpers
export const availabilityService = {
  // Get raw availability rows for a doctor
  getAvailabilityRows: async (doctorId) => {
    const { data, error } = await supabase
      .from(TABLES.AVAILABILITY_SLOTS)
      .select('*')
      .eq('doctor_id', doctorId)
      .eq('is_available', true)
    return { data, error }
  },

  // Get existing appointments for a doctor on a date (YYYY-MM-DD)
  getDoctorAppointmentsByDate: async (doctorId, dateStr) => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .select('id, appointment_time, status')
      .eq('doctor_id', doctorId)
      .eq('appointment_date', dateStr)
      .in('status', ['confirmed', 'pending'])
    return { data, error }
  },

  // Create appointment booking
  book: async ({ patientId, doctorId, date, time, appointmentType = 'consultation', reason = '' }) => {
    const { data, error } = await supabase
      .from(TABLES.APPOINTMENTS)
      .insert([
        {
          patient_id: patientId,
          doctor_id: doctorId,
          appointment_date: date,
          appointment_time: time,
          status: 'confirmed',
          appointment_type: appointmentType,
          reason
        }
      ])
      .select()
    return { data, error }
  }
}

export const paymentService = {
  // Get payments for a patient
  getByPatient: async (patientId) => {
    const { data, error } = await supabase
      .from(TABLES.PAYMENTS)
      .select(`
        *,
        appointments(
          appointment_date,
          appointment_time,
          doctors(name, specializations(name))
        )
      `)
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false })
    
    return { data, error }
  },

  // Create payment record
  create: async (paymentData) => {
    const { data, error } = await supabase
      .from(TABLES.PAYMENTS)
      .insert([paymentData])
      .select()
    
    return { data, error }
  },

  // Update payment status
  updateStatus: async (id, status, transactionData = {}) => {
    const { data, error } = await supabase
      .from(TABLES.PAYMENTS)
      .update({
        status,
        ...transactionData,
        paid_at: status === 'completed' ? new Date().toISOString() : null
      })
      .eq('id', id)
      .select()
    
    return { data, error }
  }
}

export const specializationService = {
  // Get all specializations
  getAll: async () => {
    const { data, error } = await supabase
      .from(TABLES.SPECIALIZATIONS)
      .select('*')
      .order('name')
    
    return { data, error }
  }
}

export const patientService = {
  // Get patient by auth user ID
  getByAuthId: async (authUserId) => {
    const { data, error } = await supabase
      .from(TABLES.PATIENTS)
      .select('*')
      .eq('auth_user_id', authUserId)
      .maybeSingle()
    
    return { data, error }
  },

  // Create patient profile
  create: async (patientData) => {
    const { data, error } = await supabase
      .from(TABLES.PATIENTS)
      .insert([patientData])
      .select()
    
    return { data, error }
  },

  // Update patient profile
  update: async (id, updates) => {
    const { data, error } = await supabase
      .from(TABLES.PATIENTS)
      .update(updates)
      .eq('id', id)
      .select()
    
    return { data, error }
  }
}

export default supabase
