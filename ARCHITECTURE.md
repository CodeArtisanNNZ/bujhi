# Bujhi architecture

A student enters through a Next.js App Router page, opens a class desk, then follows a subject or chapter route. Curriculum data and reusable learning components support several routes.

## Components

| Component | Source | Responsibility |
| --- | --- | --- |
| Learner experience | `app/student-dashboard/`, `app/teacher-dashboard/`, `app/science/` | Desks and subject-specific page composition. |
| Lessons and presentation | `app/data/`, `app/i18n/`, `app/components/` | Curriculum metadata, language resources and reusable UI. |
| Accounts and persistence | `app/api/auth/`, `app/api/me/`, `app/lib/`, `supabase/` | Server endpoints, supporting logic and database definitions. |

## Maintenance

Textbooks and simulations in `public/` are browser-accessible. Keep account credentials in server-side configuration. Check desk navigation and both language variants when changing chapter metadata.
