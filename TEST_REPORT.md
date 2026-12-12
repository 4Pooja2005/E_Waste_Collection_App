# EcoCollect Test Report

Test date: 2026-12-12

Command: `npm test -- --runInBand`

## Unit Tests

| Case | Purpose | Result |
|---|---|---|
| Missing item name | Reject incomplete item details | Pass |
| Quantity below one | Reject invalid quantity | Pass |
| Complete request | Accept valid registration details | Pass |

## Integration Tests

| Case | Purpose | Result |
|---|---|---|
| Save and reload request | Confirm AsyncStorage persistence | Pass |

## Summary

- Test suites: 1 passed
- Tests: 4 passed
- Failures: 0
