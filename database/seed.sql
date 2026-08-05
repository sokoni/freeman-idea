-- ============================================================================
-- PATHWAY AI – PRODUCTION SEED DATA
-- ============================================================================

-- Insert Demo University
INSERT INTO universities (id, name, domain)
VALUES ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'State University', 'state.edu')
ON CONFLICT (domain) DO NOTHING;

-- Insert Demo Student User
INSERT INTO users (id, university_id, email, full_name, role, major, academic_year)
VALUES (
    'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    'jordan.davis@state.edu',
    'Jordan Davis',
    'student',
    'Computer Science',
    'Junior'
) ON CONFLICT (email) DO NOTHING;

-- Insert Demo Financial Profile
INSERT INTO financial_profiles (user_id, monthly_income, monthly_expenses, financial_aid_total, savings_goal, current_savings, financial_success_score)
VALUES (
    'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    2450.00,
    1820.00,
    3500.00,
    1500.00,
    1140.00,
    84
) ON CONFLICT (user_id) DO NOTHING;

-- Insert Demo Scholarships
INSERT INTO scholarships (title, provider, award_amount, deadline, min_gpa, eligible_majors, match_rate, description)
VALUES 
('Women in STEM Excellence Scholarship', 'National Science Foundation', 2500.00, '2026-08-30', 3.20, ARRAY['Computer Science', 'Data Science', 'Engineering'], 98, 'Merit grant for undergraduate STEM leaders.'),
('Dean''s Academic Leadership Award', 'State University Alumni Fund', 3000.00, '2026-09-15', 3.50, ARRAY['All'], 94, 'Awarded to juniors with strong academic performance and community leadership.'),
('Student Completion Emergency Micro-grant', 'Higher Ed Completion Fund', 750.00, '2026-12-31', 2.00, ARRAY['All'], 99, 'Rapid emergency grant for unexpected housing or tuition bottlenecks.')
ON CONFLICT DO NOTHING;

-- Insert Campus Resources
INSERT INTO campus_resources (university_id, name, category, location, contact_email, description)
VALUES
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Campus Food Pantry', 'Nutrition Support', 'Student Center Room 102', 'pantry@state.edu', 'Free confidential groceries and meal vouchers for enrolled students.'),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Emergency Housing Support', 'Housing Assistance', 'Bursar & Housing Office', 'housing-aid@state.edu', 'Emergency short-term housing grants and rental assistance.'),
('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Transit & Shuttle Vouchers', 'Transportation Assistance', 'Campus Safety Office', 'transit@state.edu', 'Free monthly bus passes and emergency vehicle repair vouchers.')
ON CONFLICT DO NOTHING;
