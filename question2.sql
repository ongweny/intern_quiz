-- MISSING FIELD A -> ambulance_id
-- MISSING FIELD B -> patient_id

SELECT license_plate
FROM ambulances
JOIN dispatch_logs
ON ambulances.ambulance_id = dispatch_logs.ambulance_id
JOIN patients
ON patients.patient_id = dispatch_logs.patient_id
WHERE patients.name = 'Alice';