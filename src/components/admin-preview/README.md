# Admin Panel Preview: structure and reuse guide

The Admin Panel Preview is an interactive prototype for the 20 December 2026 soft launch. It uses **sample
data only**: no authentication, database, file uploads, 2FA or publishing. It is served only by the separate
prototype deployment (`SYLMAP_ADMIN_PREVIEW=enabled`) or by `next dev`, and returns 404 everywhere else.

It is also meant as a starting UI for the January 2027 Admin MVP. The MVP is a separate implementation and
acceptance process. Nothing here sets its scope, data model or status codes; D4 and D5 are still pending.

## Layers

```
src/app/(admin-preview)/admin-preview/   routes: visibility gate, noindex metadata, plugs in sample data
src/components/admin-preview/ui/         presentational components: props in, callbacks out
src/components/admin-preview/preview/    connectors: bind ui/ to the simulated store (prototype only)
src/lib/admin-preview/types.ts           view-model types shared by all layers
src/lib/admin-preview/workflow.ts        workflow rules: pure functions, unit-tested
src/lib/admin-preview/format.ts          display formatting
src/lib/admin-preview/sampleData.ts      generic SAMPLE data (prototype only)
src/lib/admin-preview/store.tsx          simulated in-memory data source (prototype only)
src/lib/admin-preview/gate.ts            preview visibility check (prototype only)
```

Rules the code follows:
- `ui/` never imports the store, the sample data or the workflow rules. That is checked with
  `grep -nE "admin-preview/(store|sampleData|workflow)|usePreview" src/components/admin-preview/ui`, which
  must return nothing.
- The workflow rules (`workflow.ts`) contain no React code and no data access. Components receive the
  permitted actions as props.
- The sample data is plugged in only in the route layout:
  `<AdminPreviewProvider initialState={…} options={…}>`.

## Reuse in the January Admin MVP

| Item | Reuse | Notes |
|---|---|---|
| `ui/AdminFrame` | **Reusable** | Page frame with slots (`headerActions` would hold the signed-in user menu) |
| `ui/AdminNav` | **Reusable** | Takes the navigation items as props |
| `ui/PageHeader` | **Reusable** | |
| `ui/StatusPill` (with `STATUS_LABELS`, `AUDIT_LABELS`, `ACTION_LABELS`, `ROLE_LABELS`) | **Reusable** | Align the labels with the D5 status decision |
| `ui/StatCards` | **Reusable** | Takes a submission list; may be switched to server-side counts |
| `ui/SubmissionTable` | **Reusable** | Add server pagination and filters when needed |
| `ui/SubmissionDetail` | **Reusable** | Pass a real document viewer or link in the `document` slot |
| `ui/WorkflowPanel` | **Reusable** | Permitted actions should come from the server; the reason step is built in |
| `ui/SubmitWizard` | **Reusable with change** | Replace the placeholder document step with a real PDF upload; reference options come from the API |
| `ui/AuditTable` | **Reusable** | |
| `ui/RolesOverview` | **Reusable** | Static content; review the wording at MVP time |
| `lib/admin-preview/types.ts` | **Starting point** | Map API responses onto these view models, or adjust them once D4 and D5 are decided |
| `lib/admin-preview/workflow.ts` | **Reference only** | The server must enforce the rules. Keep this as a client-side mirror and spec, and keep the tests in step |
| `lib/admin-preview/format.ts` | **Reusable** | |
| `preview/*` | **Prototype only** | Replace with connectors that call the API (`PreviewBanner`, `SampleTag` and `RoleSwitcher` have no MVP equivalent; the role comes from the signed-in account) |
| `lib/admin-preview/store.tsx`, `sampleData.ts`, `gate.ts` | **Prototype only** | Do not ship in the MVP |
| `src/app/(admin-preview)/…`, prototype mode in `next.config.ts` | **Prototype only** | The MVP is a separate application or hostname |

**Dependencies:** none added. Everything uses the existing Next.js, React, Tailwind and design system
(`@/components/ui`, `@/styles/tokens`) plus lucide icons.

## Tests

```powershell
node --test src/lib/admin-preview/workflow.test.mjs
```

Node 22.18 or later runs the TypeScript rule module directly; no extra packages are needed.
