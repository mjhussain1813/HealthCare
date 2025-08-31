import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, GraduationCap, Languages, Calendar } from 'lucide-react';

const DoctorCard = ({ doctor }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      {/* Doctor Header */}
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {doctor.name}
          </h3>
          <p className="text-primary-600 font-medium mb-2">
            {doctor.specialization}
          </p>
          <div className="flex items-center space-x-2 mb-2">
            <div className="flex items-center space-x-1">
              {renderStars(doctor.rating)}
            </div>
            <span className="text-sm text-gray-600">
              {doctor.rating} ({doctor.rating >= 4.5 ? 'Excellent' : doctor.rating >= 4.0 ? 'Very Good' : 'Good'})
            </span>
          </div>
        </div>
      </div>

      {/* Doctor Details */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <GraduationCap className="w-4 h-4" />
          <span>{doctor.education}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{doctor.experience} experience</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{doctor.location}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>{doctor.availability}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Languages className="w-4 h-4" />
          <span>{doctor.languages.join(', ')}</span>
        </div>
      </div>

      {/* Price and Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div>
          <span className="text-2xl font-bold text-primary-600">
            {doctor.price}
          </span>
          <span className="text-sm text-gray-600 ml-1">per visit</span>
        </div>
        <div className="flex space-x-2">
          <Link
            to={`/doctors/${doctor.id}`}
            className="btn-outline text-sm px-3 py-2"
          >
            View Profile
          </Link>
          <Link
            to={`/book-appointment/${doctor.id}`}
            className="btn-primary text-sm px-3 py-2"
          >
            Book Appointment
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-2">
          <button className="text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 py-2 px-3 rounded-md transition-colors duration-200">
            Send Message
          </button>
          <button className="text-sm text-gray-600 hover:text-gray-700 hover:bg-gray-50 py-2 px-3 rounded-md transition-colors duration-200">
            Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
