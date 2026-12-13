-- Row Level Security policies and the private syllabus bucket.
-- Applied to project gbrmeyndliitmxhhqydj on 2026-12-13.

create policy "staff can read own role" on public.content_staff
for select to authenticated using (user_id = auth.uid());
create policy "course outline owner" on public.course_outlines
for all to authenticated
using (exists (select 1 from public.learning_spaces s where s.id = space_id and s.user_id = auth.uid()))
with check (exists (select 1 from public.learning_spaces s where s.id = space_id and s.user_id = auth.uid()));
create policy "unit outline owner" on public.unit_outlines
for all to authenticated
using (exists (select 1 from public.course_outlines c join public.learning_spaces s on s.id = c.space_id where c.id = course_id and s.user_id = auth.uid()))
with check (exists (select 1 from public.course_outlines c join public.learning_spaces s on s.id = c.space_id where c.id = course_id and s.user_id = auth.uid()));
create policy "approved lessons for owners, all for staff" on public.human_lessons
for select to authenticated
using (
  (review_state = 'approved' and exists (
    select 1 from public.unit_outlines u join public.course_outlines c on c.id = u.course_id join public.learning_spaces s on s.id = c.space_id
    where u.id = unit_id and s.user_id = auth.uid()
  ))
  or exists (select 1 from public.content_staff cs where cs.user_id = auth.uid())
);
create policy "authors manage own lesson drafts" on public.human_lessons
for all to authenticated
using (
  review_state in ('draft','review') and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
)
with check (
  review_state in ('draft','review') and user_id = auth.uid() and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
);
create policy "reviewers approve sourced lessons" on public.human_lessons
for update to authenticated
using (
  review_state in ('draft','review')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
)
with check (
  review_state in ('draft','review','approved','rejected')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
  and (review_state not in ('approved','rejected') or reviewer_id = auth.uid())
  and (review_state <> 'approved' or (author_id is not null and author_id <> auth.uid() and approved_at is not null and jsonb_array_length(source_refs) > 0))
);
create policy "approved questions for owners, all for staff" on public.human_questions
for select to authenticated
using (
  (review_state = 'approved' and exists (
    select 1 from public.human_lessons l
    join public.unit_outlines u on u.id = l.unit_id
    join public.course_outlines c on c.id = u.course_id
    join public.learning_spaces s on s.id = c.space_id
    where l.id = lesson_id and l.review_state = 'approved' and s.user_id = auth.uid()
  ))
  or exists (select 1 from public.content_staff cs where cs.user_id = auth.uid())
);
create policy "authors manage own question drafts" on public.human_questions
for all to authenticated
using (
  review_state in ('draft','review') and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
)
with check (
  review_state in ('draft','review') and user_id = auth.uid() and author_id = auth.uid()
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('author','admin'))
);
create policy "reviewers approve sourced questions" on public.human_questions
for update to authenticated
using (
  review_state in ('draft','review')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
)
with check (
  review_state in ('draft','review','approved','rejected')
  and exists (select 1 from public.content_staff cs where cs.user_id = auth.uid() and cs.role in ('reviewer','admin'))
  and (review_state not in ('approved','rejected') or reviewer_id = auth.uid())
  and (review_state <> 'approved' or (author_id is not null and author_id <> auth.uid() and approved_at is not null and jsonb_array_length(source_refs) > 0 and exists (select 1 from public.human_lessons l where l.id = lesson_id and l.review_state = 'approved')))
);

create policy "profile owner only" on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy "space owner only" on public.learning_spaces for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "source owner only" on public.source_documents
for all
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.learning_spaces
    where learning_spaces.id = source_documents.space_id
      and learning_spaces.user_id = auth.uid()
  )
);
create policy "progress owner only" on public.learning_progress
for all
using (user_id = auth.uid())
with check (
  user_id = auth.uid()
  and exists (
    select 1 from public.learning_spaces
    where learning_spaces.id = learning_progress.space_id
      and learning_spaces.user_id = auth.uid()
  )
);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('syllabus-files', 'syllabus-files', false, 15728640, array['application/pdf'])
on conflict (id) do nothing;

create policy "private syllabus upload" on storage.objects for insert to authenticated
with check (bucket_id = 'syllabus-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "private syllabus read" on storage.objects for select to authenticated
using (bucket_id = 'syllabus-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "private syllabus delete" on storage.objects for delete to authenticated
using (bucket_id = 'syllabus-files' and (storage.foldername(name))[1] = auth.uid()::text);
