# Allods Comeback Guide i18n

Static localized pages for the Allods Online comeback guide experience.

## Overview

This repository contains a small static guide made of five HTML pages:

- `index.html`
- `2.html`
- `3.html`
- `4.html`
- `categories.html`

The project adds:

- improved reading layout for long text sections
- a shared UI layer in `guide-ui.css`
- client-side internationalization in `guide-i18n.js`
- translations for English, French, German, and Turkish

## Structure

- `index.html`: welcome and onboarding
- `2.html`: bag and starter items
- `3.html`: abilities and action bar setup
- `4.html`: final progression advice
- `categories.html`: category navigation
- `guide-ui.css`: shared presentation rules
- `guide-i18n.js`: language switcher, persisted language selection, and page translations

## Internationalization

The language switcher is injected on page load and supports:

- English (`en`)
- French (`fr`)
- German (`de`)
- Turkish (`tr`)

The selected language is stored in `localStorage` and also propagated through the `lang` query parameter on internal guide links.

## Development

This is a static project with no build step.

To preview it locally, serve the directory with any static file server and open `index.html`.

## Validation

The JavaScript translation runtime can be validated with:

```bash
node --check guide-i18n.js
```
