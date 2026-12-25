# Legal Notice Request rollout

The public guide is `/legal-notice`. The client intake route is `/legal-notice/request` and the advocate review route is `/admin/legal-notices`. Clients can submit a template-based draft, respond to a clarification, and approve a specific revision. The chambers records dispatch after it happens outside the website.

## Preview and setup

1. Start with an isolated, disposable Supabase project and synthetic accounts. Confirm the preview points to that project before enabling the feature. Apply `supabase/migrations/20261225130000_legal_notice_requests.sql` to the isolated project.
2. Use one existing advocate test account whose `profiles.is_admin` is true. As the database owner, set the singleton `public.legal_notice_advocate.user_id` to that account's UUID. Verify that ordinary users cannot modify either role assignment. The app requires both role checks for advocate actions.
3. Configure the Auth email template to include the code token and configure Auth CAPTCHA for Cloudflare Turnstile. Use the test project's existing email infrastructure and Auth rate limits. Verify the CAPTCHA and OTP flow with a synthetic account. Because Auth configuration affects the project, also retest existing login and contact flows before rollout.
4. Set `VITE_LEGAL_NOTICE_TURNSTILE_SITE_KEY` to the public site key and `VITE_LEGAL_NOTICE_ENABLED=true` in the isolated preview only. The public guide is available with the flag off. The flag controls access to online drafting and review. Do not place CAPTCHA, worker, or service-role secrets in Vite variables.
5. Verify the draft and consent copy in `src/lib/legalNotice.ts`. If the consent wording changes after rollout, update the consent revision recorded by the migration logic before enabling the new copy. Agree on a retention and deletion process for intake data and private files.
6. Test both clients and the advocate end to end on the isolated project. The SQL regression in `supabase/tests/legal_notice_access.sql` is intended for a fresh disposable test database. It covers data and storage policy isolation, version-specific approval, internal notes, finalisation, dispatch proof, and notification leases. In the real isolated preview, also test browser upload enforcement, signed downloads, email delivery, and the desktop and mobile navigation.

## Notifications

The database queues generic client and advocate updates transactionally. For delivery, deploy the optional `legal-notice-notify` Edge Function on the isolated project and invoke it periodically from an authenticated server scheduler. Configure the function to accept its own server-side `x-notice-worker-secret` authentication. Keep `NOTICE_NOTIFY_SECRET` out of the browser. The worker uses the existing server-only `RESEND_API_KEY`, `NOTIFY_FROM_EMAIL`, and `OWNER_EMAIL` configuration. Test with controlled inboxes before enabling scheduling. Email contains no case facts, attachments, party names, or recipient contact information.

Review expired jobs with six attempts in the server-only queue. Confirm delivery status before resetting a job for retry. Avoid running the scheduler if there is no approved mail provider or the existing allowance is exhausted.

## Rollback

Set `VITE_LEGAL_NOTICE_ENABLED` to false to suspend drafting and review. The public guide remains available. Roll back to the preceding build if the guide also needs to be withdrawn. Stop the worker scheduler and remove the module's advocate assignment if access must be suspended. Keep the private bucket, RLS, and notice history in place. Database cleanup belongs in a separately reviewed change after export and retention decisions.

## Search visibility

After an approved release, verify the public URL returns the guide with a 200 response, the expected title, and the same canonical URL as its sitemap entry. Verify the two workflow routes send `X-Robots-Tag: noindex`. In the site's verified Google Search Console property, inspect `/legal-notice` and submit the existing sitemap if needed. Google controls when and whether it indexes and ranks the page.
