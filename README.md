# Marvel frontend — offline demo

[![Portfolio CI](https://github.com/muxbyte93/petr_marvel_front/actions/workflows/portfolio-ci.yml/badge.svg?branch=main)](https://github.com/muxbyte93/petr_marvel_front/actions/workflows/portfolio-ci.yml)

React portfolio demonstration with local character/comic records, search, pagination and detail routes.

**Stack:** React · JSON · Sass · Router

[Portfolio](https://github.com/muxbyte93/muxbyte93) · [CI checks](https://github.com/muxbyte93/petr_marvel_front/actions/workflows/portfolio-ci.yml)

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

## Automated verification

Offline demo, four automated tests and production build. Optional historical live API is not tested.

## Demonstration

Real captures of the local offline application (not mockups). No external API or account session was used.

![Offline demo walkthrough](docs/media/demo.gif)

[Characters](docs/media/characters.png) · [Character details](docs/media/character-details.png) · [Comics](docs/media/comics.png) · [Comic details](docs/media/comic-details.png)
