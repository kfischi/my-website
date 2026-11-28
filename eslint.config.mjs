import next from "eslint-config-next";

const config = [
  {
    ignores: [".next/**", "node_modules/**", "out/**", "next-env.d.ts"],
  },
  ...next,
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
];

export default config;
