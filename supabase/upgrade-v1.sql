begin;
alter table public.campaigns drop constraint campaigns_photo_check,
 add constraint campaigns_photo_check check(photo between 1 and 11),
 add column country text not null default 'السعودية', add column currency text not null default 'SAR',
 add constraint regional_currency check ((country='السعودية' and currency='SAR') or (country='فلسطين' and currency in ('USD','JOD','ILS')) or (country='الأردن' and currency='JOD'));
commit;