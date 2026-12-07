-- Classroom gate. Course material lives here, not in the public repository.
-- The site calls get_course_content(slug, code) with the publishable key and
-- receives the material only when the code matches.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.courses (
  slug text primary key,
  code_hash text not null,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

-- No policies: the table cannot be read through the API, only via the function.
alter table public.courses enable row level security;

create or replace function public.get_course_content(p_slug text, p_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  -- Slows down guessing of codes.
  perform pg_sleep(0.4);
  select c.content into result
  from public.courses c
  where c.slug = p_slug
    and c.code_hash = extensions.crypt(upper(trim(p_code)), c.code_hash);
  return result;
end;
$$;

revoke all on function public.get_course_content(text, text) from public;
grant execute on function public.get_course_content(text, text) to anon, authenticated;

-- To add or update a course (run privately, never commit the code):
--   insert into public.courses (slug, code_hash, content)
--   values ('my-course', extensions.crypt(upper('THE-CODE'), extensions.gen_salt('bf')), '{"modules": []}'::jsonb)
--   on conflict (slug) do update set code_hash = excluded.code_hash, content = excluded.content, updated_at = now();
--
-- content shape:
--   { "modules": [ { "id": "prompt-lab", "title": {"es": "", "en": ""}, "summary": {"es": "", "en": ""},
--                    "meta": {"es": "", "en": ""}, "url": "https://..." } ] }
