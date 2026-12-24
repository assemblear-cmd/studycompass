-- Runs the reminder e-mails once a day. Not a migration: run it once in the SQL editor, after the two
-- values below are in Vault (Dashboard → Integrations → Vault, or vault.create_secret):
--   project_url    https://<project>.supabase.co
--   remind_token   the same random string as the REMIND_TOKEN secret of the function
-- The daily run only finds work in the first days of a month: each person gets one e-mail a month at most.

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

select cron.schedule(
  'studycompass-reminders',
  '17 13 * * *',
  $$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name = 'project_url') || '/functions/v1/remind',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-remind-token', (select decrypted_secret from vault.decrypted_secrets where name = 'remind_token')
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );
  $$
);
