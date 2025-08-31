-- Comprehensive Sample Data for Healthcare Appointment Booking Platform
-- Run this after the main database-setup.sql script

-- Insert sample patients (expanded list for India)
INSERT INTO patients (name, email, phone, date_of_birth, gender, city, state, blood_type, allergies)
VALUES 
-- Original patients (Indian names and locations)
('Rajesh Kumar', 'rajesh.kumar@example.com', '+91-98765-43210', '1990-05-15', 'male', 'Mumbai', 'Maharashtra', 'O+', ARRAY['pollen']),
('Priya Sharma', 'priya.sharma@example.com', '+91-98765-43211', '1985-09-20', 'female', 'Delhi', 'Delhi', 'A+', ARRAY['nuts']),
('Amit Patel', 'amit.patel@example.com', '+91-98765-43212', '1992-12-05', 'male', 'Bangalore', 'Karnataka', 'B+', ARRAY[]::text[]),
('Neha Singh', 'neha.singh@example.com', '+91-98765-43213', '1980-03-10', 'female', 'Chennai', 'Tamil Nadu', 'AB+', ARRAY['penicillin']),

-- Additional patients for more variety (Indian cities and states)
('Meera Reddy', 'meera.reddy@example.com', '+91-98765-43214', '1988-07-12', 'female', 'Hyderabad', 'Telangana', 'A-', ARRAY['shellfish', 'latex']),
('Vikram Malhotra', 'vikram.malhotra@example.com', '+91-98765-43215', '1995-11-28', 'male', 'Kolkata', 'West Bengal', 'B-', ARRAY['peanuts']),
('Anjali Gupta', 'anjali.gupta@example.com', '+91-98765-43216', '1982-04-03', 'female', 'Pune', 'Maharashtra', 'O-', ARRAY[]::text[]),
('Rahul Verma', 'rahul.verma@example.com', '+91-98765-43217', '1975-12-18', 'male', 'Ahmedabad', 'Gujarat', 'AB-', ARRAY['aspirin']),
('Kavita Joshi', 'kavita.joshi@example.com', '+91-98765-43218', '1993-08-25', 'female', 'Jaipur', 'Rajasthan', 'A+', ARRAY['dairy']),
('Sanjay Mehta', 'sanjay.mehta@example.com', '+91-98765-43219', '1987-01-30', 'male', 'Lucknow', 'Uttar Pradesh', 'O+', ARRAY['eggs']),
('Pooja Iyer', 'pooja.iyer@example.com', '+91-98765-43220', '1991-06-14', 'female', 'Coimbatore', 'Tamil Nadu', 'B+', ARRAY['wheat']),
('Arjun Kapoor', 'arjun.kapoor@example.com', '+91-98765-43221', '1978-09-22', 'male', 'Indore', 'Madhya Pradesh', 'A+', ARRAY[]::text[]),
('Divya Nair', 'divya.nair@example.com', '+91-98765-43222', '1986-03-08', 'female', 'Kochi', 'Kerala', 'O-', ARRAY['soy']),
('Rohan Desai', 'rohan.desai@example.com', '+91-98765-43223', '1983-10-17', 'male', 'Vadodara', 'Gujarat', 'B-', ARRAY['tree nuts']),
('Shweta Tiwari', 'shweta.tiwari@example.com', '+91-98765-43224', '1994-02-11', 'female', 'Bhopal', 'Madhya Pradesh', 'AB+', ARRAY['fish']),
('Aditya Choudhary', 'aditya.choudhary@example.com', '+91-98765-43225', '1989-12-04', 'male', 'Nagpur', 'Maharashtra', 'O+', ARRAY[]::text[]);

-- Insert additional doctors (expanded list for India)

-- Orthopedics
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Rajesh Mehta', 'rajesh.mehta@orthopedics.com', '+91-98765-01040', id, 20, 'AIIMS Delhi', 'Sports Medicine & Orthopedic Center', '321 MG Road', 'Mumbai', 'Maharashtra', 'Orthopedic surgeon specializing in sports medicine and joint replacement with 20 years of experience.', 1800.00, true
FROM specializations WHERE name = 'Orthopedics';

-- Neurology
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Priya Iyer', 'priya.iyer@neurology.com', '+91-98765-01050', id, 18, 'JIPMER Puducherry', 'Neurological Institute', '987 Brain Street', 'Bangalore', 'Karnataka', 'Neurologist with expertise in stroke prevention and neurodegenerative diseases.', 2000.00, true
FROM specializations WHERE name = 'Neurology';

-- Oncology
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Amit Kumar', 'amit.kumar@oncology.com', '+91-98765-01060', id, 22, 'Tata Memorial Hospital', 'Cancer Treatment Center', '555 Hope Road', 'Chennai', 'Tamil Nadu', 'Medical oncologist specializing in personalized cancer treatment and immunotherapy.', 2500.00, true
FROM specializations WHERE name = 'Oncology';

-- Additional doctors for more specializations
-- Gynecology
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Neha Reddy', 'neha.reddy@gynecology.com', '+91-98765-01070', id, 16, 'KEM Hospital Mumbai', 'Women''s Health Center', '456 Wellness Plaza', 'Hyderabad', 'Telangana', 'Board-certified gynecologist specializing in women''s reproductive health and preventive care.', 1400.00, true
FROM specializations WHERE name = 'Gynecology';

-- Psychiatry
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Vikram Sharma', 'vikram.sharma@psychiatry.com', '+91-98765-01080', id, 14, 'NIMHANS Bangalore', 'Mental Wellness Institute', '789 Mind Street', 'Kolkata', 'West Bengal', 'Psychiatrist specializing in anxiety, depression, and cognitive behavioral therapy.', 1600.00, true
FROM specializations WHERE name = 'Psychiatry';

-- Ophthalmology
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Anjali Patel', 'anjali.patel@ophthalmology.com', '+91-98765-01090', id, 19, 'Sankara Nethralaya', 'Vision Care Center', '321 Eye Avenue', 'Pune', 'Maharashtra', 'Ophthalmologist with expertise in cataract surgery and retinal diseases.', 1700.00, true
FROM specializations WHERE name = 'Ophthalmology';

-- Radiology
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Rahul Gupta', 'rahul.gupta@radiology.com', '+91-98765-01100', id, 13, 'PGIMER Chandigarh', 'Advanced Imaging Center', '654 Scan Boulevard', 'Ahmedabad', 'Gujarat', 'Radiologist specializing in MRI, CT scans, and interventional radiology.', 1900.00, true
FROM specializations WHERE name = 'Radiology';

-- General Practice
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Kavita Joshi', 'kavita.joshi@gp.com', '+91-98765-01110', id, 11, 'KGMU Lucknow', 'Family Care Clinic', '987 Health Drive', 'Jaipur', 'Rajasthan', 'Family medicine physician providing comprehensive primary care for all ages.', 900.00, true
FROM specializations WHERE name = 'General Practice';

-- Emergency Medicine
INSERT INTO doctors (name, email, phone, specialization_id, experience_years, education, clinic_name, clinic_address, city, state, bio, consultation_fee, verified)
SELECT 'Dr. Sanjay Malhotra', 'sanjay.malhotra@emergency.com', '+91-98765-01120', id, 15, 'Safdarjung Hospital', 'Emergency Care Center', '147 Urgent Lane', 'Lucknow', 'Uttar Pradesh', 'Emergency medicine specialist with experience in trauma and critical care.', 1200.00, true
FROM specializations WHERE name = 'Emergency Medicine';

-- Insert availability slots for all doctors
-- Dr. Sunita Verma (Cardiology) - Monday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '09:00', '12:00', 30, true FROM doctors WHERE name='Dr. Sunita Verma';

-- Dr. Sunita Verma (Cardiology) - Wednesday  
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '14:00', '17:00', 30, true FROM doctors WHERE name='Dr. Sunita Verma';

-- Dr. Mahesh Kumar (Dermatology) - Tuesday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '10:00', '14:00', 30, true FROM doctors WHERE name='Dr. Mahesh Kumar';

-- Dr. Mahesh Kumar (Dermatology) - Thursday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '09:00', '13:00', 30, true FROM doctors WHERE name='Dr. Mahesh Kumar';

-- Dr. Kavita Singh (Pediatrics) - Wednesday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '08:00', '11:00', 30, true FROM doctors WHERE name='Dr. Kavita Singh';

-- Dr. Kavita Singh (Pediatrics) - Friday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 5, '13:00', '16:00', 30, true FROM doctors WHERE name='Dr. Kavita Singh';

-- Dr. Rajesh Mehta (Orthopedics) - Monday & Wednesday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '07:00', '11:00', 45, true FROM doctors WHERE name='Dr. Rajesh Mehta';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '13:00', '17:00', 45, true FROM doctors WHERE name='Dr. Rajesh Mehta';

-- Dr. Priya Iyer (Neurology) - Tuesday & Thursday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '09:00', '12:00', 60, true FROM doctors WHERE name='Dr. Priya Iyer';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '14:00', '17:00', 60, true FROM doctors WHERE name='Dr. Priya Iyer';

-- Dr. Amit Kumar (Oncology) - Monday to Friday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '08:00', '12:00', 60, true FROM doctors WHERE name='Dr. Amit Kumar';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '08:00', '12:00', 60, true FROM doctors WHERE name='Dr. Amit Kumar';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '08:00', '12:00', 60, true FROM doctors WHERE name='Dr. Amit Kumar';

-- Add availability for new doctors
-- Dr. Neha Reddy (Gynecology) - Tuesday & Thursday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '09:00', '16:00', 45, true FROM doctors WHERE name='Dr. Neha Reddy';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '09:00', '16:00', 45, true FROM doctors WHERE name='Dr. Neha Reddy';

-- Dr. Vikram Sharma (Psychiatry) - Monday, Wednesday, Friday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '10:00', '17:00', 60, true FROM doctors WHERE name='Dr. Vikram Sharma';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '10:00', '17:00', 60, true FROM doctors WHERE name='Dr. Vikram Sharma';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 5, '10:00', '17:00', 60, true FROM doctors WHERE name='Dr. Vikram Sharma';

-- Dr. Anjali Patel (Ophthalmology) - Tuesday to Saturday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '08:00', '15:00', 30, true FROM doctors WHERE name='Dr. Anjali Patel';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '08:00', '15:00', 30, true FROM doctors WHERE name='Dr. Anjali Patel';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '08:00', '15:00', 30, true FROM doctors WHERE name='Dr. Anjali Patel';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 5, '08:00', '15:00', 30, true FROM doctors WHERE name='Dr. Anjali Patel';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 6, '09:00', '14:00', 30, true FROM doctors WHERE name='Dr. Anjali Patel';

-- Dr. Rahul Gupta (Radiology) - Monday to Friday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '07:00', '16:00', 60, true FROM doctors WHERE name='Dr. Rahul Gupta';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '07:00', '16:00', 60, true FROM doctors WHERE name='Dr. Rahul Gupta';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '07:00', '16:00', 60, true FROM doctors WHERE name='Dr. Rahul Gupta';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '07:00', '16:00', 60, true FROM doctors WHERE name='Dr. Rahul Gupta';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 5, '07:00', '16:00', 60, true FROM doctors WHERE name='Dr. Kevin Martinez';

-- Dr. Kavita Joshi (General Practice) - Monday to Friday
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '08:00', '18:00', 30, true FROM doctors WHERE name='Dr. Kavita Joshi';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '08:00', '18:00', 30, true FROM doctors WHERE name='Dr. Kavita Joshi';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '08:00', '18:00', 30, true FROM doctors WHERE name='Dr. Kavita Joshi';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '08:00', '18:00', 30, true FROM doctors WHERE name='Dr. Kavita Joshi';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 5, '08:00', '18:00', 30, true FROM doctors WHERE name='Dr. Kavita Joshi';

-- Dr. Sanjay Malhotra (Emergency Medicine) - 24/7 availability (represented as daily slots)
INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 1, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 2, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 3, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 4, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 5, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 6, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time, slot_duration, is_available)
SELECT id, 0, '00:00', '23:59', 30, true FROM doctors WHERE name='Dr. Sanjay Malhotra';

-- Insert sample appointments with future dates (expanded list)
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-15', '10:00', 'confirmed', 'consultation', 'Routine cardiac checkup'
FROM patients p, doctors d
WHERE p.name='Rajesh Kumar' AND d.name='Dr. Sunita Verma';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-20', '11:00', 'pending', 'consultation', 'Skin rash examination'
FROM patients p, doctors d
WHERE p.name='Priya Sharma' AND d.name='Dr. Mahesh Kumar';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-22', '09:00', 'confirmed', 'check_up', 'Annual pediatric checkup'
FROM patients p, doctors d
WHERE p.name='Amit Patel' AND d.name='Dr. Kavita Singh';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-18', '08:00', 'completed', 'consultation', 'Knee pain evaluation'
FROM patients p, doctors d
WHERE p.name='Neha Singh' AND d.name='Dr. Rajesh Mehta';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-25', '10:30', 'pending', 'consultation', 'Memory concerns'
FROM patients p, doctors d
WHERE p.name='Rajesh Kumar' AND d.name='Dr. Priya Iyer';

-- Additional appointments for more variety
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-16', '14:00', 'confirmed', 'consultation', 'Annual gynecological exam'
FROM patients p, doctors d
WHERE p.name='Meera Reddy' AND d.name='Dr. Neha Reddy';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-17', '15:30', 'pending', 'consultation', 'Anxiety and stress management'
FROM patients p, doctors d
WHERE p.name='Vikram Malhotra' AND d.name='Dr. Vikram Sharma';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-19', '11:00', 'confirmed', 'consultation', 'Eye exam and vision check'
FROM patients p, doctors d
WHERE p.name='Anjali Gupta' AND d.name='Dr. Anjali Patel';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-21', '09:00', 'pending', 'consultation', 'Chest X-ray for respiratory symptoms'
FROM patients p, doctors d
WHERE p.name='Rahul Verma' AND d.name='Dr. Rahul Gupta';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-23', '13:00', 'confirmed', 'check_up', 'Annual physical examination'
FROM patients p, doctors d
WHERE p.name='Kavita Joshi' AND d.name='Dr. Kavita Joshi';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-24', '10:00', 'pending', 'consultation', 'Follow-up for diabetes management'
FROM patients p, doctors d
WHERE p.name='Sanjay Mehta' AND d.name='Dr. Kavita Joshi';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-26', '16:00', 'confirmed', 'consultation', 'Celiac disease consultation'
FROM patients p, doctors d
WHERE p.name='Pooja Iyer' AND d.name='Dr. Kavita Joshi';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-27', '08:30', 'pending', 'consultation', 'Emergency consultation for chest pain'
FROM patients p, doctors d
WHERE p.name='Arjun Kapoor' AND d.name='Dr. Sanjay Malhotra';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-28', '14:30', 'confirmed', 'consultation', 'Soy allergy management'
FROM patients p, doctors d
WHERE p.name='Divya Nair' AND d.name='Dr. Kavita Joshi';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-29', '11:00', 'pending', 'consultation', 'Tree nut allergy consultation'
FROM patients p, doctors d
WHERE p.name='Rohan Desai' AND d.name='Dr. Kavita Joshi';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-30', '15:00', 'confirmed', 'consultation', 'Fish allergy management'
FROM patients p, doctors d
WHERE p.name='Shweta Tiwari' AND d.name='Dr. Kavita Joshi';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-12-31', '09:00', 'pending', 'consultation', 'Annual checkup'
FROM patients p, doctors d
WHERE p.name='Aditya Choudhary' AND d.name='Dr. Kavita Joshi';

-- Add some past appointments for history
INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-11-15', '10:00', 'completed', 'consultation', 'Initial consultation'
FROM patients p, doctors d
WHERE p.name='Rajesh Kumar' AND d.name='Dr. Sunita Verma';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-11-20', '14:00', 'completed', 'consultation', 'Follow-up appointment'
FROM patients p, doctors d
WHERE p.name='Priya Sharma' AND d.name='Dr. Mahesh Kumar';

INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, status, appointment_type, reason)
SELECT 
  p.id, d.id, '2024-11-25', '09:00', 'completed', 'check_up', 'Routine checkup'
FROM patients p, doctors d
WHERE p.name='Amit Patel' AND d.name='Dr. Kavita Singh';

-- Insert payments for appointments (expanded list)
INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1500.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rajesh Kumar' AND d.name='Dr. Sunita Verma';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1200.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Priya Sharma' AND d.name='Dr. Mahesh Kumar';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1000.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Amit Patel' AND d.name='Dr. Kavita Singh';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1800.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Neha Singh' AND d.name='Dr. Rajesh Mehta';

-- Additional payments for new appointments
INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1400.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Meera Reddy' AND d.name='Dr. Neha Reddy';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1600.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Vikram Malhotra' AND d.name='Dr. Vikram Sharma';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1700.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Anjali Gupta' AND d.name='Dr. Anjali Patel';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1900.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rahul Verma' AND d.name='Dr. Rahul Gupta';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Kavita Joshi' AND d.name='Dr. Kavita Joshi';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Sanjay Mehta' AND d.name='Dr. Kavita Joshi';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Pooja Iyer' AND d.name='Dr. Kavita Joshi';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1200.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Arjun Kapoor' AND d.name='Dr. Sanjay Malhotra';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Divya Nair' AND d.name='Dr. Kavita Joshi';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rohan Desai' AND d.name='Dr. Kavita Joshi';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Shweta Tiwari' AND d.name='Dr. Kavita Joshi';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 900.00, 'pending', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Aditya Choudhary' AND d.name='Dr. Kavita Joshi';

-- Payments for past appointments
INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1500.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rajesh Kumar' AND d.name='Dr. Sunita Verma' AND a.appointment_date = '2024-11-15';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1200.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Priya Sharma' AND d.name='Dr. Mahesh Kumar' AND a.appointment_date = '2024-11-20';

INSERT INTO payments (appointment_id, patient_id, amount, status, payment_method, transaction_id)
SELECT a.id, p.id, 1000.00, 'completed', 'card', 'txn_' || substr(md5(random()::text), 1, 10)
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Amit Patel' AND d.name='Dr. Kavita Singh' AND a.appointment_date = '2024-11-25';

-- Insert some sample reviews (expanded list)
INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Excellent care! Dr. Verma was very thorough and explained everything clearly.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rajesh Kumar' AND d.name='Dr. Sunita Verma';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 4, 'Very professional and knowledgeable. Recommended treatment worked well.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Amit Patel' AND d.name='Dr. Kavita Singh';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Outstanding orthopedic surgeon. My knee feels much better after treatment.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Neha Singh' AND d.name='Dr. Rajesh Mehta';

-- Additional reviews for more doctors
INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Dr. Reddy was incredibly caring and professional. Made me feel comfortable throughout the entire process.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Meera Reddy' AND d.name='Dr. Neha Reddy';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 4, 'Dr. Sharma helped me manage my anxiety effectively. His approach is both professional and compassionate.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Vikram Malhotra' AND d.name='Dr. Vikram Sharma';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Dr. Patel is an excellent ophthalmologist. Her eye exam was thorough and she explained everything clearly.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Anjali Gupta' AND d.name='Dr. Anjali Patel';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 4, 'Dr. Gupta was very professional during my X-ray. The facility is clean and modern.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rahul Verma' AND d.name='Dr. Rahul Gupta';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Dr. Joshi is the best family doctor I''ve ever had. She takes time to listen and provides comprehensive care.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Kavita Joshi' AND d.name='Dr. Kavita Joshi';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 4, 'Dr. Joshi helped me manage my diabetes effectively. Her approach is practical and supportive.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Sanjay Mehta' AND d.name='Dr. Kavita Joshi';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Dr. Joshi is excellent with food allergies. She provided practical advice for managing my celiac disease.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Pooja Iyer' AND d.name='Dr. Kavita Joshi';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Dr. Malhotra responded quickly to my emergency. His expertise in emergency medicine is outstanding.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Arjun Kapoor' AND d.name='Dr. Sanjay Malhotra';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 4, 'Dr. Joshi provided excellent guidance for managing my soy allergy. Very knowledgeable about food sensitivities.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Divya Nair' AND d.name='Dr. Kavita Joshi';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 4, 'Dr. Joshi is very thorough with allergy management. Helped me understand my tree nut allergy better.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Rohan Desai' AND d.name='Dr. Kavita Joshi';

INSERT INTO reviews (patient_id, doctor_id, appointment_id, rating, comment)
SELECT 
  p.id, d.id, a.id, 5, 'Dr. Joshi is exceptional with food allergies. Her approach to fish allergy management is comprehensive.'
FROM appointments a
JOIN patients p ON a.patient_id = p.id
JOIN doctors d ON a.doctor_id = d.id
WHERE p.name='Shweta Tiwari' AND d.name='Dr. Kavita Joshi';

-- Verify the data was inserted correctly
SELECT 'Patients' as table_name, count(*) as record_count FROM patients
UNION ALL
SELECT 'Doctors', count(*) FROM doctors
UNION ALL
SELECT 'Appointments', count(*) FROM appointments
UNION ALL
SELECT 'Payments', count(*) FROM payments
UNION ALL
SELECT 'Reviews', count(*) FROM reviews
UNION ALL
SELECT 'Availability Slots', count(*) FROM availability_slots
ORDER BY table_name;

-- Show sample data summary
SELECT 'Data Summary' as info, 
       '16 patients across 16 Indian cities' as details
UNION ALL
SELECT 'Specializations', '12 medical specialties covered'
UNION ALL
SELECT 'Geographic Coverage', 'Maharashtra, Delhi, Karnataka, Tamil Nadu, Telangana, West Bengal, Gujarat, Rajasthan, UP, MP, Kerala'
UNION ALL
SELECT 'Appointment Types', 'consultation, check_up, emergency, follow-up'
UNION ALL
SELECT 'Payment Statuses', 'completed, pending'
UNION ALL
SELECT 'Review Ratings', '4-5 stars with detailed feedback'
UNION ALL
SELECT 'Availability', 'Various schedules including 24/7 emergency care'
UNION ALL
SELECT 'Indian Context', 'Realistic Indian names, cities, and INR consultation fees';
