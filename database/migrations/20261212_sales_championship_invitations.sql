BEGIN;

-- 1. Manager-issued, email-bound registration invitations.
CREATE TABLE sales_championship_invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    email TEXT NOT NULL
        CHECK (
            email = LOWER(BTRIM(email))
            AND LENGTH(email) BETWEEN 3 AND 254
        ),

    token_hash TEXT NOT NULL UNIQUE
        CHECK (token_hash ~ '^[0-9a-f]{64}$'),

    invited_by_user_id UUID NOT NULL
        REFERENCES sales_championship_users(id)
        ON DELETE RESTRICT,

    expires_at TIMESTAMPTZ NOT NULL,
    used_at TIMESTAMPTZ,
    revoked_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT sales_championship_invitations_terminal_state_check
        CHECK (used_at IS NULL OR revoked_at IS NULL),

    CONSTRAINT sales_championship_invitations_expiry_check
        CHECK (expires_at > created_at)
);

-- 2. Efficient invitation lookup and management.
CREATE INDEX sales_championship_invitations_email_idx
    ON sales_championship_invitations (email);

CREATE INDEX sales_championship_invitations_created_idx
    ON sales_championship_invitations (created_at DESC);

CREATE INDEX sales_championship_invitations_pending_idx
    ON sales_championship_invitations (expires_at)
    WHERE used_at IS NULL
      AND revoked_at IS NULL;

-- 3. Extend audit support without removing existing entity types.
ALTER TABLE sales_championship_audit_log
    DROP CONSTRAINT sales_championship_audit_log_entity_type_check;

ALTER TABLE sales_championship_audit_log
    ADD CONSTRAINT sales_championship_audit_log_entity_type_check
    CHECK (
        entity_type IN (
            'associate',
            'lead',
            'report',
            'payment',
            'bonus',
            'settings',
            'invitation'
        )
    );

COMMIT;