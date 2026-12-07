import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // As imagens vêm do CDN da Shopify, que já redimensiona por URL,
      // e o CSS do layout aprovado estiliza a tag <img> diretamente.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "Achados-Direto-Base44/**",
  ]),
]);

export default eslintConfig;
