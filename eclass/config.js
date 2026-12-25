/* E-Class settings.
   Leave both values empty to run in DEMO MODE (data stays only in this browser).
   To go live, create a free Supabase project, run eclass/schema.sql, then paste the two values below.
   Both values are safe to be public (the anon key is protected by the row-level security rules in schema.sql).
   NEVER put the Gemini key here. It lives only in a Supabase secret (see eclass/README.md). */
window.ECLASS_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: ''
};
/* Shared E-Class database = api/eclass.php on saurbheduverse.in.
   Any other copy of the site (GitHub Pages mirror, previews) talks to that same server,
   so teachers and students on different devices and addresses see the same classes. */
if (!/(^|\.)saurbheduverse\.in$|^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  window.ECLASS_CONFIG.API_URL = 'https://saurbheduverse.in/api/eclass-cors.php';
}
