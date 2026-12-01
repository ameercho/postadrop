# PostaDrop

International document shipping from the UAE to Pakistan and India.

- Frontend: Vite, React, TypeScript, Tailwind CSS
- Backend: Supabase (Postgres + edge function), Resend for email
- Hosting: Netlify

## Develop

```sh
npm ci
npm run dev      # http://localhost:8080
npm run build
```

Booking emails need the `RESEND_API_KEY` secret on the Supabase `send-booking-confirmation` function.
