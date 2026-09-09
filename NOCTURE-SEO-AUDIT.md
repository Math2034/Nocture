# Nocture — SEO, UX and technical audit

This audit documents a source-code review of the Nocture landing page. No professional client experience is implied; the project is a personal/fictitious portfolio concept.

## Baseline findings

- The original page had a clear visual identity, responsive CSS, semantic headings, image `alt` text and lazy loading.
- The `NEXT EVENT` button had no action, and the navigation pointed to a missing `#events` anchor.
- The JavaScript looked for a non-existent `#clickBtn`, producing a console error.
- The page had a title but no description, canonical URL or social-sharing metadata.
- Form controls relied only on placeholders, and the Formspree action still needs a real endpoint before production use.

## Changes applied

- Replaced the dead CTA with a `BOOK AN EVENT` link to the contact section.
- Replaced the broken `EVENTS` anchor with an honest `EVENT BOOKINGS` link.
- Removed the orphan `clickBtn` handler so the page no longer logs a missing-button error.
- Added description, canonical, Open Graph and Twitter metadata.
- Added accessible labels to contact fields and ARIA state to the mobile menu.
- Added a reduced-motion media query and corrected small CSS selector/value issues.
- Corrected the hero copy to `Where Perth never sleeps`.

## Remaining improvements

- Replace the Formspree placeholder with a real endpoint when the page is connected to an inbox.
- Replace fictional contact details and social links before any commercial use.
- Optimise the GIF and measure Lighthouse performance on mobile.
- Add a real events section only when event data exists; avoid inventing dates or ticket claims.

## Honest portfolio explanation

> I audited a fictional nightlife landing page and fixed navigation, an orphaned JavaScript handler, metadata and accessibility issues. I documented what was and was not implemented instead of presenting placeholder content as a live client site.
