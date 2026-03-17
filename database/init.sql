-- PostgreSQL initialization script for SNYKERS
-- Runs on first container start only

-- Enable pg_trgm for fuzzy search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- Enable pgcrypto for phone encryption (if needed)
CREATE EXTENSION IF NOT EXISTS pgcrypto;
