import react from "eslint-plugin-react";
export default [
  {
    files: ["lane5/eslint-prov/**/*.js"],
    plugins: { react },
    rules: { "react/lane5-marker": "error" },
  },
];
