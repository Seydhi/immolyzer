-- Anonyme Reichweitenzählung: nur Tagessummen je Ereignis, Pfad und Herkunfts-Domain.
-- Keine IP, keine Kennung, kein Zeitstempel, keine Einzelereignisse.
create table if not exists public.page_events (
  tag  date    not null default ((now() at time zone 'Europe/Berlin')::date),
  name text    not null,
  path text    not null,
  ref  text    not null default '',
  n    integer not null default 1,
  primary key (tag, name, path, ref)
);

alter table public.page_events enable row level security;
revoke all on public.page_events from anon, authenticated;

create or replace function public.track_event(p_name text, p_path text, p_ref text default '')
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_tag  date := (now() at time zone 'Europe/Berlin')::date;
  v_ref  text := lower(coalesce(p_ref, ''));
begin
  if p_name is null or p_name not in ('seite', 'check_ergebnis', 'check_zur_analyse', 'formular_gestartet', 'bestellung_geklickt', 'zahlung_zurueck') then
    return;
  end if;
  if p_path is null or p_path !~ '^/[a-z0-9/_-]{0,119}$' then
    return;
  end if;
  if v_ref !~ '^[a-z0-9.-]{0,80}$' then
    v_ref := '';
  end if;
  -- Schutz gegen Massen-Einträge: höchstens 5000 verschiedene Zeilen pro Tag
  if (select count(*) from public.page_events e where e.tag = v_tag) >= 5000 then
    return;
  end if;
  insert into public.page_events as e (tag, name, path, ref, n)
  values (v_tag, p_name, p_path, v_ref, 1)
  on conflict (tag, name, path, ref) do update set n = e.n + 1;
end;
$$;

revoke all on function public.track_event(text, text, text) from public;
grant execute on function public.track_event(text, text, text) to anon, authenticated;

-- Schnittstelle neu einlesen
notify pgrst, 'reload schema';
