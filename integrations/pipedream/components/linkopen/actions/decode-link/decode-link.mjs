import linkopen from "../../linkopen.app.mjs";

export default {
  key: "linkopen-decode-link",
  name: "Decode Link",
  description: "Find the app link inside a LinkOpen link. [See the documentation](https://linkopen.app/integrations)",
  version: "0.0.1",
  annotations: {
    destructiveHint: false,
    openWorldHint: true,
    readOnlyHint: true,
  },
  type: "action",
  props: {
    linkopen,
    link: {
      type: "string",
      label: "LinkOpen Link",
      description: "A link that starts with `https://linkopen.app/`.",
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
