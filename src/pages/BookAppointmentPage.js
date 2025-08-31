import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Clock, CheckCircle } from 'lucide-react'
import { supabase, doctorService, availabilityService } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const BookAppointmentPage = () => {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const { userProfile } = useAuth()
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [availableSlots, setAvailableSlots] = useState([])
  const [selectedTime, setSelectedTime] = useState('')

  // Load doctor info and availability
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const { data: doc, error: docErr } = await doctorService.getById(doctorId)
        if (docErr) throw docErr
        setDoctor(doc)
        await refreshSlots(selectedDate)
      } catch (e) {
        setError(e.message || 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doctorId])

  const refreshSlots = async (dateStr) => {
    setAvailableSlots([])
    const { data: rows, error: avErr } = await availabilityService.getAvailabilityRows(doctorId)
    if (avErr) return
    const target = new Date(dateStr)
    const dow = target.getDay()
    const todays = (rows || []).filter(r => r.day_of_week === dow && r.is_available)
    if (todays.length === 0) return

    const { data: existing } = await availabilityService.getDoctorAppointmentsByDate(doctorId, dateStr)
    const taken = new Set((existing || []).map(a => a.appointment_time))

    const slots = []
    todays.forEach(r => {
      const start = r.start_time // '09:00'
      const end = r.end_time
      const dur = r.slot_duration || 30
      const startMins = toMinutes(start)
      const endMins = toMinutes(end)
      for (let m = startMins; m + dur <= endMins; m += dur) {
        const t = minutesToTime(m)
        if (!taken.has(t)) slots.push(t)
      }
    })
    setAvailableSlots(slots)
  }

  const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number)
    return h * 60 + m
  }
  const minutesToTime = (mins) => {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  }

  const handleDateChange = async (e) => {
    const d = e.target.value
    setSelectedDate(d)
    await refreshSlots(d)
    setSelectedTime('')
  }

  const handleBook = async () => {
    try {
      if (!selectedTime) throw new Error('Select a time slot')
      setLoading(true)
      const patientId = await ensurePatientId()
      const { error: bErr } = await availabilityService.book({
        patientId,
        doctorId,
        date: selectedDate,
        time: selectedTime,
        appointmentType: 'consultation',
        reason: ''
      })
      if (bErr) throw bErr
      navigate('/appointments', { state: { success: 'Appointment booked successfully' } })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  // Ensure we have a patient id; if profile missing create a minimal patient row
  const ensurePatientId = async () => {
    if (userProfile?.userType === 'patient' && userProfile?.id) return userProfile.id
    // Get current auth user
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('Please login to book')
    // Try to find existing patient by auth_user_id
    const { data: existing } = await supabase
      .from('patients')
      .select('id')
      .eq('auth_user_id', user.id)
      .maybeSingle()
    if (existing?.id) return existing.id
    // Create minimal patient profile
    const nameFromEmail = user.email?.split('@')[0] || 'User'
    const { data: created, error } = await supabase
      .from('patients')
      .insert([{ name: nameFromEmail, email: user.email, auth_user_id: user.id }])
      .select('id')
      .maybeSingle()
    if (error) throw error
    return created.id
  }

  if (loading && !doctor) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="ml-4 text-gray-600">Loading doctor...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center text-red-600">{error}</div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Book Appointment</h1>
        <p className="text-gray-600">Doctor: {doctor?.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 card">
          <h3 className="font-semibold mb-2 flex items-center"><Calendar className="w-4 h-4 mr-2"/>Choose Date</h3>
          <input type="date" value={selectedDate} onChange={handleDateChange} className="input-field"/>
          <p className="text-xs text-gray-500 mt-2">{daysOfWeek[new Date(selectedDate).getDay()]}</p>
        </div>
        <div className="md:col-span-2 card">
          <h3 className="font-semibold mb-2 flex items-center"><Clock className="w-4 h-4 mr-2"/>Available Slots</h3>
          {availableSlots.length === 0 ? (
            <p className="text-gray-600">No slots available on this day.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {availableSlots.map(slot => (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className={`px-3 py-2 rounded border ${selectedTime === slot ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  {slot}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleBook} disabled={!selectedTime || loading} className="btn-primary inline-flex items-center">
          <CheckCircle className="w-4 h-4 mr-2"/>Confirm Booking
        </button>
      </div>
    </div>
  )
}

export default BookAppointmentPage


