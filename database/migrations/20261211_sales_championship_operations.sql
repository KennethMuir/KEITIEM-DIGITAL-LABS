BEGIN;

-- Maintain a composite key so an associate profile cannot be
-- linked to a user account with a different associate assignment.
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'sales_championship_users_id_associate_id_key'
          AND conrelid = 'sales_championship_users'::regclass
    ) THEN
        ALTER TABLE sales_championship_users
        ADD CONSTRAINT sales_championship_users_id_associate_id_key
        UNIQUE (id, associate_id);
    END IF;
END
$$;

-- 1. Associate programme profiles.
CREATE TABLE IF NOT EXISTS sales_championship_associates (
    associate_id TEXT PRIMARY KEY
        CHECK (associate_id IN (
            'associate-1',
            'associate-2',
            'associate-3',
            'associate-4',
            'associate-5'
        )),

    user_id UUID NOT NULL UNIQUE,
    display_name TEXT NOT NULL DEFAULT '',
    active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT sales_championship_associates_user_assignment_fkey
        FOREIGN KEY (user_id, associate_id)
        REFERENCES sales_championship_users (id, associate_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT
);

-- 2. Prospective clients and sales opportunities.
CREATE TABLE IF NOT EXISTS sales_championship_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    associate_id TEXT NOT NULL
        REFERENCES sales_championship_associates (associate_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT,

    client TEXT NOT NULL CHECK (length(trim(client)) > 0),
    contact TEXT NOT NULL CHECK (length(trim(contact)) > 0),
    service TEXT NOT NULL CHECK (length(trim(service)) > 0),

    value NUMERIC(14,2) NOT NULL DEFAULT 0
        CHECK (value >= 0),

    stage TEXT NOT NULL DEFAULT 'New'
        CHECK (stage IN (
            'New',
            'Contacted',
            'Meeting',
            'Proposal',
            'Won',
            'Lost'
        )),

    created_at DATE NOT NULL DEFAULT CURRENT_DATE,

    created_by_user_id UUID
        REFERENCES sales_championship_users (id)
        ON DELETE SET NULL,

    inserted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sales_championship_leads_associate_idx
    ON sales_championship_leads (associate_id);

CREATE INDEX IF NOT EXISTS sales_championship_leads_stage_idx
    ON sales_championship_leads (stage);

CREATE INDEX IF NOT EXISTS sales_championship_leads_created_idx
    ON sales_championship_leads (created_at DESC);

-- 3. Daily associate activity reports.
CREATE TABLE IF NOT EXISTS sales_championship_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    associate_id TEXT NOT NULL
        REFERENCES sales_championship_associates (associate_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT,

    report_date DATE NOT NULL,

    leads INTEGER NOT NULL DEFAULT 0 CHECK (leads >= 0),
    meetings INTEGER NOT NULL DEFAULT 0 CHECK (meetings >= 0),
    proposals INTEGER NOT NULL DEFAULT 0 CHECK (proposals >= 0),
    follow_ups INTEGER NOT NULL DEFAULT 0 CHECK (follow_ups >= 0),

    revenue NUMERIC(14,2) NOT NULL DEFAULT 0
        CHECK (revenue >= 0),

    professionalism NUMERIC(3,1) NOT NULL DEFAULT 0
        CHECK (professionalism >= 0 AND professionalism <= 5),

    notes TEXT NOT NULL DEFAULT '',

    created_by_user_id UUID
        REFERENCES sales_championship_users (id)
        ON DELETE SET NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT sales_championship_reports_associate_date_key
        UNIQUE (associate_id, report_date)
);

CREATE INDEX IF NOT EXISTS sales_championship_reports_date_idx
    ON sales_championship_reports (report_date DESC);

-- 4. Verified payments received against registered leads.
CREATE TABLE IF NOT EXISTS sales_championship_payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    lead_id UUID NOT NULL
        REFERENCES sales_championship_leads (id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT,

    amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
    payment_date DATE NOT NULL,
    reference TEXT NOT NULL DEFAULT '',

    recorded_by_user_id UUID NOT NULL
        REFERENCES sales_championship_users (id)
        ON DELETE RESTRICT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sales_championship_payments_lead_idx
    ON sales_championship_payments (lead_id);

CREATE INDEX IF NOT EXISTS sales_championship_payments_date_idx
    ON sales_championship_payments (payment_date DESC);

-- 5. Individual manager-awarded bonuses.
CREATE TABLE IF NOT EXISTS sales_championship_bonuses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    associate_id TEXT NOT NULL
        REFERENCES sales_championship_associates (associate_id)
        ON UPDATE RESTRICT
        ON DELETE RESTRICT,

    month_start DATE NOT NULL
        CHECK (EXTRACT(DAY FROM month_start) = 1),

    amount NUMERIC(14,2) NOT NULL CHECK (amount > 0),
    reason TEXT NOT NULL CHECK (length(trim(reason)) > 0),

    awarded_by_user_id UUID NOT NULL
        REFERENCES sales_championship_users (id)
        ON DELETE RESTRICT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sales_championship_bonuses_associate_idx
    ON sales_championship_bonuses (associate_id);

-- 6. One authoritative programme configuration.
CREATE TABLE IF NOT EXISTS sales_championship_settings (
    singleton BOOLEAN PRIMARY KEY DEFAULT TRUE
        CHECK (singleton = TRUE),

    start_date DATE NOT NULL,
    duration INTEGER NOT NULL DEFAULT 90
        CHECK (duration BETWEEN 1 AND 365),

    commission_rate NUMERIC(5,2) NOT NULL DEFAULT 10
        CHECK (commission_rate BETWEEN 0 AND 100),

    weekly_revenue_target NUMERIC(14,2) NOT NULL DEFAULT 100000
        CHECK (weekly_revenue_target >= 0),

    weekly_lead_target INTEGER NOT NULL DEFAULT 10
        CHECK (weekly_lead_target >= 0),

    weekly_meeting_target INTEGER NOT NULL DEFAULT 5
        CHECK (weekly_meeting_target >= 0),

    weekly_proposal_target INTEGER NOT NULL DEFAULT 4
        CHECK (weekly_proposal_target >= 0),

    weekly_follow_up_target INTEGER NOT NULL DEFAULT 10
        CHECK (weekly_follow_up_target >= 0),

    updated_by_user_id UUID
        REFERENCES sales_championship_users (id)
        ON DELETE SET NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Audit history for sensitive operational changes.
CREATE TABLE IF NOT EXISTS sales_championship_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    actor_user_id UUID
        REFERENCES sales_championship_users (id)
        ON DELETE SET NULL,

    action TEXT NOT NULL CHECK (length(trim(action)) > 0),

    entity_type TEXT NOT NULL
        CHECK (entity_type IN (
            'associate',
            'lead',
            'report',
            'payment',
            'bonus',
            'settings'
        )),

    entity_id TEXT NOT NULL,

    old_values JSONB,
    new_values JSONB,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sales_championship_audit_entity_idx
    ON sales_championship_audit_log (entity_type, entity_id);

CREATE INDEX IF NOT EXISTS sales_championship_audit_actor_idx
    ON sales_championship_audit_log (actor_user_id);

CREATE INDEX IF NOT EXISTS sales_championship_audit_created_idx
    ON sales_championship_audit_log (created_at DESC);

COMMIT;
