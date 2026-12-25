# Saurabh Eduverse — Repository Audit

> Replaced by [SECURITY_AUDIT.md](SECURITY_AUDIT.md), which says what has been fixed. Kept as the original record.

**Date:** 20 December 2026  
**Repository:** `ssharma3980-ux/saurabh-eduverse`  
**Branch reviewed:** `main`  
**Review type:** Static code/configuration review. No production data was accessed or changed.

## Executive summary

The project has a substantial educational feature set and several sensible foundations: password hashing, prepared SQL statements, server-side quiz answer storage, a same-origin allow-list for CORS, a service worker that avoids caching PHP/API responses, and baseline Apache security headers.

**Overall assessment: High priority security work is required before treating the E-Class backend and competition admin panel as production-safe.** The largest concern is that public account registration lets the caller choose the `teacher` role. A second concern is the public fallback admin PIN verifier committed in the quiz-results PHP endpoint.

## Findings

### 1. Critical — Public self-registration can create teacher accounts

**File:** `api/eclass.php`, `op=signup`

The signup handler accepts `role` directly from the request when it is one of `teacher`, `student`, or `parent`. There is no invite code, administrator approval, domain allow-list, or other proof that a registrant is authorized to be a teacher. Later, `create_class` only checks that the authenticated account's role is `teacher`.

**Impact:** Anyone who can reach the public API can register a teacher account and create classes. This can enable platform abuse and create misleading classes/accounts.

**Recommended fix:** Make public signup create only student/parent accounts. Provision teacher accounts through a separate owner-controlled process (admin invite, one-time enrollment token, or manual server-side provisioning). Do not trust a client-supplied role.

### 2. High — Admin PIN fallback hash is committed to the public repository

**File:** `api/quiz-results.php`

The endpoint contains a hard-coded SHA-256 PIN verifier and explicitly falls back to it whenever the external `admin.pin` file is missing or invalid. The code comment also acknowledges that this fallback hash is public.

**Impact:** The verifier enables offline guessing of the admin PIN. The online rate limit does not protect against offline guesses. If the external file is absent on the live host, the public fallback remains the active credential verifier.

**Recommended fix:** Remove the committed fallback entirely. Fail closed (return a server configuration error) unless a valid 64-character hash is supplied outside the web root. Set a new, long, random admin PIN and store only its hash in the external file. Check the deployed server configuration; do not assume the external file exists.

### 3. Medium — Public competition result submission can be abused

**File:** `api/quiz-results.php`

The POST endpoint accepts unauthenticated result payloads, appends them to the results file, and may email them to the owner. Rate limiting and a daily email cap exist, but the payload is not authenticated as coming from a real quiz host and scores are client-supplied.

**Impact:** Attackers can submit fabricated scores/names, pollute competition records, and consume the email quota or storage.

**Recommended fix:** Use a short-lived server-issued submission token per quiz/session, validate quiz identifiers and participant limits server-side, cap request/body and daily submission volume, and separate verified results from unverified client submissions. Treat current client scores as untrusted.

### 4. Medium — Visitor counter accepts arbitrary client-generated visitor IDs

**File:** `counter.php`

The POST endpoint accepts any non-empty client-provided `vid` and increments global counters. The hashed identifier is not a server-authenticated visitor identity, and there is no meaningful abuse protection on this endpoint.

**Impact:** Automated requests can inflate views/visits/unique visitor metrics and make analytics unreliable.

**Recommended fix:** Add server-side rate limiting and input/body size limits, use a first-party session or signed short-lived identifier where appropriate, and label the numbers as approximate analytics rather than verified unique people.

### 5. Medium — Large monolithic entry page and heavy repository assets

**Files:** `index.html`, `apps/xray-mirror/index.html`, `data/bank*.js`

The main `index.html` is approximately 920 KB and includes large inline data/assets. The X-ray mirror HTML is approximately 2.7 MB. Several question-bank JavaScript files are hundreds of KB to over 1 MB. The repository metadata reports a large repository footprint.

**Impact:** Slower initial parsing/download on mobile networks, larger cache use, and harder maintenance/debugging.

**Recommended fix:** Move inline images to optimized external assets, lazy-load feature modules and question banks by class/subject, split the main page into smaller modules, compress and resize images, and review whether generated/vendor assets need to live in Git history.

### 6. Low/Medium — Sitemap modification dates are stale

**File:** `sitemap.xml`

Most URLs have `lastmod` set to 2026-12-11, while at least one URL is dated 2026-12-19 and repository activity continued after 2026-12-11.

**Impact:** Search engines receive weak or inaccurate freshness signals.

**Recommended fix:** Generate sitemap entries from the actual published page/game inventory and set each `lastmod` to the real content modification date. Do not update every URL's date unless its content changed.

### 7. Low/Medium — No application test/CI workflow was found in the repository

The root listing did not expose a project-owned `.github/workflows` directory. GitHub Actions history shows Pages build/deployment runs, but that is not equivalent to application checks.

**Impact:** Syntax errors, broken links, malformed JSON, missing game files, or unsafe dependency changes may reach production without automated detection.

**Recommended fix:** Add a lightweight CI workflow for HTML validation, JavaScript syntax checks, PHP linting, JSON/manifest validation, sitemap URL checks, and verification that every game catalog path and thumbnail exists.

### 8. Low — Service-worker cache version requires deliberate maintenance

**File:** `sw.js`

The service worker uses a manually versioned cache name and caches same-origin static assets cache-first. This is a reasonable offline strategy, but stale assets can persist until the cache version is bumped.

**Recommended fix:** Make cache version changes part of release checks, keep HTML/catalog network-first, and verify that every core precache path exists so a missing asset does not prevent installation.

## Positive controls observed

- E-Class passwords use PHP `password_hash` / `password_verify`.
- E-Class database operations use PDO prepared statements.
- E-Class sessions use random tokens and store token hashes in the database.
- Quiz answer keys are stored separately from student-visible quiz records.
- E-Class checks teacher/class and student membership in important operations.
- CORS uses an explicit origin allow-list.
- The service worker deliberately bypasses caching for PHP/API responses.
- Apache configuration disables directory listing and sets several security headers.

## Validation limits

This was a static review of repository source and configuration. The production domain could not be queried through the GitHub connector, so live deployment behavior, PHP runtime configuration, external data-directory permissions, the presence of `admin.pin`, TLS headers, database behavior under load, and actual browser/mobile behavior remain unverified. No penetration test or automated runtime test was performed.

## Recommended remediation order

1. Remove public teacher self-registration.
2. Remove the hard-coded admin PIN fallback and verify the live external PIN file.
3. Authenticate and validate competition result submissions.
4. Add abuse controls to the visitor counter.
5. Add CI checks and then address mobile performance/sitemap freshness.
