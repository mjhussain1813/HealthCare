-- Healthcare Appointment Booking Platform - Database Setup
-- Execute these commands in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. PATIENTS TABLE
-- ============================================================================
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Basic Information
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    date_of_birth DATE,
    age INTEGER,
    gender TEXT CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
    
    -- Address Information
    address TEXT,
    city TEXT,
    state TEXT,
    postal_code TEXT,
    country TEXT DEFAULT 'US',
    
    -- Medical Information
    blood_type TEXT,
    allergies TEXT[],
    emergency_contact_name TEXT,
    emergency_contact_phone TEXT,
    emergency_contact_relationship TEXT,
    
    -- Platform Information
    avatar_url TEXT,
    auth_user_id UUID, -- References Supabase auth.users.id
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better performance
CREATE INDEX idx_patients_email ON patients(email);
CREATE INDEX idx_patients_auth_user_id ON patients(auth_user_id);

-- ============================================================================
-- 2. SPECIALIZATIONS TABLE (Supporting table)
-- ============================================================================
CREATE TABLE specializations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert common medical specializations
INSERT INTO specializations (name, description) VALUES
('Cardiology', 'Heart and cardiovascular system'),
('Dermatology', 'Skin, hair, and nail conditions'),
('Pediatrics', 'Medical care of infants, children, and adolescents'),
('Orthopedics', 'Musculoskeletal system disorders'),
('Neurology', 'Nervous system disorders'),
('Oncology', 'Cancer treatment and care'),
('Gynecology', 'Female reproductive system'),
('Psychiatry', 'Mental health and disorders'),
('Ophthalmology', 'Eye and vision care'),
('Radiology', 'Medical imaging and diagnosis'),
('General Practice', 'Primary healthcare and family medicine'),
('Emergency Medicine', 'Emergency and urgent care');

-- ============================================================================
-- 3. DOCTORS TABLE
-- ============================================================================
CREATE TABLE doctors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Basic Information
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    
    -- Professional Information
    specialization_id UUID REFERENCES specializations(id),
    license_number TEXT UNIQUE,
    experience_years INTEGER,
    education TEXT,
    languages TEXT[] DEFAULT ARRAY['English'],
    
    -- Practice Information
    clinic_name TEXT,
    clinic_address TEXT,
    city TEXT,
    state TEXT,
    postal_code TEXT,
    
    -- Platform Information
    bio TEXT,
    avatar_url TEXT,
    consultation_fee NUMERIC(10,2),
    available BOOLEAN DEFAULT true,
    verified BOOLEAN DEFAULT false,
    rating NUMERIC(3,2) DEFAULT 0.0,
    total_reviews INTEGER DEFAULT 0,
    
    -- Auth Information
    auth_user_id UUID, -- References Supabase auth.users.id
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_doctors_email ON doctors(email);
CREATE INDEX idx_doctors_specialization ON doctors(specialization_id);
CREATE INDEX idx_doctors_available ON doctors(available);
CREATE INDEX idx_doctors_auth_user_id ON doctors(auth_user_id);

-- ============================================================================
-- 4. AVAILABILITY_SLOTS TABLE
-- ============================================================================
CREATE TABLE availability_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    
    -- Time Information
    day_of_week INTEGER CHECK (day_of_week BETWEEN 0 AND 6), -- 0 = Sunday, 6 = Saturday
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    
    -- Slot Information
    slot_duration INTEGER DEFAULT 30, -- Duration in minutes
    is_available BOOLEAN DEFAULT true,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_availability_doctor ON availability_slots(doctor_id);
CREATE INDEX idx_availability_day ON availability_slots(day_of_week);

-- ============================================================================
-- 5. APPOINTMENTS TABLE
-- ============================================================================
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relationship Information
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    
    -- Appointment Information
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    
    duration INTEGER DEFAULT 30, -- Duration in minutes
    
    -- Status and Type
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed', 'no_show')),
    appointment_type TEXT DEFAULT 'consultation' CHECK (appointment_type IN ('consultation', 'follow_up', 'check_up', 'emergency')),
    
    -- Details
    reason TEXT,
    notes TEXT,
    doctor_notes TEXT,
    
    -- Cancellation Information
    cancelled_by UUID, -- Can reference either patients.id or doctors.id
    cancellation_reason TEXT,
    cancelled_at TIMESTAMP WITH TIME ZONE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_date_time ON appointments(appointment_date, appointment_time);

-- ============================================================================
-- 6. PAYMENTS TABLE
-- ============================================================================
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relationship Information
    appointment_id UUID REFERENCES appointments(id) ON DELETE CASCADE,
    patient_id UUID REFERENCES patients(id),
    
    -- Payment Information
    amount NUMERIC(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD',
    
    -- Status and Method
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled')),
    payment_method TEXT CHECK (payment_method IN ('card', 'bank_transfer', 'cash', 'insurance')),
    
    -- Payment Gateway Information
    stripe_payment_intent_id TEXT,
    stripe_charge_id TEXT,
    transaction_id TEXT,
    
    -- Timestamps
    paid_at TIMESTAMP WITH TIME ZONE,
    refunded_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_payments_appointment ON payments(appointment_id);
CREATE INDEX idx_payments_patient ON payments(patient_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_stripe_intent ON payments(stripe_payment_intent_id);

-- ============================================================================
-- 7. REVIEWS TABLE (Additional feature)
-- ============================================================================
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relationship Information
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    appointment_id UUID REFERENCES appointments(id) ON DELETE CASCADE,
    
    -- Review Information
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Ensure one review per appointment
    UNIQUE(appointment_id)
);

-- Add indexes
CREATE INDEX idx_reviews_doctor ON reviews(doctor_id);
CREATE INDEX idx_reviews_patient ON reviews(patient_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);

-- ============================================================================
-- 8. TRIGGERS FOR AUTOMATIC UPDATES
-- ============================================================================

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers to all tables
CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_doctors_updated_at BEFORE UPDATE ON doctors
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- 9. DOCTOR RATING UPDATE FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION update_doctor_rating()
RETURNS TRIGGER AS $$
BEGIN
    -- Update doctor's average rating and total reviews
    UPDATE doctors 
    SET 
        rating = (
            SELECT COALESCE(AVG(rating), 0) 
            FROM reviews 
            WHERE doctor_id = COALESCE(NEW.doctor_id, OLD.doctor_id)
        ),
        total_reviews = (
            SELECT COUNT(*) 
            FROM reviews 
            WHERE doctor_id = COALESCE(NEW.doctor_id, OLD.doctor_id)
        )
    WHERE id = COALESCE(NEW.doctor_id, OLD.doctor_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

-- Trigger to update doctor rating when review is added/updated/deleted
CREATE TRIGGER update_doctor_rating_trigger
    AFTER INSERT OR UPDATE OR DELETE ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_doctor_rating();

-- ============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability_slots ENABLE ROW LEVEL SECURITY;

-- Patients can only see/edit their own data
CREATE POLICY "Patients can view their own profile" ON patients
    FOR ALL USING (auth.uid() = auth_user_id);

-- Doctors can only see/edit their own data
CREATE POLICY "Doctors can view their own profile" ON doctors
    FOR ALL USING (auth.uid() = auth_user_id);

-- Anyone can view available doctors (for public search)
CREATE POLICY "Anyone can view available doctors" ON doctors
    FOR SELECT USING (available = true AND verified = true);

-- Appointment access policies
CREATE POLICY "Patients can view their appointments" ON appointments
    FOR SELECT USING (
        patient_id IN (SELECT id FROM patients WHERE auth_user_id = auth.uid())
    );

CREATE POLICY "Doctors can view their appointments" ON appointments
    FOR SELECT USING (
        doctor_id IN (SELECT id FROM doctors WHERE auth_user_id = auth.uid())
    );

-- Payment access policies
CREATE POLICY "Patients can view their payments" ON payments
    FOR SELECT USING (
        patient_id IN (SELECT id FROM patients WHERE auth_user_id = auth.uid())
    );

-- Review access policies
CREATE POLICY "Anyone can view reviews" ON reviews FOR SELECT USING (true);

CREATE POLICY "Patients can create reviews for their appointments" ON reviews
    FOR INSERT WITH CHECK (
        patient_id IN (SELECT id FROM patients WHERE auth_user_id = auth.uid())
        AND appointment_id IN (
            SELECT id FROM appointments 
            WHERE patient_id IN (SELECT id FROM patients WHERE auth_user_id = auth.uid())
            AND status = 'completed'
        )
    );

-- Availability slots - doctors can manage their own
CREATE POLICY "Doctors can manage their availability" ON availability_slots
    FOR ALL USING (
        doctor_id IN (SELECT id FROM doctors WHERE auth_user_id = auth.uid())
    );

-- Anyone can view doctor availability (for booking)
CREATE POLICY "Anyone can view doctor availability" ON availability_slots
    FOR SELECT USING (is_available = true);

-- ============================================================================
-- 11. SAMPLE DATA FOR TESTING
-- ============================================================================

-- Insert sample specializations (already done above)

-- Insert sample doctors
INSERT INTO doctors (
    name, email, phone, specialization_id, experience_years, education, 
    clinic_name, clinic_address, city, state, bio, consultation_fee, verified
) 
SELECT 
    'Dr. Sarah Johnson', 'sarah.johnson@healthcenter.com', '+1-555-0101',
    id, 15, 'Harvard Medical School',
    'Heart Care Medical Center', '123 Medical Plaza', 'New York', 'NY',
    'Experienced cardiologist specializing in preventive cardiology and heart disease management.',
    150.00, true
FROM specializations WHERE name = 'Cardiology';

INSERT INTO doctors (
    name, email, phone, specialization_id, experience_years, education,
    clinic_name, clinic_address, city, state, bio, consultation_fee, verified
)
SELECT 
    'Dr. Michael Chen', 'michael.chen@skincare.com', '+1-555-0102',
    id, 12, 'Stanford Medical School',
    'Advanced Dermatology Clinic', '456 Wellness Ave', 'San Francisco', 'CA',
    'Board-certified dermatologist with expertise in medical and cosmetic dermatology.',
    120.00, true
FROM specializations WHERE name = 'Dermatology';

-- Add more sample doctors for other specializations
INSERT INTO doctors (
    name, email, phone, specialization_id, experience_years, education,
    clinic_name, clinic_address, city, state, bio, consultation_fee, verified
)
SELECT 
    'Dr. Emily Rodriguez', 'emily.rodriguez@pediatrics.com', '+1-555-0103',
    id, 8, 'UCLA Medical School',
    'Children''s Health Center', '789 Family Dr', 'Los Angeles', 'CA',
    'Pediatrician dedicated to providing comprehensive healthcare for children of all ages.',
    100.00, true
FROM specializations WHERE name = 'Pediatrics';

-- ============================================================================
-- 12. USEFUL VIEWS FOR COMMON QUERIES
-- ============================================================================

-- View for doctor search with specialization names
CREATE VIEW doctor_search AS
SELECT 
    d.id,
    d.name,
    d.email,
    d.phone,
    s.name as specialization,
    d.experience_years,
    d.education,
    d.clinic_name,
    d.clinic_address,
    d.city,
    d.state,
    d.bio,
    d.consultation_fee,
    d.available,
    d.verified,
    d.rating,
    d.total_reviews,
    d.languages
FROM doctors d
JOIN specializations s ON d.specialization_id = s.id
WHERE d.available = true AND d.verified = true;

-- View for appointment details
CREATE VIEW appointment_details AS
SELECT 
    a.id,
    a.appointment_date,
    a.appointment_time,
    (a.appointment_date + a.appointment_time) as appointment_datetime,
    a.status,
    a.appointment_type,
    a.reason,
    a.notes,
    p.name as patient_name,
    p.email as patient_email,
    p.phone as patient_phone,
    d.name as doctor_name,
    d.email as doctor_email,
    d.clinic_name,
    s.name as specialization,
    d.consultation_fee
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
JOIN specializations s ON d.specialization_id = s.id;

-- ============================================================================
-- DATABASE SETUP COMPLETE
-- ============================================================================

-- Run this final query to verify all tables were created successfully
SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_schema = 'public' 
    AND table_name IN ('patients', 'doctors', 'appointments', 'payments', 'reviews', 'specializations', 'availability_slots')
ORDER BY table_name;
