# TransitMint — Implementation Plan

> Status: **Draft awaiting approval.** No application code in `Source-Code/` has been created or modified.

---

## 1. Goal & Approved Architecture

**TransitMint** is an offline-first Flutter digital transit pass and verification application built inside `Source-Code/` following the `Common-Template` workflow in `PROMPT.md`.

### Core Goals
- Enable commuters to browse routes/fares, mint/renew digital transit passes, and display signed QR passes offline.
- Enable conductors/validators to scan and verify QR passes offline with instant feedback and queued boarding logs.
- Sync passes, routes, fares, revocations, and boarding events safely when connectivity returns.

### Approved Technology Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | Flutter (Dart, Android + Web) | Matches `Common-Template` (`Source-Code/`) |
| **UI System** | Material 3 (`ThemeMode.system`, Light & Dark) | Accessible, adaptive UI |
| **State Management** | Riverpod | Testable, DI-friendly, async-safe |
| **Routing** | `go_router` | Declarative routes + role-based guards |
| **Local Database** | SQLite (`drift`) | Typed queries, migrations, atomic outbox writes |
| **Secure Storage** | `flutter_secure_storage` | Encrypted storage for auth tokens |
| **Networking** | `dio` + connectivity listener | Refresh interceptors, retries, `Idempotency-Key` |
| **QR & Scanning** | `qr_flutter` + `mobile_scanner` | Lightweight QR generation and camera scanning |
| **Crypto Verification** | Ed25519 signature verification | Compact offline public-key verification |
| **Backend (Phase 2)** | REST API + PostgreSQL | Decoupled; client runs standalone offline-first in M1–M6 |

---

## 2. Screen List

### Commuter App (Primary Bottom Nav)
1. **Home / Dashboard** — Active pass summary card, quick QR button, sync status badge, next trip shortcut.
2. **Routes** — Searchable route list, ordered stops timetable, offline fare calculator.
3. **Passes** — Active, pending-sync, and expired minted passes; mint/renew CTA; receipt viewer.
4. **Profile / Settings** — Account & role info, Light/Dark theme toggle, offline cache stats, manual sync trigger.

### Secondary & Role-Gated Screens
5. **Pass Detail / QR View** — High-contrast QR payload, validity window, offline verification badge.
6. **Mint / Checkout Screen** — Select route/pass tier, confirm fare (minor units), submit or queue transaction.
7. **Validator Scan Screen** *(Conductor)* — Camera QR scanner, instant `VALID` / `EXPIRED` / `REVOKED` / `UNVERIFIED` feedback, offline boarding log.
8. **Sync Queue / Activity Log** — Pending, synced, and failed outbox mutations with retry actions.
9. **Admin Console** *(Operator / Web)* — Manage routes, fares, revocation list (CRL), and audit logs.

---

## 3. Navigation Map

```text
Bottom Navigation Shell (StatefulShellRoute — Commuter)
├── /home                       → HomeDashboardScreen
├── /routes                     → RoutesListScreen
│   └── /routes/:routeId        → RouteDetailScreen
├── /passes                     → PassesListScreen
│   ├── /passes/mint            → MintCheckoutScreen
│   └── /passes/:passId         → PassDetailQrScreen
└── /profile                    → ProfileSettingsScreen
    └── /profile/sync           → SyncQueueScreen

Role-Gated Top-Level Routes
├── /validator                  → ValidatorScanScreen (Conductor)
└── /admin                      → AdminConsoleScreen (Operator / Admin)
```

---

## 4. Database Models (Offline-First SQLite + PostgreSQL Sync)

| Table | Key Columns | Sync / Conflict Rule |
| :--- | :--- | :--- |
| `users` | `id`, `name`, `email`, `role`, `status`, `updated_at` | Minimal PII locally; server wins |
| `routes` | `id`, `code`, `name`, `origin`, `destination`, `version`, `is_active` | Read-only cached reference; server wins |
| `stops` | `id`, `route_id`, `name`, `sequence`, `lat`, `lng`, `eta_offset_min` | Ordered stops per route; server wins |
| `fare_rules` | `id`, `route_id`, `pass_type`, `amount_minor`, `currency`, `valid_from` | Integer minor units (no floats); server wins |
| `passes` | `id`, `user_id`, `fare_rule_id`, `status`, `valid_from`, `valid_until`, `signed_payload`, `sync_status`, `version` | Server revocation always overrides cached active state |
| `trips_validations` | `id`, `pass_id`, `validator_id`, `route_id`, `stop_id`, `scanned_at`, `result`, `client_event_id` | Append-only; deduplicated by `client_event_id` |
| `revocations` | `pass_id`, `revoked_at`, `reason`, `crl_version` | Compact CRL snapshot; server wins |
| `sync_outbox` | `id`, `entity_type`, `entity_id`, `operation`, `payload_json`, `idempotency_key`, `attempts`, `state`, `last_error` | Local-only transactional mutation queue |
| `audit_logs` | `id`, `actor_id`, `action`, `target_id`, `created_at`, `metadata_json` | Server-side immutable log |

---

## 5. API Design (REST + Sync)

| Group | Method & Endpoint | Purpose |
| :--- | :--- | :--- |
| **Auth** | `POST /v1/auth/login` · `POST /v1/auth/refresh` · `POST /v1/auth/logout` | Issue/rotate short-lived JWT + refresh token |
| **Catalog** | `GET /v1/routes?since_version=` · `GET /v1/fares?since_version=` | Incremental offline reference sync |
| **Passes** | `GET /v1/passes` · `POST /v1/passes/mint` · `POST /v1/passes/{id}/renew` | List, mint, renew (`Idempotency-Key` required) |
| **Validation** | `GET /v1/revocations?since_version=` · `GET /v1/keys/public` | Sync CRL & Ed25519 public verification keys |
| **Sync** | `POST /v1/sync/push` · `GET /v1/sync/pull?cursor=` | Batch push outbox & pull server deltas |
| **Admin** | `POST /v1/admin/routes` · `POST /v1/admin/fares` · `POST /v1/admin/passes/{id}/revoke` | Role-gated management |

---

## 6. Folder Structure (`Source-Code/lib/`)

```text
Source-Code/lib/
├── main.dart
├── app.dart
├── core/
│   ├── constants/
│   ├── crypto/          # Ed25519 offline QR verification helpers
│   ├── errors/
│   ├── router/          # go_router config & role guards
│   ├── sync/            # Outbox worker & backoff scheduler
│   └── theme/           # Material 3 Light & Dark themes
├── data/
│   ├── local/           # drift DB, tables, DAOs, seed data
│   ├── remote/          # dio client, interceptors, API services
│   └── repositories/    # Offline-first repository implementations
├── domain/
│   ├── entities/
│   ├── enums/
│   └── usecases/        # mint_pass, verify_qr, sync_outbox
├── features/
│   ├── home/
│   ├── routes/
│   ├── passes/
│   ├── validator/
│   ├── sync/
│   ├── settings/
│   └── admin/
└── shared/
    └── widgets/         # M3 cards, status badges, QR container, empty/error states
```

---

## 7. Milestones & Screenshots

| Milestone | Scope | Screenshot (`assets/screenshots/`) | Verification |
| :--- | :--- | :--- | :--- |
| **M1** | App shell, M3 Light/Dark theme, bottom nav, home dashboard with seed data | `01-home-dashboard.png` | `flutter analyze`, `flutter test` |
| **M2** | Routes list, stop timetable, offline fare calculator (`drift` local DB) | `02-routes-fares.png` | `flutter analyze`, `flutter test` |
| **M3** | Passes list, pass detail, high-contrast QR rendering & signed payload badge | `03-pass-qr-detail.png` | `flutter analyze`, `flutter test` |
| **M4** | Mint / renew workflow with transactional `sync_outbox` queue & state badges | `04-mint-checkout.png` | `flutter analyze`, `flutter test` |
| **M5** | Conductor offline QR validator screen, CRL check & append-only boarding log | `05-validator-scan.png` | `flutter analyze`, `flutter test` |
| **M6** | Sync queue UI, settings/theme toggle, profile, role switch & final polish | `06-settings-sync.png` | `flutter analyze`, `flutter test` |

---

## 8. Testing Strategy

- **Static Analysis**: `flutter analyze` must report `0` errors at every milestone.
- **Unit Tests**:
  - Fare calculation (integer minor units, rounding/edge cases).
  - Pass lifecycle transitions (`DRAFT` → `ACTIVE` → `EXPIRED` / `REVOKED`).
  - Ed25519 QR verification (valid, tampered, expired, revoked CRL).
  - Sync outbox ordering, idempotency keys, and conflict resolution rules.
- **Widget Tests**:
  - Bottom navigation shell switching & role-gated route redirects.
  - Light/Dark theme rendering and high-contrast QR display.
  - Offline/pending-sync/error/empty state widgets.
- **Integration / Smoke Tests**:
  - Offline-first flow: browse routes → mint pass (queued) → verify QR → inspect boarding log → manual sync trigger.
- **Evidence Rule**: Always paste real `flutter analyze` and `flutter test` output; never fabricate results.

---

## 9. Release Plan

1. Run final `flutter analyze` and `flutter test` inside `Source-Code/`.
2. Build Android release APK: `flutter build apk --release` → copy to `apk/transitmint-1.0.0.apk`.
3. Build Android App Bundle: `flutter build appbundle --release` → copy to `apk/transitmint-1.0.0.aab`.
4. Report exact file sizes for both artifacts (do **not** commit `.apk`/`.aab` unless explicitly requested; keep `apk/README.md` only).
5. Production signing reminder: configure a release keystore before store distribution (Flutter debug signing is for local testing only).
6. Run Windows keylogger check (`setup\keylogger\Windows\check.ps1`) and report status accurately.
7. Run final commit checkpoint (`2` commits: state + `docs(changelog)`), push to `origin`.

---

## 10. Execution Roadmap — Exactly 20 Prompts Across 7 Phases

### Phase 1: Discovery, Audit & Planning (Prompts 1–3)
1. **Prompt 1 — Template & Environment Audit**: Run `/commit` Step 0 read-only audit of repository folders, tools (`flutter`, `git`, `python`, `adb`, OpenCode), agent wiring, and Git status; take baseline commit checkpoint.
2. **Prompt 2 — Architecture & Security Sign-Off**: Review `IMPLEMENTATION_PLAN.md` (roles, screens, navigation, DB models, APIs, Ed25519 offline verification, and conflict rules) and finalize any scope decisions.
3. **Prompt 3 — Commit Approved Plan**: Commit `IMPLEMENTATION_PLAN.md` using the two-commit `commit-progression-changelog-builder` workflow and push to `origin`.

### Phase 2: Project Scaffold & Foundation (Prompts 4–6)
4. **Prompt 4 — Scaffold Flutter Project**: Run `flutter create . --project-name transitmint --org com.example --platforms=android,web` inside `Source-Code/` and configure baseline `pubspec.yaml` dependencies.
5. **Prompt 5 — Folder Skeleton & Core Theme**: Create the `Source-Code/lib/` folder skeleton, Material 3 Light/Dark theme (`core/theme/`), and core constants/errors with compiling stubs.
6. **Prompt 6 — Routing & Navigation Shell**: Configure `go_router` with the 4-tab Commuter bottom navigation shell and role-gated route guards (`/validator`, `/admin`); verify `flutter analyze` and commit checkpoint.

### Phase 3: Offline Data Layer & Crypto Core (Prompts 7–9)
7. **Prompt 7 — Drift SQLite Schema & Seed Data**: Define `users`, `routes`, `stops`, `fare_rules`, `passes`, `trips_validations`, `revocations`, and `sync_outbox` tables with deterministic seed data.
8. **Prompt 8 — Repositories & Offline-First Sync Outbox**: Implement local-first repositories and the transactional `sync_outbox` queue with UUID `idempotency_key` and exponential backoff metadata.
9. **Prompt 9 — Ed25519 Verification & CRL Service**: Implement compact pass payload parsing, public-key signature verification, expiry checks, and cached revocation list (CRL) lookup with unit tests.

### Phase 4: Commuter Core Features (Prompts 10–13)
10. **Prompt 10 — M1 Home Dashboard**: Build `HomeDashboardScreen` showing active pass summary, quick QR action, sync status badge, and next trip shortcut; capture `01-home-dashboard.png`.
11. **Prompt 11 — M2 Routes, Stops & Fare Calculator**: Build `RoutesListScreen` and `RouteDetailScreen` with offline search, ordered stops timetable, and minor-unit fare calculation; capture `02-routes-fares.png`.
12. **Prompt 12 — M3 Passes List & QR Detail**: Build `PassesListScreen` and `PassDetailQrScreen` with active/expired filtering, high-contrast QR rendering, and offline signature badge; capture `03-pass-qr-detail.png`.
13. **Prompt 13 — M4 Mint & Renew Checkout**: Build `MintCheckoutScreen` to create/renew passes transactionally into `passes` + `sync_outbox` with `PENDING_SYNC` badges; capture `04-mint-checkout.png`.

### Phase 5: Validator, Sync & Settings (Prompts 14–16)
14. **Prompt 14 — M5 Conductor Offline Validator**: Build `ValidatorScanScreen` with camera QR scanning (`mobile_scanner`), instant `VALID` / `EXPIRED` / `REVOKED` / `UNVERIFIED` feedback, and append-only boarding log; capture `05-validator-scan.png`.
15. **Prompt 15 — Sync Queue & Retry Console**: Build `SyncQueueScreen` showing pending, synced, and failed outbox items with manual retry, error details, and mock sync adapter integration.
16. **Prompt 16 — M6 Profile, Settings & Theme Toggle**: Build `ProfileSettingsScreen` with role switcher (demo mode), Light/Dark theme persistence, offline cache overview, and manual sync trigger; capture `06-settings-sync.png`.

### Phase 6: API Integration, Security Hardening & Testing (Prompts 17–18)
17. **Prompt 17 — REST API Client & Token Refresh**: Implement `dio` API services for `/v1/auth/*`, `/v1/routes`, `/v1/fares`, `/v1/passes/*`, `/v1/revocations`, and `/v1/sync/*` with `flutter_secure_storage` token handling and `Idempotency-Key` headers.
18. **Prompt 18 — Comprehensive Test Suite & Security Audit**: Complete unit, widget, and offline-first smoke tests; verify no secrets/private keys are stored on device; run `flutter analyze` and `flutter test` with zero errors.

### Phase 7: Release Artifacts & Final Handoff (Prompts 19–20)
19. **Prompt 19 — Release APK & AAB Build**: Run `flutter build apk --release` and `flutter build appbundle --release`, copy artifacts to `apk/transitmint-1.0.0.apk` and `apk/transitmint-1.0.0.aab`, and report exact file sizes without committing binaries.
20. **Prompt 20 — Final Audit, Keylogger Check & Report**: Run `setup\keylogger\Windows\check.ps1`, execute the final two-commit checkpoint (`CHANGELOG.md` updated and pushed to `origin`), and deliver the complete handoff report (hashes, screenshots, test results, artifact sizes).
