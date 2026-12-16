---
name: check-design-pay
description: Check what a design role pays, using the published figures on Designed.org. Use when someone asks about design salaries, whether an offer is fair, what to ask for, or how pay compares by role, level, country or employer.
---

# Check design pay

Use `design_salaries`. Without a role it lists the roles it covers. With a role it gives every figure Designed.org holds for it.

1. Match the person's title to the nearest role the tool lists, and say which one you used.
2. Call `design_salaries` with that role.
3. Report each kind of figure on its own line, with its source and year:
   - **Survey pay**: government wage surveys, by country, state or city. A survey's occupation is often wider than one role. Repeat the tool's note when it says so.
   - **Filed pay**: base pay US employers state in work visa applications. It covers sponsored roles only, and base pay only.
   - **Posted pay**: pay stated in jobs that are open now. Few listings state it.
4. If they have an offer, say where it falls in each kind of figure, and what the figure leaves out (bonus, stock, benefits, cost of living).
5. For today's market, call `search_jobs` for the same role and quote the listings that state their pay.

## Rules

- **Never average the kinds together**, and never convert one currency to another without saying the rate and date you used.
- Give a range, not one number, when the tool gives a range.
- If a level, city or employer has no figure, say there is not enough data. Do not estimate one.
- Link to the `url` the tool gives.
