CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
    id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name           VARCHAR(120) NOT NULL,
    email          VARCHAR(160) NOT NULL UNIQUE,
    password_hash  VARCHAR(255) NOT NULL,
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
    id     VARCHAR(40) PRIMARY KEY,
    label  VARCHAR(80) NOT NULL,
    icon   VARCHAR(60) NOT NULL
);

CREATE TABLE services (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id     UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category_id  VARCHAR(40)   NOT NULL REFERENCES categories(id),
    title        VARCHAR(160)  NOT NULL,
    description  TEXT          NOT NULL,
    price        NUMERIC(10,2) NOT NULL,
    location     VARCHAR(160),
    status       VARCHAR(20)   NOT NULL DEFAULT 'aberto',
    created_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TABLE messages (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id  UUID        NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    sender_id   UUID        NOT NULL REFERENCES users(id)    ON DELETE CASCADE,
    body        TEXT        NOT NULL,
    sent_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO categories (id, label, icon) VALUES
    ('limpeza',  'Limpeza',    'sparkles'),
    ('reparos',  'Reparos',    'hammer'),
    ('mudanca',  'Mudança',    'cube'),
    ('jardim',   'Jardim',     'leaf'),
    ('pintura',  'Pintura',    'color-fill'),
    ('eletrica', 'Elétrica',   'flash'),
    ('tech',     'Tecnologia', 'laptop'),
    ('pet',      'Pets',       'paw'),
    ('aulas',    'Aulas',      'school');
