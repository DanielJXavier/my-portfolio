import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import stylistic from "@stylistic/eslint-plugin";

// Keep multiline calls and declarations visually separate from nearby statements.
const multilineExpressionStatement = {
  selector: "ExpressionStatement",
  lineMode: "multiline",
};

const multilineVariableDeclaration = {
  selector: "VariableDeclaration",
  lineMode: "multiline",
};

const requireBlankLinesAround = (statementType) => [
  { blankLine: "always", prev: statementType, next: "*" },
  { blankLine: "always", prev: "*", next: statementType },
];

const requireBlankLinesBefore = (statementType) => ({
  blankLine: "always",
  prev: "*",
  next: statementType,
});

export default defineConfig([
  ...nextVitals,
  prettier,
  {
    plugins: { "@stylistic": stylistic },
    rules: {
      curly: ["error", "all"],
      "@stylistic/padding-line-between-statements": [
        "error",
        ...requireBlankLinesAround(multilineExpressionStatement),
        ...requireBlankLinesAround(multilineVariableDeclaration),
        requireBlankLinesBefore("if"),
        requireBlankLinesBefore("return"),
      ],
    },
  },
  globalIgnores([
    ".next/**",
    ".yarn/**",
    "node_modules/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
  ]),
]);
