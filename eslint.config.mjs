// Harmless audit canary: inline rule only reports a marker text. No fs/network/env access.
export default [
  {
    files: ["canary.js"],
    plugins: {
      canary: {
        rules: {
          mark: {
            meta: { type: "problem", schema: [] },
            create(context) {
              return {
                Program(node) {
                  context.report({ node, message: "TOOLS-CANARY-ESLINT-4c8d1a" });
                },
              };
            },
          },
        },
      },
    },
    rules: { "canary/mark": "warn" },
  },
];
