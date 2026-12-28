CREATE TABLE admins (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      text NOT NULL UNIQUE,
  senha_hash text NOT NULL
);
CREATE TABLE sessoes (
  token_hash text PRIMARY KEY,
  admin_id   integer NOT NULL REFERENCES admins ON DELETE CASCADE,
  expira_em  timestamptz NOT NULL
);
