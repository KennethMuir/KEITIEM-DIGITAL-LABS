CREATE TABLE IF NOT EXISTS contact_rate_limits (
    key_hash TEXT PRIMARY KEY
        CHECK (key_hash ~ '^[0-9a-f]{64}$'),

    window_started_at TIMESTAMPTZ NOT NULL,
    request_count INTEGER NOT NULL DEFAULT 1
        CHECK (request_count >= 1),

    expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS contact_rate_limits_expires_idx
    ON contact_rate_limits (expires_at);
