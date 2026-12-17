# BUJHI Study Circle — verified classroom pilot

This feature deliberately fails closed until the BUJHI database is configured. It does not grant classroom access based on editable school/class/role metadata or email OTP alone.

## Deploy
1. In the BUJHI Supabase project (not Healthcare Central), run `supabase/study-circle.sql` as a database administrator in SQL Editor. Keep `study_circle_private` outside exposed schemas; only the authenticated RPC is exposed.
2. Confirm the project URL matches the app's existing session configuration.
3. Verify school rosters and teachers offline with an authorized school representative. Use the private requests table as a queue, not as proof of identity:
   `select user_id,school_name,district,grade,requested_at from study_circle_private.requests order by requested_at;`
4. After verifying an actual student's identity, grade and school and the actual teacher's employment and consent, run the following using the verified UUIDs and roster values (not self-reported claims):
   `select study_circle_private.approve_student('<student UUID>', '<stable school ID or EIIN>', '<verified school name>', 8, '<teacher UUID>', '<verified teacher name>', '<verified student name>');`
   Repeated verified school ID + exact grade uses one group and the same supervisor. Never insert an unverified teacher or student. An operator can revoke a student's enrollment by deleting that student's enrollment row; review teacher reassignment separately. No client has access to those operations.
5. Verify with separate test accounts: same school/grade can see one another's messages; other schools/grades get access denied even with a known group UUID; anonymous doubt authors are hidden from students but shown to the assigned teacher; students cannot hide/restore/resolve; unauthenticated RPC denied; editable profile cannot change verified membership; link/contact filter, rate limit, report and block work. Check light and dark themes, mobile and tablet, and the actual Vercel build before launch.

## Scope
Implemented: verified roster queue, single school+grade classroom, teacher assignment, student group chat, chapter and text-note discussions, anonymous doubts, revision and MCQ discussion channels, polling-based updates, report/block/hide/restore/resolve, private aliases, personal 25-minute timer, bilingual responsive UI. No direct messages or attachments.

Not implemented: automated school identity verification, administrator web console, shared timer, synchronous scored MCQ challenges, file/image sharing, collaborative drawing whiteboard, push notifications, automated child-safety moderation, full abuse escalation and retention controls. The basic contact filter is not comprehensive. Establish school safeguarding and incident escalation, teacher verification and data retention procedures before onboarding children. A trusted operator must apply and test the database migration; no production data is changed by this branch.
