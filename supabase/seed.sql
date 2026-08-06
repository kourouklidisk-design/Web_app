-- Example seed: create a demo user and a few posts

insert into users (id, email, name)
values
  ('11111111-1111-1111-1111-111111111111','demo@moment.app','Demo User')
on conflict do nothing;

insert into posts (author_id, content)
values
  ('11111111-1111-1111-1111-111111111111', 'When coffee hits at 9:03AM and productivity becomes mythical. #monday'),
  ('11111111-1111-1111-1111-111111111111', 'The 5-second rule for sending awkward messages: don’t. #lifehack');
