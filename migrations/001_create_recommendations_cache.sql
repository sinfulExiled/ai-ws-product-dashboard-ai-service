CREATE TABLE IF NOT EXISTS recommendations_cache (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    recommendations JSONB NOT NULL,
    expiry_ts TIMESTAMP NOT NULL
);

-- Indexes
CREATE UNIQUE INDEX IF NOT EXISTS idx_recs_user ON recommendations_cache(user_id);
CREATE INDEX IF NOT EXISTS idx_recs_expiry ON recommendations_cache(expiry_ts);
