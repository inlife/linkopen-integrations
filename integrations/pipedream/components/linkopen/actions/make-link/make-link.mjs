import linkopen from "../../linkopen.app.mjs";

export default {
  key: "linkopen-make-link",
  name: "Make Link",
  description: "Turn an app link, e.g. `obsidian://` or `slack://`, into an https link that stays clickable in any app."
    + " Returns `{ link, url, mode }`: `link` is the https link to post."
    + " Nothing is stored: the app link is packed into the https link, so the same input always gives the same link."
    + " Use **Decode Link** to get the app link back."
    + " Links to websites (http, https) always come back with mode `manual`; `javascript:`, `data:` and `vbscript:` links are refused."
    + " [See the documentation](https://linkopen.app/integrations#api)",
  version: "0.0.1",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  type: "action",
  ai: "optimized",
  props: {
    linkopen,
    url: {
      type: "string",
      label: "App Link",
      description: "The link to share. It must start with a scheme, e.g. `obsidian://open?vault=Notes&file=Inbox`.",
    },
    mode: {
      type: "string",
      label: "Mode",
      description: "One of `auto` or `manual`, e.g. `auto`. `auto` opens the app as soon as the link is clicked. `manual` shows a page with an Open link button first. Links to websites (http, https) always come back as `manual`.",
      options: [
        "auto",
        "manual",
      ],
      default: "auto",
      optional: true,
    },
  },
  async run({ $ }) {
    const response = await this.linkopen.makeLink({
      $,
      url: this.url,
      mode: this.mode,
    });
    $.export("$summary", `Made a LinkOpen link (${response.mode}): ${response.link}`);
    return response;
  },
};
