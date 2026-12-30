# Changelog

## 0.1.3

- `decodeLink` refuses a link that unpacks to more than 100,000 characters, as linkopen.app does since
  inlife/linkopen#35. A crafted link of 2,000 characters could unpack to tens of millions. The address of an
  honest link holds about 36,000 at most.
- The npm page links to the source.

## 0.1.2

- `decodeLink` follows the site's `readLink` again (inlife/linkopen#30): it reads a link the way its
  page opens after the server drops doubled and trailing slashes. So `/1/slack%3A%2F%2Fopen/` and
  `/s/1kAH…/` read again, `/0/https://example.com//a//b/` gives `https://example.com/a/b`, and
  `/1/things:///add` gives `things://add`, as its page opens it.
- A link with a port other than the default is refused: `linkopen.app:8443` has no page. `:443`
  on https still reads.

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
