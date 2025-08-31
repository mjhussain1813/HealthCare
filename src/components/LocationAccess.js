import React, { useState, useEffect } from 'react'
import { AlertCircle, CheckCircle, Loader } from 'lucide-react'

const LocationAccess = ({ onLocationGranted, silent = false }) => {
  const [locationStatus, setLocationStatus] = useState('requesting') // 'requesting', 'granted', 'denied', 'error'
  const [userLocation, setUserLocation] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    requestLocationAccess()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const requestLocationAccess = () => {
    if (!navigator.geolocation) {
      setLocationStatus('error')
      setError('Geolocation is not supported by this browser.')
      return
    }

    setLocationStatus('requesting')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setUserLocation({ latitude, longitude })
        setLocationStatus('granted')
        
        // Store location in localStorage
        localStorage.setItem('userLocation', JSON.stringify({ latitude, longitude }))
        
        // Call the callback to notify parent component
        if (onLocationGranted) {
          onLocationGranted({ latitude, longitude })
        }
      },
      (error) => {
        setLocationStatus('denied')
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError('Location access was denied. Please enable location access to use this app.')
            break
          case error.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.')
            break
          case error.TIMEOUT:
            setError('Location request timed out.')
            break
          default:
            setError('An unknown error occurred while getting location.')
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    )
  }

  const retryLocationAccess = () => {
    setError('')
    setLocationStatus('requesting')
    requestLocationAccess()
  }

  // If running silently, don't render any UI
  if (silent) {
    return null
  }

  if (locationStatus === 'granted') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-center">
          <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
          <div>
            <p className="text-green-800 font-medium">Location Access Granted</p>
            <p className="text-green-600 text-sm">
              Coordinates: {userLocation?.latitude?.toFixed(4)}, {userLocation?.longitude?.toFixed(4)}
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (locationStatus === 'denied') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
          <div className="flex-1">
            <p className="text-red-800 font-medium">Location Access Required</p>
            <p className="text-red-600 text-sm mb-3">{error}</p>
            <button
              onClick={retryLocationAccess}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (locationStatus === 'error') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
          <div className="flex-1">
            <p className="text-red-800 font-medium">Location Error</p>
            <p className="text-red-600 text-sm mb-3">{error}</p>
            <button
              onClick={retryLocationAccess}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <div className="flex items-center">
        <Loader className="w-5 h-5 text-blue-500 mr-2 animate-spin" />
        <div>
          <p className="text-blue-800 font-medium">Requesting Location Access</p>
          <p className="text-blue-600 text-sm">Please allow location access to find doctors near you</p>
        </div>
      </div>
    </div>
  )
}

export default LocationAccess
