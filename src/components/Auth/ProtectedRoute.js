import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import LoadingSpinner from './LoadingSpinner'

const ProtectedRoute = ({ 
  children, 
  requireAuth = true, 
  allowedUserTypes = [], // ['patient', 'doctor'] or empty for all
  redirectTo = '/login' 
}) => {
  const { userProfile, loading, isAuthenticated } = useAuth()
  const location = useLocation()

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="xl" text="Checking authentication..." />
      </div>
    )
  }

  // If authentication is not required, render children
  if (!requireAuth) {
    return children
  }

  // If user is not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />
  }

  // If user types are specified, check if current user type is allowed
  if (allowedUserTypes.length > 0 && userProfile?.userType) {
    if (!allowedUserTypes.includes(userProfile.userType)) {
      // Redirect based on user type
      const redirectPath = userProfile.userType === 'patient' ? '/dashboard' : '/doctor-dashboard'
      return <Navigate to={redirectPath} replace />
    }
  }

  // If all checks pass, render children
  return children
}

export default ProtectedRoute
