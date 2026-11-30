import linkopen from "../../linkopen.app.mjs";

export default {
  key: "linkopen-make-link",
  name: "Make Link",
  description: "Turn an app link, such as `obsidian://` or `slack://`, into an https link that stays clickable in any app. [See the documentation](https://linkopen.app/integrations)",
  version: "0.0.1",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  type: "action",
  props: {
    linkopen,
    url: {
      type: "string",
      label: "App Link",
      description: "The link to share, such as `obsidian://open?vault=Notes&file=Inbox`. It must start with a scheme.",
    },
    mode: {
      type: "string",
      label: "Mode",
      description: "`auto` opens the app as soon as the link is clicked. `manual` shows a page with an Open link button first. Links to websites (http, https) always come back as `manual`.",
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
