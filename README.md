# Bookify

Bookify is a responsive landing page for Algeria's online appointment booking platform for barbers, dentists, and private tutors.

## Development

```sh
npm install
npm run dev
```

## Checks

```sh
npm run build
npm run lint
```

The UI reads typed categories, metrics, reviews, booking steps, and FAQs through `src/services/bookifyService.ts`. Replace the mock service implementation with a backend adapter when the PHP and MySQL API is ready; UI components do not make network requests.
