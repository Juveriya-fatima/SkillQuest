# SkillQuest Security Specification

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections belongs exclusively to `request.auth.uid == userId`. No user can read, list, create, update, or delete another user's profile, PII (`email`), XP, progress, quiz attempts, or badges.
2. Subcollections (`/lessonProgress`, `/courseProgress`, `/quizAttempts`, `/dailyActivity`, `/activities`, `/achievements`) enforce the Master Gate: the parent `/users/{userId}` document must exist (`exists(...)` on create, `get(...)` / owner check).
3. XP Integrity:
   - New profiles initialize at `totalXp == 0`, `level == 1`, `currentStreak == 0`, `longestStreak == 0`, and empty progress arrays.
   - A single profile update may increase `totalXp` by at most `165` XP (`+25` lesson + `+15` quiz + `+100` course bonus + `+25` practice), never decrease `totalXp`, and `level` must strictly equal `int(totalXp / 500) + 1`.
   - `lessonProgress/{lessonId}` caps `xpAwarded` to `0` or `25` and `quizXpAwarded` to `0` or `15`, and once `completed == true` or `quizPassed == true`, those flags and XP awards cannot revert or be re-awarded.
   - `courseProgress/{courseId}` caps `bonusXpAwarded` to `0` or `100` and locks `completed == true` once achieved.
4. Temporal Integrity: `createdAt`, `updatedAt`, `lastAccessedAt`, and `unlockedAt` must equal `request.time` via `serverTimestamp()`. `createdAt` is immutable on update.
5. Volumetric & Array Bounds: All string fields enforce explicit `.size()` bounds; all IDs match `^[a-zA-Z0-9_\-]+$`; bounded arrays cap at 150 (lessons/quizzes) and 30 (badges).

## 2. Dirty Dozen Payloads (Verified Denied)
1. **Cross-user profile read**: Authenticated as `userA`, `GET /users/userB` -> `PERMISSION_DENIED`.
2. **Cross-user collection list**: Authenticated as `userA`, `LIST /users` -> `PERMISSION_DENIED` (`list` disabled on `/users`).
3. **Self-assigned XP on signup**: `CREATE /users/userA` with `totalXp: 5000, level: 11` -> `PERMISSION_DENIED`.
4. **Shadow field injection**: `CREATE /users/userA` with extra field `isAdmin: true` -> `PERMISSION_DENIED` (`hasOnly` rejects).
5. **Arbitrary XP inflation on update**: `UPDATE /users/userA` increasing `totalXp` by `1000` in one write -> `PERMISSION_DENIED`.
6. **Level mismatch tamper**: `UPDATE /users/userA` setting `totalXp: 25, level: 99` -> `PERMISSION_DENIED`.
7. **Immutable createdAt overwrite**: `UPDATE /users/userA` changing `createdAt` -> `PERMISSION_DENIED`.
8. **Duplicate lesson XP replay**: `UPDATE /users/userA/lessonProgress/py_intro_1` when `completed` is already `true` attempting to alter `xpAwarded` -> `PERMISSION_DENIED`.
9. **Spoofed timestamp**: `CREATE /users/userA/quizAttempts/att1` with client-fabricated `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`.
10. **ID poisoning**: `CREATE /users/userA/lessonProgress/bad..id$123` -> `PERMISSION_DENIED` (`isValidId` rejects).
11. **Oversized bio string**: `UPDATE /users/userA` with `bio` > 240 chars -> `PERMISSION_DENIED`.
12. **Badge mutation/deletion**: `UPDATE` or `DELETE /users/userA/achievements/first_step` -> `PERMISSION_DENIED`.
