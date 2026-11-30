# LinkOpen for Make

A Make custom app with no connection and two Action modules, both calling
`GET https://linkopen.app/api/link`:

| Module | Name | Inputs | Output |
|---|---|---|---|
| Make a Link | `makeLink` | `url` (app link), `mode` (`auto` or `manual`, default `auto`) | `link`, `url`, `mode` |
| Decode a Link | `decodeLink` | `link` (a LinkOpen link) | `link`, `url`, `mode` |

## Files

`app/` holds the app as Make stores it, one file per section, so each file matches a tab in Make's
app editor:

- `app/app.json`: the app's name, label, description, colour and its module list
- `app/base.json`: Base (base URL, `format=json` on every call, error messages)
- `app/modules/<module>/api.json`: Communication
- `app/modules/<module>/expect.json`: Mappable parameters
- `app/modules/<module>/interface.json`: Interface
- `app/modules/<module>/samples.json`: Samples

`upload.js` puts it into a Make account with Make's SDK (`@makehq/sdk`). Make's VS Code extension,
the old way to do this, is deprecated.

## Develop

```bash
npm ci
npm test    # checks the JSON, the parameters each module uses, and the upload steps; offline
```

## Import into Make

Needs a Make account (the free plan is enough to build and test) and the owner's yes.

1. In Make: your profile → **API access** → **Add token**, with the scopes `sdk-apps:read` and
   `sdk-apps:write`. Note your zone from the address bar, such as `eu2.make.com`.
2. Upload:

   ```bash
   cd integrations/make
   npm ci
   MAKE_API_KEY=<token> MAKE_ZONE=eu2.make.com npm run upload
   ```

   The script creates the app and both modules on the first run and updates them after that. If
   Make gives the app a different name than `linkopen`, the script prints it; pass it as
   `MAKE_APP_NAME=<name>` on later runs.
3. In Make → **Custom apps** → LinkOpen: upload the icon
   ([icon-512.png](https://linkopen.app/brand/icon-512.png)) and check each module's tabs.
4. Build a test scenario that uses both modules, plus one run that fails on purpose (for example
   `javascript:alert(1)` as the app link). Make's review asks for these. Inputs that work:
   `obsidian://open?vault=Notes&file=Inbox` for Make a Link, and the link it returns,
   `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`, for Decode a Link.

Without the script: create the app by hand in **Custom apps**, then paste each file above into the
tab of the same name; module type **Action**, no connection.

## Publish

Make → Custom apps → LinkOpen → **Review** → **Publish app** → **Prepare for review**, fill in the
form with `LISTING.md`, and submit. Make asks for the test scenario links from step 4, the API docs
link, a logo and a support contact. See
[Request app review](https://developers.make.com/custom-apps-documentation/app-review/request-app-review).
