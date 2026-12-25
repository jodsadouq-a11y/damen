begin;
create table public.campaigns(
 slug text primary key, title text not null, sector text not null, city text not null,
 summary text not null, goal bigint not null check(goal>0),
 percent numeric not null check(percent between 0 and 100),
 equity numeric not null check(equity>0 and equity<=100),
 minimum bigint not null check(minimum between 1 and goal),
 country text not null default 'السعودية', currency text not null default 'SAR',
 constraint regional_currency check ((country='السعودية' and currency='SAR') or (country='فلسطين' and currency in ('USD','JOD','ILS')) or (country='الأردن' and currency='JOD')),
 photo int not null check(photo between 1 and 11), published boolean not null default false
);
alter table public.campaigns enable row level security;
revoke all on public.campaigns from public,anon,authenticated;
grant select on public.campaigns to anon,authenticated;
create policy visible on public.campaigns for select using (published);
create table public.drafts(
 id uuid primary key default gen_random_uuid(), owner_id uuid not null default auth.uid() references auth.users(id),
 payload jsonb not null, created_at timestamptz default now()
);
alter table public.drafts enable row level security;
revoke all on public.drafts from public,anon,authenticated;
grant select,insert,update,delete on public.drafts to authenticated;
create policy own_drafts on public.drafts for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
commit;
