-- Ergebnisse serverseitig abholen, auch wenn der Kunde den Tab geschlossen hat.
-- Bisher lief die Auswertung nur, solange ein Browser den Status abfragte; ohne offenen
-- Tab wurde die Ergebnis-Mail nie verschickt. Der Abschluss in der Funktion `analyze` ist
-- atomar, gleichzeitige Abfragen durch Browser und Zeitplan verschicken also nur eine Mail.
--
-- Voraussetzung: Vault-Eintrag 'anon_key' (öffentlicher Projektschlüssel, nicht eingecheckt).
create extension if not exists pg_net with schema extensions;

select cron.schedule(
  'analysen-abholen',
  '* * * * *',
  $job$
  select net.http_post(
    url := 'https://nhziphgjgodwttypmqgy.supabase.co/functions/v1/analyze',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'apikey', k.key,
      'Authorization', 'Bearer ' || k.key
    ),
    body := jsonb_build_object('session_id', o.stripe_session_id),
    timeout_milliseconds := 150000
  )
  from public.orders o
  cross join (select decrypted_secret as key from vault.decrypted_secrets where name = 'anon_key' limit 1) k
  where o.status in ('paid', 'processing')
    and o.created_at > now() - interval '3 days';
  $job$
);
