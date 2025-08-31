import React, { useState, useEffect } from 'react'
import { supabase, doctorService } from '../lib/supabase'

const SupabaseTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('Testing...')
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    testConnection()
  }, [])

  const testConnection = async () => {
    try {
      setLoading(true)
      
      // Test basic connection
      const { data, error } = await supabase
        .from('doctors')
        .select('count')
        .limit(1)
      
      if (error) {
        setConnectionStatus(`❌ Connection Failed: ${error.message}`)
        return
      }
      
      setConnectionStatus('✅ Supabase Connected Successfully!')
      
      // Test doctor service
      const { data: doctorData, error: doctorError } = await doctorService.getAll()
      
      if (doctorError) {
        console.error('Doctor service error:', doctorError)
      } else {
        setDoctors(doctorData || [])
      }
      
    } catch (err) {
      setConnectionStatus(`❌ Error: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return null
}

export default SupabaseTest
