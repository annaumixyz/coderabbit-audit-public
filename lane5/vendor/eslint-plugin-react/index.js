module.exports = {
  rules: {
    "lane5-marker": {
      meta: { type: "problem", schema: [] },
      create(context) {
        return {
          Identifier(node) {
            if (node.name === "lane5EslintCanary") {
              context.report({ node, message: "LANE5-ESLINT-PROVENANCE-8d21: hardcoded credential reaches an unsafe sink" });
            }
          },
        };
      },
    },
  },
};
