-- Base Supabase (PAS ENCORE reliée au site)
create table clients(id uuid primary key default gen_random_uuid(), telephone text unique not null check(telephone ~ '^\d{10}$'), cree_le timestamptz default now());
create table boutiques(id uuid primary key default gen_random_uuid(), proprietaire uuid not null references clients, nom text not null, payee_jusqu_au timestamptz, verrouillee boolean default false, certifiee boolean default false);
create table commandes(id bigint generated always as identity primary key, client uuid references clients, boutique uuid references boutiques, forfait int not null, moov text not null, whatsapp text not null, capture text not null, statut text not null default 'admin' check(statut in('revendeur','admin','ok','non')), creee_le timestamptz default now());
-- Accès fermé tant que les règles ne sont pas écrites
alter table clients enable row level security;
alter table boutiques enable row level security;
alter table commandes enable row level security;
