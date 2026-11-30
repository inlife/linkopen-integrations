// Pipedream's lint rules for JavaScript components, copied from the root
// eslint.config.mjs of PipedreamHQ/pipedream (master, 2026-11-30). Only the
// parts that apply to .mjs components are kept, so we lint as their CI does.
import js from "@eslint/js";
import pipedream from "@pipedream/eslint-plugin-pipedream";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    plugins: {
      pipedream,
    },
    languageOptions: {
      globals: {
        ...globals.node,
      },
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      "arrow-parens": "error",
      "arrow-spacing": "error",
      "array-bracket-newline": [
        "error",
        {
          minItems: 1,
        },
      ],
      "array-element-newline": [
        "error",
        "always",
      ],
      "comma-dangle": [
        "error",
        "always-multiline",
      ],
      "comma-spacing": "error",
      "eol-last": "error",
      "function-call-argument-newline": [
        "error",
        "consistent",
      ],
      "function-paren-newline": [
        "error",
        "consistent",
      ],
      "indent": [
        "error",
        2,
      ],
      "key-spacing": "error",
      "keyword-spacing": "error",
      "max-len": [
        "error",
        {
          code: 100,
          tabWidth: 2,
          ignoreTrailingComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
        },
      ],
      "multiline-ternary": [
        "error",
        "always",
      ],
      "newline-per-chained-call": "error",
      "no-constant-condition": [
        "error",
        {
          checkLoops: false,
        },
      ],
      "no-multiple-empty-lines": [
        "error",
        {
          max: 1,
          maxBOF: 0,
          maxEOF: 1,
        },
      ],
      "no-trailing-spaces": "error",
      "no-unused-vars": "error",
      "object-curly-newline": [
        "error",
        {
          ExportDeclaration: "always",
          ImportDeclaration: {
            minProperties: 2,
            multiline: true,
          },
          ObjectExpression: {
            minProperties: 1,
            multiline: true,
          },
          ObjectPattern: {
            minProperties: 2,
            multiline: true,
          },
        },
      ],
      "object-curly-spacing": [
        "error",
        "always",
      ],
      "object-property-newline": [
        "error",
        {
          allowAllPropertiesOnSameLine: false,
        },
      ],
      "quote-props": [
        "error",
        "consistent",
      ],
      "quotes": "error",
      "semi": "error",
      "space-before-blocks": [
        "error",
        "always",
      ],
      "space-infix-ops": "error",
    },
  },
  {
    files: [
      "**/actions/**/*.*js",
    ],
    rules: {
      "pipedream/required-properties-key": "error",
      "pipedream/required-properties-name": "error",
      "pipedream/required-properties-version": "error",
      "pipedream/required-properties-description": "error",
      "pipedream/required-properties-type": "error",
      "pipedream/props-label": "warn",
      "pipedream/props-description": "warn",
      "pipedream/no-ts-version": "warn",
      "pipedream/action-annotations": "error",
    },
  },
  {
    files: [
      "**/*.app.*js",
    ],
    rules: {
      "pipedream/props-label": "warn",
      "pipedream/props-description": "warn",
    },
  },
];
