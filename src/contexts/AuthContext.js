import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase, authHelpers } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [userProfile, setUserProfile] = useState(null)

  // Public app URL used in auth emails (confirmation / password reset)
  // Prefer env variable; fallback to the deployed URL, then current origin
  const appUrl = process.env.REACT_APP_SITE_URL || 'https://health-care-alpha-seven.vercel.app' || window.location.origin

  // Simple timeout helper to prevent hangs on reload
  const withTimeout = (promise, ms, label = 'operation') => {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms))
    ])
  }

  useEffect(() => {
    // Get initial session with a hard timeout to avoid indefinite loader on reload
    const getInitialSession = async () => {
      try {
        const result = await withTimeout(supabase.auth.getSession(), 2000, 'getSession')
        const session = result?.data?.session
        if (session?.user) {
          setUser(session.user)
          await withTimeout(fetchUserProfile(session.user.id), 2000, 'fetchUserProfile')
        }
      } catch (error) {
        console.warn('Auth init warning:', error?.message || error)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          setUser(session.user)
          await fetchUserProfile(session.user.id)
        } else {
          setUser(null)
          setUserProfile(null)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const fetchUserProfile = async (userId) => {
    try {
      // Try to fetch patient profile first (timeout each query)
      const patientQuery = supabase
        .from('patients')
        .select('*')
        .eq('auth_user_id', userId)
        .maybeSingle()

      let { data: patientData } = await withTimeout(patientQuery, 1500, 'patientProfile')
      if (patientData) {
        setUserProfile({ ...patientData, userType: 'patient' })
        return
      }

      // If not a patient, try doctor profile
      const doctorQuery = supabase
        .from('doctors')
        .select('*')
        .eq('auth_user_id', userId)
        .maybeSingle()

      let { data: doctorData } = await withTimeout(doctorQuery, 1500, 'doctorProfile')
      if (doctorData) {
        setUserProfile({ ...doctorData, userType: 'doctor' })
        return
      }

      // If no profile found, fallback to auth metadata quickly
      const { data: { user } } = await withTimeout(supabase.auth.getUser(), 1000, 'getUser')
      if (user?.user_metadata?.user_type) {
        setUserProfile({ userType: user.user_metadata.user_type })
      }
    } catch (error) {
      console.warn('Fetch profile warning:', error?.message || error)
    }
  }

  const signUp = async (email, password, userData) => {
    try {
      // Ensure confirmation emails redirect to the deployed site (not localhost)
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData,
          emailRedirectTo: `${appUrl}/login`
        }
      })
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signIn = async (email, password) => {
    try {
      const { data, error } = await authHelpers.signIn(email, password)
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const signOut = async () => {
    try {
      const { error } = await authHelpers.signOut()
      if (error) throw error
      setUser(null)
      setUserProfile(null)
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const updateProfile = async (updates) => {
    try {
      if (!userProfile) throw new Error('No user profile found')

      const table = userProfile.userType === 'doctor' ? 'doctors' : 'patients'
      const { data, error } = await supabase
        .from(table)
        .update(updates)
        .eq('auth_user_id', user.id)
        .select()
        .single()

      if (error) throw error

      setUserProfile({ ...userProfile, ...data })
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }

  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${appUrl}/reset-password`
      })
      if (error) throw error
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const value = {
    user,
    userProfile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    resetPassword,
    isAuthenticated: !!user,
    isPatient: userProfile?.userType === 'patient',
    isDoctor: userProfile?.userType === 'doctor'
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
