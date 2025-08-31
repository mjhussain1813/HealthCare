import React from 'react';
import { Filter, X } from 'lucide-react';

const DoctorFilter = ({ filters, onFilterChange, specializations, priceRanges, doctors }) => {
  // Provide default values to prevent errors
  const safePriceRanges = priceRanges || [];
  const safeSpecializations = specializations || [];
  const handleFilterChange = (key, value) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFilterChange({
      specialization: '',
      state: '',
      availability: '',
      rating: '',
      priceRange: ''
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
          <Filter className="w-5 h-5" />
          <span>Filters</span>
        </h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1"
          >
            <X className="w-4 h-4" />
            <span>Clear all</span>
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Specialization Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Specialization
          </label>
          <select
            value={filters.specialization}
            onChange={(e) => handleFilterChange('specialization', e.target.value)}
            className="input-field"
          >
            <option value="">All Specializations</option>
            {safeSpecializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        {/* State Filter */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              State
            </label>
            {filters.state && (
              <button
                onClick={() => {
                  handleFilterChange('state', '');
                }}
                className="text-xs text-primary-600 hover:text-primary-700"
              >
                Clear
              </button>
            )}
          </div>
          <select
            value={filters.state}
            onChange={(e) => {
              handleFilterChange('state', e.target.value);
            }}
            className="input-field"
          >
            <option value="">All States</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Telangana">Telangana (Hyderabad)</option>
          </select>
        </div>



        {/* Availability Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Availability
          </label>
          <select
            value={filters.availability}
            onChange={(e) => handleFilterChange('availability', e.target.value)}
            className="input-field"
          >
            <option value="">All Doctors</option>
            <option value="available">Available for Booking</option>
            <option value="unavailable">Not Available</option>
          </select>
        </div>

        {/* Rating Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Minimum Rating
          </label>
          <select
            value={filters.rating}
            onChange={(e) => handleFilterChange('rating', e.target.value)}
            className="input-field"
          >
            <option value="">Any Rating</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4.0">4.0+ Stars</option>
            <option value="3.5">3.5+ Stars</option>
            <option value="3.0">3.0+ Stars</option>
          </select>
        </div>

        {/* Price Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range (₹)
          </label>
          <div className="space-y-2">
            {safePriceRanges.map((range) => (
              <label key={range.value} className="flex items-center">
                <input
                type="radio"
                name="priceRange"
                value={range.value}
                checked={filters.priceRange === range.value}
                className="mr-2"
                onChange={() => handleFilterChange('priceRange', range.value)}
              />
              <span className="text-sm text-gray-600">{range.label}</span>
            </label>
          ))}
          </div>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Active Filters:</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => {
              if (value && value !== '') {
                let displayValue = value;
                if (key === 'priceRange') {
                  const range = safePriceRanges.find(r => r.value === value);
                  displayValue = range ? range.label : value;
                }
                return (
                  <span
                    key={key}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
                  >
                    {key}: {displayValue}
                    <button
                      onClick={() => handleFilterChange(key, '')}
                      className="ml-1 hover:bg-primary-200 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              }
              return null;
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorFilter;
