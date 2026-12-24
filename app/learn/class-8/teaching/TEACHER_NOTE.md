# Teacher's Note

TeacherNote receives a real StudyEntry and its guide from the lesson reader. The first reading, learning objectives, terms, practice, model checks, and reference come from existing original BUJHI learning-support data. The printed page range is taken from the already transcribed 2026 NCTB contents for the relevant book. English Studio micro-lessons inherit the actual unit page range, explicitly labelled as such.

The supplementary original second solved examples cover all 27 named ICT lesson sections, all 11 mathematics and 14 science chapters, and the opening Bangla story. Other notes clearly distinguish a learner-created practice/application example from a worked response; don't represent these as two prewritten worked examples. Bilingual translations are used from the existing map where available; untranslated English is retained instead of inventing translations.

Bookmark and section highlights are browser-local and scoped by lesson identity. Read-aloud uses a Bengali voice installed on the device (prefer Bangladesh Bengali; another Bengali local voice is acceptable). It explicitly reports an unavailable voice and does not fetch external speech or generate audio files. Pause, resume, rate, restart and stop are supported.

## Editing and future publishing

Authenticated teacher/admin sessions reported by the existing `/api/me` endpoint get a per-note editor, local draft saving, private preview and JSON export for review. Drafts are scoped by authenticated account ID and lesson, not shown to other users, and do not alter a published student note. Client-side role checks here are only a UI affordance for local draft functionality, never a server-side authorization policy.

The BUJHI database connection and migration permissions must be verified before implementing cross-device synchronization or publication. Shared editing should use server-side authentication and authoritative role authorization, a teacher_notes revision table keyed by book/chapter/lesson, distinct draft and approved/published states, review logs, validation of each section, and RLS restricting writes to authorized teachers/editors and publication to administrators. The student route must read only published revisions and fall back to the bundled guide when no published revision exists. No unrelated database or unverified project should be modified.

## Tests

`node --test app/learn/class-8/teaching/TeacherNote.test.cjs`: every catalog entry has two learning examples and three distinct nonempty checks, every ICT named lesson has a second worked example and misconception, and representative server markup renders nine expandable sections with initially hidden answer details.
