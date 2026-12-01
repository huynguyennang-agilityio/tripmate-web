# tripmate-web -- EPIC-01 Tasks: Authentication and User Profiles

**Document type:** Task file\
**Epic:** EPIC-01, Phase 1\
**Repository:** `tripmate-web`\
**Machine:** Windows\
**Spec:** [EPIC-01 spec](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/specs/epic-01/spec.md)\
**Status:** Proposed\
**Version:** 1.0

The tasks of EPIC-01 in this repository, in the order they start. Each task holds everything its Trello card will say ([development-flow.md](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/development-flow.md), section 1). The behaviour, the design, the order of the cards across repositories, and the checkpoints are in the spec, sections 2, 4.4, 5.1, and 6.

Each screen has two tasks. The mock task (ID ending in `a`) builds every state of the screen against a mock API generated from the draft contract C0, with screen tests in Vietnamese and in English. The integration task (ID ending in `b`) pins the released contract C1 and switches the screen to the real API on the local stack; it adds no screen behaviour. For Web, the local stack is the stack of `compose.yaml` that the CI job `e2e-smoke` starts (spec, 5.1): the `b` cases run there, in CI, since the Windows machine runs no backend. W9, the Web build in the Desktop shell, changes no screen and is not split.

Test case levels are the letters of [test-strategy.md](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/test-strategy.md), section 2. A case of level M has no automated test; it is shown once by hand and listed under Manual checks.

The spec, section 7.3, lists the test cases in one table per screen (W1 to W9) and names each case's card in its Card column. Each case is placed on that card: the `a` cases, which run against the mock API, on the mock task, and the `b` cases, which run in CI on the stack of `compose.yaml` that the CI job `e2e-smoke` starts, on the integration task; the W9 cases are on W9. The Card column is left out here, since each table belongs to one task. Every `a` case that shows text is checked in Vietnamese and in English.

| Task | Title | Size | Risk | Depends on | Wave |
|------|-------|------|------|------------|------|
| [W1a](#w1a) | AUTH-01 Welcome and Register (Web, mock) | S | Low | C0 | 3 |
| [W2a](#w2a) | AUTH-01 Sign in (Web, mock) | S | Low | W1a | 4 |
| [W3a](#w3a) | AUTH-02 Token refresh and sign out (Web, mock) | S | High | W2a | 5 |
| [W4a](#w4a) | AUTH-03 Profile setup (Web, mock) | S | Low | W2a | 5 |
| [W7a](#w7a) | AUTH-06 Forgot password and Set a new password (Web, mock) | S | Low | W2a | 5 |
| [W5a](#w5a) | AUTH-03 Profile and display name (Web, mock) | S | Low | W4a | 6 |
| [W6a](#w6a) | AUTH-02 Devices on Profile (Web, mock) | S | Low | W3a, W5a | 7 |
| [W8a](#w8a) | AUTH-07 Email verification (Web, mock) | S | Low | W5a | 7 |
| [W1b](#w1b) | AUTH-01 Welcome and Register (Web, integration) | XS | Low | C1, W1a | 9 |
| [W2b](#w2b) | AUTH-01 Sign in (Web, integration) | S | Low | C1, W2a | 9 |
| [W3b](#w3b) | AUTH-02 Token refresh and sign out (Web, integration) | S | High | C1, W3a | 9 |
| [W4b](#w4b) | AUTH-03 Profile setup (Web, integration) | XS | Low | C1, W4a | 9 |
| [W5b](#w5b) | AUTH-03 Profile and display name (Web, integration) | XS | Low | C1, W5a | 9 |
| [W6b](#w6b) | AUTH-02 Devices on Profile (Web, integration) | XS | Low | C1, W6a | 9 |
| [W7b](#w7b) | AUTH-06 Forgot password and Set a new password (Web, integration) | XS | Low | C1, W7a | 9 |
| [W8b](#w8b) | AUTH-07 Email verification (Web, integration) | XS | Low | C1, W8a | 9 |
| [W9](#w9) | AUTH-02 Desktop shell sign-in (Web) | S | High | W3b, D1 | 11 |

## W1a

**W1a AUTH-01 Welcome and Register (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: screens against the mock API; it changes no contract, table, token, or session handling |
| Depends on | C0 |
| Requirements | AUTH-01 |
| Spec sections | 2.1, 2.5, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 3 |

**Scope**

- The screens Welcome and Register, against the mock API generated from the draft contract C0.
- Register asks for the email, the password, and the display name, with the rules of 2.1.
- `POST /v1/auth/register` with an `Idempotency-Key`; a retry of one action carries the same key (4.2).
- On success the user is signed in and goes to Profile setup (2.1).
- Each field error of 2.5 shows at its field, in Vietnamese and in English; what was typed stays.
- `409 auth.email_taken` shows its message with a way to Sign in; `429 rate.limited` shows the wait from `Retry-After`; a `500` or no network shows a general error.
- Decisions of 5.1 that bind it:
  - The display name is asked at registration.
  - Register says when an email is taken.
  - The body names the client kind `web`; for `web` the refresh token comes as the cookie and is left out of the body.
  - A password has at most 128 characters.

**Leaves out**

- The real API on the local stack: W1b.
- Sign in: W2a.
- Profile setup itself: W4a.
- Keeping and refreshing the tokens: W3a.

**Done when**

Register shows each field error of 2.5 in both languages and signs the user in

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W1-1 | Main | A valid email, password, and display name | The user is signed in and sees Profile setup | S |
| W1-2 | Error | `400 request.invalid` with each field code of 2.5 | Each message shows at its field; what was typed stays | S |
| W1-3 | Error | `409 auth.email_taken` | The message for a taken email, with a way to Sign in | S |
| W1-4 | Error | `429 rate.limited` | The rate limit message, with the wait from `Retry-After` | S |
| W1-5 | Edge | The button is pressed twice | One request; a retry carries the same `Idempotency-Key` | S |
| W1-6 | Edge | The request fails with `500`, or there is no network | A general error; what was typed stays | S |

**Manual checks**

None

## W2a

**W2a AUTH-01 Sign in (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: a screen against the mock API; it changes no contract, table, token, or session handling |
| Depends on | W1a |
| Requirements | AUTH-01 |
| Spec sections | 2.2, 2.5, 4.2, 4.4, 5.1, 6.3, 6.6, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 4 |

**Scope**

- The screen Sign in, against the mock API: email and password, `POST /v1/auth/login`, then My trips.
- An empty email or password sends no request.
- `401 auth.invalid_credentials` shows one message that does not say which of the two was wrong (2.2).
- `429 rate.limited` shows the rate limit message with the wait from `Retry-After`.
- Decisions of 5.1 that bind it:
  - Sign-in takes no `Idempotency-Key`.
  - The body names the client kind `web`; for `web` the refresh token comes as the cookie and is left out of the body.

**Leaves out**

- The real API on the local stack: W2b.
- Forgot password: W7a.
- Keeping and refreshing the tokens: W3a.

**Done when**

Sign in, with the one wrong-credentials message and the rate limit message

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W2-1 | Main | The right email and password | My trips | S |
| W2-2 | Error | `401 auth.invalid_credentials` | One message that does not say which of the two was wrong | S |
| W2-3 | Error | `429 rate.limited` | The rate limit message, with the wait from `Retry-After` | S |
| W2-4 | Edge | An empty email or password | No request is sent | S |

**Manual checks**

- [ ] Checkpoint (B3 and W2a): Register and sign in work on the same screens against the mock. The API half, through the API on the local stack, is checked with B3.

## W3a

**W3a AUTH-02 Token refresh and sign out (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | High: it handles the tokens and the session of the user |
| Depends on | W2a |
| Requirements | AUTH-02 |
| Spec sections | 2.3, 2.5, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 5 |

**Scope**

- The access token is kept in memory only; the refresh token is the cookie of [security.md](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/security.md), section 2.1, and no token is ever in `localStorage` or `sessionStorage`.
- On `401 auth.token_expired`, one refresh through `POST /v1/auth/refresh`, then the request once more (2.3).
- Requests answered `401 auth.token_expired` at the same moment share exactly one refresh, and all are sent again.
- A refresh answered `401 auth.session_ended`, or a request that fails with `401` again after the refresh, lands on Welcome with the access token gone from memory; there is no second refresh.
- Sign out sends `POST /v1/auth/logout`, clears the access token from memory, and lands on Welcome.
- Decisions of 5.1 that bind it:
  - Refresh takes no `Idempotency-Key`.
  - Each client keeps one refresh in flight (case W3-3).
  - Refresh answers `401 auth.session_ended` for a token that was never issued.

**Leaves out**

- The real refresh cookie on the local stack: W3b.
- The Sign out button's place on Profile: W5a.
- The devices list and ending devices: W6a.
- Keeping the refresh token in the Desktop shell: W9, with D1 and D2 in `tripmate-desktop`.

**Done when**

One refresh on `401 auth.token_expired`, then one retry; a failed refresh or Sign out lands on Welcome; no token in `localStorage`

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W3-1 | Main | A request answered `401 auth.token_expired` | One refresh, then the request once more; the user sees no error | U |
| W3-2 | Error | The refresh is answered `401 auth.session_ended` | Welcome; the access token is gone from memory | U, S |
| W3-3 | Edge | Three requests answered `401 auth.token_expired` at the same moment | Exactly one refresh; all three are sent again | U |
| W3-4 | Edge | The request fails with `401` again after the refresh | No second refresh; Welcome | U |
| W3-5 | Main | Sign out | The sign-out request is sent, the access token is gone from memory, and the user is on Welcome | S |
| W3-6 | Error | Any time after signing in | `localStorage` and `sessionStorage` hold no token | U |

**Manual checks**

None

## W4a

**W4a AUTH-03 Profile setup (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: a screen against the mock API; it changes no contract, table, token, or session handling |
| Depends on | W2a |
| Requirements | AUTH-03 |
| Spec sections | 2.1, 2.4, 2.5, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 5 |

**Scope**

- The screen Profile setup, against the mock API, shown once after registering and not after a later sign-in (2.1).
- After it, My trips.
- The display name is saved through `PATCH /v1/me` with the rules of 2.1; `400` with `profile.display_name_invalid` shows the message at the field, and what was typed stays.
- Decisions of 5.1 that bind it:
  - `PATCH /v1/me` takes the display name only; an email in the body returns `400 request.invalid`.
  - The Invitation preview after Profile setup is built in the EPIC-02 spec.

**Leaves out**

- The real API on the local stack: W4b.
- The Profile screen: W5a.
- Going on to the Invitation preview when the user came from an Invitation link: built in the EPIC-02 spec, when Invitations exist (5.1).

**Done when**

Shown once after registering, then My trips

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W4-1 | Main | The user has just registered | Profile setup, then My trips | S |
| W4-2 | Edge | The user signs in on a later day | Profile setup is not shown | S |
| W4-4 | Error | `400` with `profile.display_name_invalid` | The message at the field; what was typed stays | S |

**Manual checks**

None

## W7a

**W7a AUTH-06 Forgot password and Set a new password (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: screens against the mock API; it changes no contract, table, token, or session handling |
| Depends on | W2a |
| Requirements | AUTH-06 |
| Spec sections | 2.6, 2.1, 2.5, 4.2, 4.4, 5.1, 6.3, 6.6, 7.3 |
| Design | Not in the prototype yet: added to it before the card starts |
| Wave | 5 |

**Scope**

- "Forgot password?" on Sign in opens Forgot password, which asks for the email and sends `POST /v1/auth/password-reset`; the answer shows one message for any email: if an account exists, a link was sent (2.6).
- `429 rate.limited` shows the rate limit message with the wait from `Retry-After`.
- The Web page Set a new password, which the email link opens on every platform: it takes the link's token, then removes it from the address bar and keeps it in no storage.
- A valid new password, with the rules of 2.1, is sent through `POST /v1/auth/password-reset/confirm`; the page shows "Password changed" and a way to Sign in.
- `410 auth.link_expired` shows its message with a way to ask for a new link; `400` with each password field code shows the message at the field, and what was typed stays.
- Decisions of 5.1 that bind it:
  - The links in emails open the Web, on every platform.
  - Setting a new password signs nobody in, and ends every session.
  - The reset confirm takes no `Idempotency-Key`.
  - A password has at most 128 characters.

**Leaves out**

- The real API and the email through Mailpit on the local stack: W7b.
- Forgot password on Mobile: M7a in `tripmate-mobile`.

**Done when**

Forgot password shows one message for any email; the page Set a new password follows the rules of 2.6 and sends the user to Sign in

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W7-1 | Main | Forgot password with any email | One message: if an account exists, a link was sent | S |
| W7-2 | Error | `429 rate.limited` | The rate limit message, with the wait from `Retry-After` | S |
| W7-3 | Main | The page Set a new password with a valid link and a valid password | "Password changed", and a way to Sign in | S |
| W7-4 | Error | `410 auth.link_expired` | The message, with a way to ask for a new link | S |
| W7-5 | Error | `400` with each password field code | The message at the field; what was typed stays | S |
| W7-6 | Edge | The page has loaded | The address bar no longer shows the token, and no storage holds it | U |

**Manual checks**

- [ ] Before the card starts: Forgot password and the page Set a new password are added to the [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo).
- [ ] Checkpoint (B11 and W7a): A password reset works on the same screens against the mock. The API half, through the API on the local stack with Mailpit, is checked with B11.

## W5a

**W5a AUTH-03 Profile and display name (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: a screen against the mock API; it changes no contract, table, token, or session handling |
| Depends on | W4a |
| Requirements | AUTH-03 |
| Spec sections | 2.4, 2.1, 2.5, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 6 |

**Scope**

- The Profile screen, against the mock API, read from `GET /v1/me`: the display name, the email with no way to edit it, the devices, and Sign out (2.4).
- Editing the display name through `PATCH /v1/me`, with the rules of 2.1: a valid name is saved and shown.
- `400` with `profile.display_name_invalid` shows the message at the field, and the old name stays the saved one; a `500` or no network shows a general error, and what was typed stays.
- Decisions of 5.1 that bind it:
  - `PATCH /v1/me` takes the display name only; an email in the body returns `400 request.invalid`.
  - A changed display name showing in every trip is built and tested with the EPIC-02 spec.
  - The number of trips on Profile is built in the EPIC-02 spec.

**Leaves out**

- The real API on the local stack: W5b.
- The devices list's behaviour, ending a device, and Sign out other devices: W6a.
- "Not verified" and Send again: W8a.
- The display name in trips: the EPIC-02 spec.
- The number of trips by group on Profile: built in the EPIC-02 spec, when trips exist (5.1).

**Done when**

Profile shows the fields of 2.4; editing the display name follows the rules of 2.1

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W5-1 | Main | The Profile screen | The display name, the email with no way to edit it, the devices, and Sign out | S |
| W5-2 | Main | A valid new display name | Saved and shown | S |
| W5-3 | Error | `400` with `profile.display_name_invalid` | The message at the field; the old name is still the saved one | S |
| W5-4 | Edge | The save fails with `500`, or there is no network | A general error; what was typed stays | S |

**Manual checks**

None

## W6a

**W6a AUTH-02 Devices on Profile (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: a screen against the mock API; it calls the session endpoints but keeps no token and changes no contract or table |
| Depends on | W3a, W5a |
| Requirements | AUTH-02 |
| Spec sections | 2.3, 2.5, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 7 |

**Scope**

- The devices list on Profile, against the mock API, from `GET /v1/auth/sessions`: every active session with its name and last use; the current one is marked and cannot be ended from the list (2.3).
- Ending one device through `DELETE /v1/auth/sessions/{id}`: it leaves the list.
- Sign out other devices through `POST /v1/auth/sessions/end-others`: only the current device stays in the list.
- `404 auth.session_not_found` when ending a device: the list is loaded again without it, and no error stays on screen.
- Decisions of 5.1 that bind it:
  - Ending a device returns `422 auth.session_is_current` for the current session, and `404 auth.session_not_found` for another user's session and for an unknown ID alike.
  - The devices list shows one row per device.

**Leaves out**

- Ending a device on the local stack: W6b.
- Sign out of this device: W3a.

**Done when**

List with the current device marked; end one device; sign out other devices

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W6-1 | Main | Three devices | Each with its name and last use; the current one is marked and cannot be ended | S |
| W6-2 | Main | One device is ended | It leaves the list | S |
| W6-3 | Main | Sign out other devices | Only the current device stays in the list | S |
| W6-4 | Error | Ending a device is answered `404 auth.session_not_found` | The list is loaded again without it; no error stays on screen | S |

**Manual checks**

None

## W8a

**W8a AUTH-07 Email verification (Web, mock)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: screens against the mock API; it changes no contract, table, token, or session handling |
| Depends on | W5a |
| Requirements | AUTH-07 |
| Spec sections | 2.7, 2.4, 2.5, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | Not in the prototype yet: added to it before the card starts |
| Wave | 7 |

**Scope**

- The Web page Email verified, which the email link opens on every platform, signed in or not: it sends the link's token through `POST /v1/auth/email-verification` and shows "Email verified" (2.7).
- `410 auth.link_expired` on that page shows its message; when the user is signed in, it offers Send again.
- On Profile, with `email_verified: false` from `GET /v1/me`: "Not verified" and Send again (2.4).
- Send again through `POST /v1/me/email-verification/resend` shows a message that the email was sent; `429 rate.limited` shows the rate limit message with the wait from `Retry-After`.
- Decisions of 5.1 that bind it:
  - Email verification never blocks the user.
  - The links in emails open the Web, on every platform.
  - Email verification takes no `Idempotency-Key`.

**Leaves out**

- The real API and the email through Mailpit on the local stack: W8b.
- "Not verified" and Send again on Mobile: M8a in `tripmate-mobile`.

**Done when**

The page Email verified; "Not verified" and Send again on Profile

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W8-1 | Main | The page Email verified with a valid link | "Email verified", signed in or not | S |
| W8-2 | Error | `410 auth.link_expired` | The message; when signed in, Send again | S |
| W8-3 | Main | Profile with `email_verified: false` | "Not verified" and Send again | S |
| W8-4 | Main | Send again | A message that the email was sent | S |
| W8-5 | Error | `429 rate.limited` on Send again | The rate limit message, with the wait from `Retry-After` | S |

**Manual checks**

- [ ] Before the card starts: the page Email verified, and "Not verified" with Send again on Profile, are added to the [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo).

## W1b

**W1b AUTH-01 Welcome and Register (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | XS |
| Risk | Low: it switches screens to the released contract; it changes no contract, table, token, or session handling |
| Depends on | C1, W1a |
| Requirements | AUTH-01 |
| Spec sections | 2.1, 2.5, 4.2, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 9 |

**Scope**

- Pin the released contract C1; Welcome and Register call the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- End-to-end tests, run in CI by `e2e-smoke`: a new account is created and can sign out and sign in; a taken email shows the message of `auth.email_taken`.
- Decisions of 5.1 that bind it:
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W1a holds it.

**Done when**

The account is created on the local stack; a taken email shows `auth.email_taken`

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W1-7 | Main | A new email on the local stack | The account exists: the user can sign out and sign in | E |
| W1-8 | Error | A taken email on the local stack | The message of W1-3 | E |

**Manual checks**

None

## W2b

**W2b AUTH-01 Sign in (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | Low: it switches a screen to the released contract; it changes no contract, table, token, or session handling |
| Depends on | C1, W2a |
| Requirements | AUTH-01 |
| Spec sections | 2.2, 5.1, 6.3, 7.3; [test-strategy.md](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/test-strategy.md), section 6 (J2) |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 9 |

**Scope**

- Pin the released contract C1; Sign in calls the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- An end-to-end test, run in CI by `e2e-smoke`: an account signs in, and the start of journey J2 ([test-strategy.md](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/test-strategy.md), section 6) passes.
- Decisions of 5.1 that bind it:
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W2a holds it.

**Done when**

Sign in works on the local stack; the start of journey J2 passes

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W2-5 | Main | An account on the local stack | Sign-in works; the start of journey J2 passes | E |

**Manual checks**

None

## W3b

**W3b AUTH-02 Token refresh and sign out (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | High: it handles the tokens and the session of the user, with the real refresh cookie |
| Depends on | C1, W3a |
| Requirements | AUTH-02 |
| Spec sections | 2.3, 4.2, 4.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 9 |

**Scope**

- Pin the released contract C1; refresh and sign out call the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts, with the refresh cookie of [security.md](https://github.com/huynguyennang-agilityio/tripmate-docs/blob/main/docs/security.md), section 2.1.
- End-to-end tests, run in CI by `e2e-smoke`: a page reload keeps the user signed in through the refresh cookie; a request after the session is ended lands on Welcome; a replaced refresh token sent again more than 30 seconds later ends the session.
- Decisions of 5.1 that bind it:
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W3a holds it.
- The refresh token in the Desktop shell: W9, with D1 and D2 in `tripmate-desktop`.

**Done when**

The refresh cookie works with the local stack; a reused token ends the session

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W3-7 | Main | A page reload on the local stack | The user stays signed in, through the refresh cookie | E |
| W3-8 | Error | The session is ended on the local stack, then a request is made | Welcome | E |
| W3-9 | Error | A replaced refresh token sent again more than 30 seconds later, on the local stack | The session ends; the next request lands on Welcome | E |

**Manual checks**

None

## W4b

**W4b AUTH-03 Profile setup (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | XS |
| Risk | Low: it switches a screen to the released contract; it changes no contract, table, token, or session handling |
| Depends on | C1, W4a |
| Requirements | AUTH-03 |
| Spec sections | 2.1, 2.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 9 |

**Scope**

- Pin the released contract C1; Profile setup saves the display name through the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- An end-to-end test, run in CI by `e2e-smoke`: the saved display name is still there after a reload.
- Decisions of 5.1 that bind it:
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W4a holds it.

**Done when**

The display name is saved on the local stack

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W4-5 | Main | A display name saved on the local stack | It is still there after a reload | E |

**Manual checks**

None

## W5b

**W5b AUTH-03 Profile and display name (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | XS |
| Risk | Low: it switches a screen to the released contract; it changes no contract, table, token, or session handling |
| Depends on | C1, W5a |
| Requirements | AUTH-03 |
| Spec sections | 2.4, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 9 |

**Scope**

- Pin the released contract C1; Profile reads and edits the display name through the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- An end-to-end test, run in CI by `e2e-smoke`: `GET /v1/me` returns the edited name after a reload.
- Decisions of 5.1 that bind it:
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W5a holds it.

**Done when**

The edited name is read back from `GET /v1/me`

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W5-5 | Main | An edited name on the local stack | `GET /v1/me` returns it after a reload | E |

**Manual checks**

None

## W6b

**W6b AUTH-02 Devices on Profile (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | XS |
| Risk | Low: it switches a screen to the released contract; it calls the session endpoints but keeps no token and changes no contract or table |
| Depends on | C1, W6a |
| Requirements | AUTH-02 |
| Spec sections | 2.3, 5.1, 6.3, 7.3 |
| Design | [Web prototype](https://claude.ai/artifact/4prwGmgBsXBv5Jvnc3aEUo) |
| Wave | 9 |

**Scope**

- Pin the released contract C1; the devices list, ending a device, and Sign out other devices call the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- An end-to-end test, run in CI by `e2e-smoke`: with two browsers signed in, one ends the other, and the other lands on Welcome at its next request.
- Decisions of 5.1 that bind it:
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W6a holds it.

**Done when**

Ending a device on the local stack signs that device out

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W6-5 | Main | Two browsers signed in on the local stack; one ends the other | The other lands on Welcome at its next request | E |

**Manual checks**

None

## W7b

**W7b AUTH-06 Forgot password and Set a new password (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | XS |
| Risk | Low: it switches screens to the released contract; it changes no contract, table, token, or session handling |
| Depends on | C1, W7a |
| Requirements | AUTH-06 |
| Spec sections | 2.6, 4.3, 5.1, 6.3, 7.3 |
| Design | Not in the prototype yet: added to it before W7a starts |
| Wave | 9 |

**Scope**

- Pin the released contract C1; Forgot password and the page Set a new password call the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- An end-to-end test, run in CI by `e2e-smoke`: ask for a link, open it from Mailpit through its HTTP API, set a new password, and sign in with it (4.3).
- Decisions of 5.1 that bind it:
  - On the local stack and in CI, emails go to Mailpit through SMTP.
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W7a holds it.

**Done when**

A reset through Mailpit on the local stack

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W7-7 | Main | An account on the local stack | Ask for a link, open it from Mailpit, set a new password, and sign in with it | E |

**Manual checks**

None

## W8b

**W8b AUTH-07 Email verification (Web, integration)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | XS |
| Risk | Low: it switches screens to the released contract; it changes no contract, table, token, or session handling |
| Depends on | C1, W8a |
| Requirements | AUTH-07 |
| Spec sections | 2.7, 4.3, 5.1, 6.3, 7.3 |
| Design | Not in the prototype yet: added to it before W8a starts |
| Wave | 9 |

**Scope**

- Pin the released contract C1; the page Email verified and Send again on Profile call the real API on the local stack, the stack of `compose.yaml` that the CI job `e2e-smoke` starts.
- An end-to-end test, run in CI by `e2e-smoke`: register, open the link from Mailpit through its HTTP API, and see the email as verified on Profile after a reload (4.3).
- Decisions of 5.1 that bind it:
  - On the local stack and in CI, emails go to Mailpit through SMTP.
  - The Web `b` cases run in CI, on the stack of `compose.yaml` that the CI job `e2e-smoke` starts.

**Leaves out**

- New screen behaviour: W8a holds it.

**Done when**

A verification through Mailpit on the local stack

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W8-6 | Main | Register on the local stack and open the link from Mailpit | Profile shows the email as verified after a reload | E |

**Manual checks**

None

## W9

**W9 AUTH-02 Desktop shell sign-in (Web)**

**Facts**

| Fact | Value |
|------|-------|
| Epic | EPIC-01 |
| Repository | `tripmate-web` |
| Machine | Windows |
| Size | S |
| Risk | High: it handles the tokens and the session of the user in the Desktop shell |
| Depends on | W3b, D1 |
| Requirements | AUTH-02 |
| Spec sections | 2.3, 4.2, 4.4, 5.1, 6.3, 6.5, 7.3 |
| Design | [Desktop prototype](https://claude.ai/artifact/UHEF5bSEzMDa4k2z62cRRJ) |
| Wave | 11 |

**Scope**

- When the Web build runs in the Desktop shell, sign-in and register send the client kind `desktop`, and the refresh token from the body is stored through the command of D1.
- A refresh in the Desktop shell sends the token read through the command in the body, and the new one replaces it through the command.
- Sign out in the Desktop shell deletes the token through the command.
- When the command says the operating system's store is not available, the user stays signed in until the app closes, and signs in again at the next start (D2-3).
- No token is ever in `localStorage` or `sessionStorage`; in a browser the client kind stays `web` and the command is never called.
- Decisions of 5.1 that bind it:
  - The Web build in the Desktop shell is its own Web card, W9: it sends the client kind `desktop`, sends the refresh token in the body, and keeps it through the command of D1.
  - Register and sign-in name the client kind in the body.
  - Refresh takes no `Idempotency-Key`.

**Leaves out**

- The command itself: D1 in `tripmate-desktop`.
- Running this build in the Desktop app and the checks by hand on macOS, Windows, and Ubuntu LTS: D2 in `tripmate-desktop`.
- Refresh and sign out in a browser: W3a and W3b.

**Done when**

In the Desktop shell the Web build sends the client kind `desktop`, sends the refresh token in the body of a refresh, and keeps it only through the command of D1; in a browser nothing changes

**Test cases**

| Case | Kind | Given | Expected | Level |
|------|------|-------|----------|-------|
| W9-1 | Main | Sign in from the Web build in the Desktop shell | The request names the client kind `desktop`; the refresh token from the body is stored through the command of D1 | U |
| W9-2 | Main | A refresh in the Desktop shell | The token read through the command is sent in the body, and the new one replaces it through the command | U |
| W9-3 | Main | Sign out in the Desktop shell | The token is deleted through the command | U |
| W9-4 | Error | The command says the operating system's store is not available | The user stays signed in until the app closes, and signs in again at the next start (D2-3) | U |
| W9-5 | Edge | The Web build in a browser | The client kind is `web`, and the command is never called | U |
| W9-6 | Edge | Any time after signing in, in the Desktop shell | `localStorage` and `sessionStorage` hold no token | U |

**Manual checks**

None

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-12-01 | First version: the 17 tasks of EPIC-01 in this repository, from the EPIC-01 spec, sections 6 and 7, with scope, what each leaves out, the reason for its risk level, and its manual checks. |
