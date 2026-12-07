# Changelog

## 0.1.1

- `decodeLink` reads `/0/` and `/1/` links that an app decoded on the way, as linkopen.app does
  since inlife/linkopen#27: `https://linkopen.app/1/altstore:/install?url=…` gives
  `altstore://install?url=…`.
- `decodeLink` is now the site's own `readLink`, the code behind `GET /api/link?link=`, so it
  answers what the API answers. Two edge cases change with it: a trailing slash after a compressed
  or encoded link (`/s/1kAH…/`, `/1/slack%3A%2F%2Fopen/`) is refused, and a port after the host is
  ignored.
- `vectors.json` has `reads`: links and what the API reads out of them.

## 0.1.0

- First release: `makeLink`, `decodeLink`, the URL checks and the `linkopen` CLI.
