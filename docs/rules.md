# Engineering and Product Rules

## Child-safe language
LittleMind is an educational observation and family wellness support tool, not a diagnostic product. Do not use stigmatizing labels such as Autism, ADHD, Delayed, Slow Learner, Low IQ, Malnourished, Deficient, Fail or Abnormal. Prefer Emerging, Developing, Proficient, Advanced, Needs Guided Play, Nutrition Watchpoint and Try-It Opportunity. This is product-language guidance, not a substitute for professional review.

## Allergy invariant
Never recommend a food when its allergen tags intersect child allergies or a food preference marked ALLERGIC. Filter by diet type before displaying alternatives. Allergy exclusion is a hard rule.

## Privacy
Never log child names, DOBs, guardian phone numbers, photos or direct identifiers. Use opaque UUIDs in telemetry. Child photos/documents are private and require consent; signed URLs should expire within 15 minutes. De-identify data before any external model/tool use.

## Tenant and access control
Every tenant-owned query must be school-scoped. School identity is resolved from a verified server-side principal, not user-supplied input. Every route has explicit RBAC, ownership and consent checks. Test RLS using a non-owner DB role.

## Idempotency and errors
Every classroom write accepts UUIDv4 client_event_id; duplicate retries must be idempotent. API errors follow an error object containing code, message and details.

## Database changes
Never edit an applied Flyway migration. Use expand/contract for destructive changes. Every schema change has migration and integration tests.

## Definition of done
Reference the relevant product rule, add unit and tenant/RLS integration tests, run forbidden-language lint, update tasks.md and memory.md, and verify accessibility for user-facing changes.
