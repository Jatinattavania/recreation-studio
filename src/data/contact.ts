/** Every address and endpoint the site writes to, in one place. */

/** The studio inbox. Shown in the footer, on the contact page, and where the
 *  brief form delivers. */
export const STUDIO_EMAIL = 're.creationstudiox@gmail.com';

/**
 * Where the contact form POSTs the brief.
 *
 * The site is static (GitHub Pages) and `server.js` deliberately serves files
 * and nothing else, so nothing here can send mail itself. A form service takes
 * the POST from the browser and forwards it to the inbox — this one is
 * FormSubmit, chosen because it needs no account and no API key: the address is
 * the endpoint.
 *
 * **It has to be activated once.** The first time the form is submitted,
 * FormSubmit emails `STUDIO_EMAIL` asking to confirm the address. Until that
 * link is clicked nothing is delivered — so send one test brief, click the
 * confirmation, and every submission after that arrives directly.
 *
 * `/ajax/` matters: the plain endpoint redirects the browser to a FormSubmit
 * thank-you page, which would throw the visitor off the site. The AJAX variant
 * answers with JSON and leaves them where they are.
 *
 * If this ever needs replacing, Formspree and Web3Forms take the same POST —
 * swap the URL and nothing else changes. To keep the address out of the public
 * bundle, FormSubmit issues a random alias after activation that can be used
 * here instead of the plain address.
 */
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/b0100c37aaba31ba8db7f96c1590af04';

/*
 * That token is the alias FormSubmit issued for STUDIO_EMAIL. It routes to the
 * same inbox but keeps the address out of the public JavaScript bundle, where
 * scrapers would otherwise find it. Regenerate it from FormSubmit if it ever
 * needs rotating; nothing else in the code depends on its value.
 */

/**
 * The studio's Google Calendar booking page.
 *
 * **This has to be created once, by hand, and pasted in below.** Nothing in the
 * code can generate it: a booking page has to read a real calendar's free/busy
 * data, and this site is static — there is no server here to hold Google
 * credentials, and putting them in the bundle would publish them.
 *
 * To make one:
 *
 * 1. Open Google Calendar → **Create** → **Appointment schedule**.
 * 2. Set the slot length (30 minutes suits a first call), the hours you're
 *    willing to take calls, and how much notice you need.
 * 3. Under "Booked appointment settings", add Google Meet so every booking
 *    carries a video link, and turn on email confirmations.
 * 4. Save, then **Share** → copy the public booking link. It looks like
 *    `https://calendar.app.google/XXXXXXXXXXXX`.
 * 5. Paste it below.
 *
 * Google emails the studio whenever somebody books, and the booking lands
 * straight in the calendar. That mail carries the *appointment*; the brief mail
 * from the form carries the *project*. The form marks "Wants a call: Yes" so
 * the two can be matched on the name and address they share.
 *
 * Leave it empty and every part of the booking flow simply doesn't render —
 * the form still works exactly as it does now.
 *
 * Calendly and Cal.com links work here unchanged if you'd rather use those.
 */
export const BOOKING_URL = '';

/** How long a first call runs, shown wherever the booking is offered. */
export const BOOKING_LENGTH = '30 minutes';
