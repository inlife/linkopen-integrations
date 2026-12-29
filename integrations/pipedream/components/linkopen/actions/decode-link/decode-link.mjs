import linkopen from "../../linkopen.app.mjs";

export default {
  key: "linkopen-decode-link",
  name: "Decode Link",
  description: "Find the app link inside a LinkOpen link."
    + " Returns `{ link, url, mode }`: `url` is the app link."
    + " Use **Make Link** to make a LinkOpen link."
    + " A link that isn't a LinkOpen link is refused."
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
    link: {
      type: "string",
      label: "LinkOpen Link",
      description: "A link that starts with `https://linkopen.app/`, e.g. `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`. Use **Make Link** to get one (its `link` field).",
    },
  },
  async run({ $ }) {
    const response = await this.linkopen.decodeLink({
      $,
      link: this.link,
    });
    $.export("$summary", `Decoded the link to ${response.url}`);
    return response;
  },
};
