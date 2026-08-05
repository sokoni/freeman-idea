-- ============================================================================
-- PATHWAY AI – POSTGRESQL PRODUCTION DDL SCHEMA
-- Target Database: PostgreSQL 15+
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. UNIVERSITIES TABLE
CREATE TABLE IF NOT EXISTS universities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS TABLE (Students & Institutional Staff)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    university_id UUID REFERENCES universities(id) ON DELETE SET NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'university_admin', 'advisor')),
    major VARCHAR(150),
    academic_year VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. FINANCIAL PROFILES TABLE
CREATE TABLE IF NOT EXISTS financial_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    monthly_income NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    monthly_expenses NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    financial_aid_total NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    savings_goal NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    current_savings NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    financial_success_score INT CHECK (financial_success_score BETWEEN 0 AND 100),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. BUDGET CATEGORIES & TRANSACTIONS
CREATE TABLE IF NOT EXISTS budget_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(100) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    is_expense BOOLEAN DEFAULT TRUE,
    due_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. SCHOLARSHIPS TABLE
CREATE TABLE IF NOT EXISTS scholarships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    provider VARCHAR(255) NOT NULL,
    award_amount NUMERIC(10, 2) NOT NULL,
    deadline DATE NOT NULL,
    min_gpa NUMERIC(3, 2),
    eligible_majors TEXT[],
    match_rate INT DEFAULT 90,
    description TEXT NOT NULL
);

-- 6. CAMPUS RESOURCES TABLE
CREATE TABLE IF NOT EXISTS campus_resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    university_id UUID REFERENCES universities(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    location VARCHAR(255),
    contact_email VARCHAR(255),
    description TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- 7. AI COACH CHAT LOGS
CREATE TABLE IF NOT EXISTS ai_chat_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    confidence_score NUMERIC(3, 2) DEFAULT 0.95,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- INDEXES FOR HIGH-PERFORMANCE QUERIES
CREATE INDEX IF NOT EXISTS idx_users_university ON users(university_id);
CREATE INDEX IF NOT EXISTS idx_financial_profiles_user ON financial_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_budget_items_user ON budget_items(user_id);
CREATE INDEX IF NOT EXISTS idx_scholarships_deadline ON scholarships(deadline);
