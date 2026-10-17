# BSAC · Business Strategy and Analytics Club, MNNIT Allahabad

The club's website. Next.js 16 (App Router) + Tailwind CSS v4, JavaScript.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Edit content

Nearly all text, team members, events and form links live in **`lib/content.js`**:

- `team`: add `role` or swap names and LinkedIn URLs here.
- `events`: each event has its copy, facts, poster and Google Form (`form("<form id>")` builds both the embed URL and the normal link).
- `nexaura.date`: drives the countdown. After this date the "live" strip and countdown switch to a wrapped state and registration buttons show "Registration closed".

Posters live in `public/events/`, logos in `public/brand/`.

## Registration forms

Forms are embedded inline (`components/EventRegister.js`) with an "open in new tab" fallback. The current forms require a Google sign-in, so visitors who are not signed in see Google's sign-in screen inside the embed. To let everyone fill them in on the page, open each form in Google Forms → **Settings → Responses** and turn off "Restrict to users in … and its trusted organisations", and set "Collect email addresses" to **Responder input** rather than Verified.
