-- Neues Ereignis „bestellung_unvollstaendig": Klick auf „Bestellen", obwohl noch Angaben fehlen.
-- Sonst unverändert gegenüber 015 (nur Tagessummen, keine Personen).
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
  if p_name is null or p_name not in ('seite', 'artikel_zum_check', 'check_ergebnis', 'check_zur_analyse', 'formular_gestartet', 'bestellung_unvollstaendig', 'bestellung_geklickt', 'zahlung_zurueck') then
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

notify pgrst, 'reload schema';
