import {
  axios, ConfigurationError,
} from "@pipedream/platform";

export default {
  type: "app",
  app: "linkopen",
  propDefinitions: {},
  methods: {
    _baseUrl() {
      return "https://linkopen.app/api";
    },
    /**
     * Calls the LinkOpen link API, which needs no auth.
     * @param {Object} opts
     * @param {Object} opts.$ - The step context
     * @param {Object} opts.params - Query parameters
     * @returns {Promise<Object>} The API's answer: { link, url, mode }
     */
    async _makeRequest({
      $ = this, params,
    }) {
      try {
        return await axios($, {
          url: `${this._baseUrl()}/link`,
          params: {
            ...params,
            format: "json",
          },
        });
      } catch (error) {
        // The API explains a bad input in plain words, so show those
        const message = error.response?.status === 400 && error.response.data?.error;
        if (message) {
          throw new ConfigurationError(message);
        }
        throw error;
      }
    },
    /**
     * Makes a LinkOpen link for an app link.
     * @param {Object} opts
     * @param {Object} opts.$ - The step context
     * @param {string} opts.url - The app link, such as obsidian://open?vault=Notes
     * @param {string} [opts.mode] - auto or manual
     * @returns {Promise<Object>} { link, url, mode }
     */
    makeLink({
      $, url, mode = "auto",
    }) {
      return this._makeRequest({
        $,
        params: {
          url,
          mode,
        },
      });
    },
    /**
     * Finds the app link inside a LinkOpen link.
     * @param {Object} opts
     * @param {Object} opts.$ - The step context
     * @param {string} opts.link - A link that starts with https://linkopen.app/
     * @returns {Promise<Object>} { link, url, mode }
     */
    decodeLink({
      $, link,
    }) {
      return this._makeRequest({
        $,
        params: {
          link,
        },
      });
    },
  },
};
