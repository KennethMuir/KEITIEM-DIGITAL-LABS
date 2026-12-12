BEGIN;

-- Preserve existing legacy associate IDs while allowing IDs
-- generated from registered user UUIDs.
ALTER TABLE sales_championship_associates
DROP CONSTRAINT IF EXISTS sales_championship_associates_associate_id_check;

ALTER TABLE sales_championship_users
DROP CONSTRAINT IF EXISTS valid_associate_id;

ALTER TABLE sales_championship_associates
ADD CONSTRAINT sales_championship_associates_associate_id_format_check
CHECK (
  associate_id IN (
    'associate-1',
    'associate-2',
    'associate-3',
    'associate-4',
    'associate-5'
  )
  OR associate_id ~* '^associate-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
);

ALTER TABLE sales_championship_users
ADD CONSTRAINT sales_championship_users_associate_id_format_check
CHECK (
  associate_id IS NULL
  OR associate_id IN (
    'associate-1',
    'associate-2',
    'associate-3',
    'associate-4',
    'associate-5'
  )
  OR associate_id ~* '^associate-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
);

-- Keep valid_manager_associate, primary keys, unique constraints
-- and all existing foreign keys unchanged.

COMMIT;