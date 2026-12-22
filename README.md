# Financial QA Playwright Demo

A public portfolio project by **Arijit Dey** — QA/Test Lead and Scrum/Agile Lead with 14+ years in banking, payments, asset management and wealth management.

## Why this repo exists
I have led test strategy, governance and sign-off for regulated financial platforms. This project is where I build hands-on Playwright (TypeScript) automation in the open, applying the same risk-based thinking I use in delivery: payment validation, status lifecycles, idempotency and reconciliation.

> Status: work in progress, started December 2026. Honest scope over inflated claims.

## What's here now
- `src/iban.ts` — IBAN structure + mod-97 checksum validation (the first check a payment channel should fail fast on)
- `src/payment-status.ts` — a small payment status lifecycle model (initiated → validated → screened → cleared → settled / rejected)
- `tests/` — Playwright Test specs covering valid/invalid IBANs and legal/illegal status transitions

## Planned
- API tests against a public sandbox (payment initiation, status enquiry, duplicate submission)
- UI tests for a demo banking journey
- GitHub Actions CI on every push
- Test strategy notes: ISO 20022 (pacs.008 / pacs.002 / camt.053), SEPA Instant, reject vs return

## Run it
```bash
npm install
npx playwright install
npm test
```
