# FRAMECALL

A simple call sheet builder for film production teams. Enter the shoot details, scenes and cast, and FRAMECALL builds a clean call sheet that you can share as a link or print.

**Live demo:** https://framecall-red.vercel.app/

## Features

- Shoot day details: date, location and general call time
- Scenes: add, edit and delete, sorted automatically by shooting time
- Cast: add, edit and delete, sorted automatically by call time
- Generated call sheet that works on phones, tablets and desktops
- Saved in the browser (localStorage), so a refresh keeps your data
- Shareable public link: the data is encoded in the URL, so no login or backend is needed
- Print or save as PDF, with forms and buttons hidden
- Sample data loader and Clear all
- Form validation, duplicate checks and empty states

## Tech stack

- React and Vite
- JavaScript and plain CSS
- Browser localStorage
- URL hash encoding for sharing
- Git, GitHub and Vercel

No backend, database, login or extra libraries.

## Run locally

```bash
git clone https://github.com/Devikadeboo/Framecall.git
cd Framecall
npm install
npm run dev
```

## How it works

- **State:** one object holds the shoot details, scenes and cast. It lives in a custom hook, `useCallSheet`, which also loads and saves it in localStorage.
- **Sorting:** times are stored as 24-hour "HH:MM" text, so sorting them as text gives chronological order. Lists are sorted when displayed, not when stored.
- **Sharing:** the call sheet is converted to JSON, encoded as UTF-8 and Base64, and placed in the URL after `#sheet=`. A shared link opens a read-only view and never overwrites the viewer's saved data.

## Product decisions

- A share link is a snapshot, so a new link is needed after changes.
- Share links are not encrypted, so anyone with the link can read the call sheet.
- The same actor can play more than one character, so only an identical actor and character pair is blocked.
- An actor's call time can be earlier or later than the general call.
