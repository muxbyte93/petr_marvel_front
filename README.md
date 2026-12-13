# Marvel frontend — offline portfolio demo

An educational React application demonstrating lists, pagination, search, random selection and detail routes. The default demo is self-contained: it uses local JSON (12 characters and 10 illustrative comic entries) and original typographic SVG placeholders. The sample issues, descriptions and values are illustrative, not an official Marvel catalogue. No API credentials, network requests to the Marvel API, or backend are needed in demo mode.

## Run locally

    npm ci --legacy-peer-deps
    npm start

## Verify

    npm test -- --watchAll=false --runInBand
    npm run build

The optional historical API mode is enabled only by providing your own public key in REACT_APP_MARVEL_PUBLIC_KEY. That old service may not be available. Never put a private API signing key into a browser bundle.

## Stack

React, React Router, Formik, Yup, Sass, local JSON and SVG assets.

Open http://localhost:3000 after starting the development server.

## API configuration

No key is required for the default offline demo. For the optional historical API mode, copy .env.example to .env.local and set REACT_APP_MARVEL_PUBLIC_KEY to your own public key. Frontend environment variables are included in the browser bundle; never use a private signing key here. Revoke or rotate any previously exposed active credentials with their provider. The historical API may be unavailable.

## Verification status

Four automated demo-service tests and the production build passed on the reviewed offline-demo commit. Browser E2E and the historical live API were not tested.
