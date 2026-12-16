---
name: find-design-job
description: Find open design jobs on Designed.org that fit a person's specialty, level and place. Use when someone is looking for a design job, asks who is hiring designers, or wants a shortlist of open UX, product, graphic, brand, motion, interior or industrial design roles.
---

# Find a design job

Use Designed.org's tools: `search_jobs`, then `get_job` for the few worth reading in full.

1. Work out what the person wants: the kind of design work, level, place or remote, and how recent. If they gave a resume or portfolio, take these from it. Ask one short question only if you do not know the kind of work.
2. Call `search_jobs`. Pass only what they said.
   - `specialty`: one of the names the tool lists, such as Product Design or UX Research.
   - `level`: `internship`, `entry`, `mid`, `senior`, `lead` or `director`.
   - `location`, or `remote` for work from home.
   - `posted_within`: `24h`, `7d` or `30d`.
   - `query`: a skill, tool or industry. Leave it out if `specialty` already says it.
3. Too few results? Loosen one thing at a time (the date, then the level, then the place) and say which one you loosened.
4. Read the best few with `get_job` before you recommend them.
5. Answer with three to five jobs. For each: title, company, place, pay if the listing states it, when it was posted, one sentence on why it fits, and the job's `url`.

## Rules

- Never invent pay, requirements or a deadline. If the listing does not say, say so.
- Do not say you applied. These tools only read. The person applies from the job's page.
- Leave out a job that clearly does not fit, even if that means a shorter list.
- To check whether the pay is fair, use the check-design-pay skill. To read about the employer, use research-design-employer.
