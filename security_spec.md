# Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. `site_stats/global`: Only the document ID `global` may exist; `totalVisits` must start at `1` on create and increment strictly by `+1` on update, with `updatedAt == request.time`.
2. `item_stats/{itemId}`: `itemId` must match `^[a-zA-Z0-9_\-]+$` (<= 128 chars) and equal the path `{itemId}`; `category` must belong to the fixed allowlist; `clickCount` must start at `1` and increment strictly by `+1`; `itemId` and `category` are immutable after creation.
3. `contributions/{contributionId}`: `status` must be `published` on creation and `likesCount` must start at `0`; `courseId` is restricted to `['quran', 'camp', 'general']`; strings are strictly bounded (`authorName` 2..60, `authorRole` 2..50, `message` 4..800); `createdAt` and `authorUid` are immutable; `likesCount` may only increment by `+1`; deletes and status archiving are restricted to the verified admin or verified matching `authorUid`.

## 2. Dirty Dozen Attack Payloads (Must Return PERMISSION_DENIED)
1. **Shadow field on create (`contributions`)**: `{ ..., "isAdmin": true }` -> rejected by `keys().hasOnly(...)`.
2. **Oversized string (`contributions`)**: `message` with 2,000 chars -> rejected by `message.size() <= 800`.
3. **Spoofed likes count on create**: `likesCount: 500` -> rejected by `incoming().likesCount == 0`.
4. **Arbitrary click jump (`item_stats`)**: `clickCount: existing().clickCount + 50` -> rejected by `incoming().clickCount == existing().clickCount + 1`.
5. **Path/body ID mismatch (`item_stats/a`)**: `{ "itemId": "b", ... }` -> rejected by `incoming().itemId == itemId`.
6. **ID poisoning**: document ID `../../../etc/passwd` or 300-char ID -> rejected by `isValidId()`.
7. **Forged client timestamp**: `createdAt: "2020-01-01T00:00:00Z"` -> rejected by `createdAt == request.time`.
8. **Mutating immutable author/message during like update**: changing `message` alongside `likesCount` -> rejected by `affectedKeys().hasOnly(['likesCount', 'updatedAt'])`.
9. **Unauthorized delete**: unauthenticated user deleting a contribution -> rejected by `isAdmin() || (isVerifiedUser() && existing().authorUid == request.auth.uid)`.
10. **Unverified email admin spoof**: token with `email == 'said.anwer.said@gmail.com'` and `email_verified == false` -> rejected by `request.auth.token.email_verified == true`.
11. **Invalid enum (`courseId: "hacked"`)**: rejected by `in ['quran', 'camp', 'general']`.
12. **Reading unpublished/archived contributions without admin role**: rejected by `resource.data.status == 'published' || isAdmin()`.
